"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { siteConfig } from "@/site.config";
import BookCallButton from "./BookCallButton";

// Seasonal floating bar. Closing it keeps it closed for the rest of the browser session.
// To retire the offer, remove <OfferBar /> from ConversionWidgets.
const DISMISSED_KEY = "offer_bar_2027_dismissed";
// The offer is for client projects, so it stays off the Academy (student) pages.
const ACADEMY_PATH = "/academy";
const SHOW_DELAY_MS = 2000;
const SANTA_WIDTH = 113;
const SANTA_HEIGHT = 80;

function wasDismissed(): boolean {
  try {
    return sessionStorage.getItem(DISMISSED_KEY) !== null;
  } catch {
    return false; // storage blocked: show the bar, closing still works until the page reloads
  }
}

function rememberDismissed(): void {
  try {
    sessionStorage.setItem(DISMISSED_KEY, "true");
  } catch {
    // storage blocked: nothing to remember
  }
}

export default function OfferBar({ hidden = false }: { readonly hidden?: boolean }): ReactNode {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "";
  const onAcademy = pathname === ACADEMY_PATH || pathname.startsWith(`${ACADEMY_PATH}/`);

  useEffect(() => {
    if (wasDismissed()) return;
    const timer = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open || hidden || onAcademy) return null;

  const close = (): void => {
    rememberDismissed();
    setOpen(false);
  };

  return (
    <aside
      aria-label="New Year offer"
      data-placement="offer_bar"
      className="anim-fade-up fixed inset-x-3 bottom-[88px] z-40 mx-auto max-w-[760px] lg:bottom-6 lg:max-w-[min(760px,calc(100vw-14rem))] print:hidden"
    >
      <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-[#111215] p-4 sm:flex-row sm:items-center sm:gap-5 sm:px-5">
        {/* Shown at the file's own size so it stays sharp; the negative margin stands it on the bar's bottom edge. */}
        <Image src="/images/offer/santa.png" alt="" width={SANTA_WIDTH} height={SANTA_HEIGHT} unoptimized className="-mb-4 hidden shrink-0 self-end sm:block" />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs text-[#f4d58d]">New Year 2027</p>
          <p className="mt-1 text-base leading-snug font-medium text-white sm:text-lg">
            Start 2027 with a <span className="text-[#f4d58d]">build plan</span>, not a wishlist.
          </p>
          <p className="mt-1 text-xs text-white/75 sm:text-sm">
            A free {siteConfig.booking.introCallMinutes}-min call about your next product or AI project.
          </p>
        </div>
        <BookCallButton placement="offer_bar" variant="white" className="shrink-0 self-start !px-5 !py-2.5 text-sm sm:self-center">
          Book a free call
        </BookCallButton>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close offer"
        className="absolute -top-3 -right-1 grid size-8 place-items-center rounded-full bg-white text-xl leading-none text-black shadow-lg hover:bg-[#f4d58d]"
      >
        &times;
      </button>
    </aside>
  );
}
