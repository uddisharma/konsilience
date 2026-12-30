"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { loadCalendly, withUtm } from "@/lib/calendly";
import { isSet } from "@/site.config";
import ConsentEmbed from "./consent/ConsentEmbed";

// Start loading Calendly a little before the calendar scrolls into view.
const PRELOAD_MARGIN = "300px";
const HEIGHT_PX = 700;
// The booking page is compact (details, dates and times side by side, no scrolling) from about this width. Narrower than
// that it stacks into one long column with large dates, so in a smaller box it is laid out this wide and scaled down.
const COMPACT_WIDTH_PX = 820;
// Below this scale its text is too small to read: phones and slim columns get the stacked layout at full size instead.
const MIN_SCALE = 0.7;
const STACKED_MAX_WIDTH_PX = 420;

type Fit = { readonly width: number; readonly scale: number };

/** The width to lay the booking page out at, and how much to shrink it, for a box of the given width. */
function fitTo(box: number): Fit {
  if (box >= COMPACT_WIDTH_PX) return { width: box, scale: 1 };
  const scale = box / COMPACT_WIDTH_PX;
  return scale >= MIN_SCALE ? { width: COMPACT_WIDTH_PX, scale } : { width: Math.min(box, STACKED_MAX_WIDTH_PX), scale: 1 };
}

function InlineFrame({ url }: { readonly url: string }): ReactNode {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<Fit | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const mount = async (): Promise<void> => {
      try {
        await loadCalendly();
        if (cancelled || !window.Calendly || el.childElementCount > 0) return;
        window.Calendly.initInlineWidget({ url: withUtm(url), parentElement: el });
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        void mount();
      },
      { rootMargin: PRELOAD_MARGIN },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [url]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setFit(fitTo(entry.contentRect.width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (failed) {
    return (
      <p className="rounded-3xl border border-line bg-card p-8 text-center text-sm text-white/75">
        The calendar could not load.{" "}
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4">Open it in a new tab</a>.
      </p>
    );
  }
  return (
    <div ref={box} className="min-w-0">
      <div className="mx-auto overflow-hidden rounded-3xl bg-[#111]" style={fit ? { width: fit.width * fit.scale, height: HEIGHT_PX * fit.scale } : { height: HEIGHT_PX }}>
        <div ref={ref} className="origin-top-left" style={{ height: HEIGHT_PX, ...(fit && { width: fit.width, transform: fit.scale < 1 ? `scale(${fit.scale})` : undefined }) }} />
      </div>
    </div>
  );
}

/** Calendly calendar embedded in the page, loaded when scrolled near and when consent allows. */
export default function CalendlyInline({ url }: { readonly url: string }): ReactNode {
  // Bookings made here are tracked by the global Calendly listener in ConversionWidgets.
  if (!isSet(url)) return null;
  return (
    <ConsentEmbed
      label="booking calendar"
      provider="Calendly"
      className="min-h-[320px]"
      fallback={{ href: url, label: "Open in a new tab" }}
    >
      <InlineFrame url={url} />
    </ConsentEmbed>
  );
}
