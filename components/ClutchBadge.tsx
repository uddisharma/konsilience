"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CLUTCH_COMPANY_ID } from "@/lib/clutch";
import { effectiveConsent } from "@/lib/consent";
import { loadScript, runWhenIdle } from "@/lib/idle";
import { useConsent } from "@/lib/useConsent";
import { siteConfig } from "@/site.config";

// Clutch review badge (the embed code from our Clutch profile). Clutch's script fills the
// .clutch-widget element with an iframe. It is a third-party embed, so it loads only when
// "Chat, maps and calendars" consent applies, and at an idle moment so it never slows the page.

const CLUTCH_SCRIPT_URL = "https://widget.clutch.co/static/js/widget.js";
// Badge style, as given in Clutch's embed code (round badge, height set by Clutch).
const CLUTCH_WIDGET_TYPE = "10";
// The round badge is a small logo that Clutch draws a little down and in from the corner of its
// frame. The frame is shifted by that offset so the logo fills a square of its own size, and text
// beside it lines up. Measured from the widget as served; adjust if Clutch changes the badge.
const CLUTCH_LOGO_PX = 46;
const CLUTCH_LOGO_OFFSET = { top: 42, left: 7 };
const CLUTCH_FRAME = { width: 120, height: 150 };

declare global {
  interface Window {
    CLUTCHCO?: { Init?: () => void };
  }
}

/** `rating` is read from Clutch on the server (lib/clutch.ts); null means it couldn't be read, so no number is shown. */
export default function ClutchBadge({ rating, className = "" }: { readonly rating: string | null; readonly className?: string }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const consent = useConsent();
  const allowed = consent.region !== "unknown" && effectiveConsent(consent).functional;

  useEffect(() => {
    if (!allowed) return;
    return runWhenIdle(() => {
      loadScript("clutch-widget-js", CLUTCH_SCRIPT_URL)
        .then(() => {
          // The script only looks for widgets when the page first loads, so start it by hand
          // (also covers coming back to this page without a full reload).
          if (ref.current && !ref.current.querySelector("iframe")) window.CLUTCHCO?.Init?.();
        })
        .catch(() => undefined); // blocked (e.g. ad blocker): the badge is simply not shown
    });
  }, [allowed]);

  if (!allowed) return null;
  return (
    <div className={`relative flex shrink-0 items-center gap-3 rounded-full border border-white/25 bg-white/[.04] py-1.5 pr-6 pl-1.5 transition-colors hover:border-white/60 ${className}`}>
      <div className="relative shrink-0" style={{ width: CLUTCH_LOGO_PX, height: CLUTCH_LOGO_PX }}>
        <div
          ref={ref}
          className="clutch-widget absolute [&_iframe]:!h-full"
          style={{ top: -CLUTCH_LOGO_OFFSET.top, left: -CLUTCH_LOGO_OFFSET.left, ...CLUTCH_FRAME }}
          data-url="https://widget.clutch.co"
          data-widget-type={CLUTCH_WIDGET_TYPE}
          data-height="auto"
          data-nofollow="false"
          data-expandifr="true"
          data-shape="round"
          data-scale="100"
          data-clutchcompany-id={CLUTCH_COMPANY_ID}
        />
      </div>
      {/* The link fills the text side of the pill only. The logo is left uncovered so Clutch's own
          hover pop-up (the star rating) still works; it sits above Clutch's frame, which overlaps the text. */}
      <a
        href={siteConfig.directories.clutch}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${rating ? `${rating} rated` : "Reviewed"} on Clutch: open our Clutch profile in a new tab`}
        className="relative -my-1.5 -mr-6 flex flex-col justify-center self-stretch rounded-r-full py-1.5 pr-6 text-sm leading-tight font-medium text-white/70"
      >
        <span className="block text-lg font-bold text-white">{rating ? `${rating} rated` : "Reviewed"}</span>
        on Clutch
      </a>
    </div>
  );
}
