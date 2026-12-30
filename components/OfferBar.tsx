"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { siteConfig } from "@/site.config";
import BookCallButton from "./BookCallButton";
import Icon from "./ui/Icon";

// Seasonal floating bar. Closing it keeps it closed for the rest of the browser session.
// To retire the offer, remove <OfferBar /> from ConversionWidgets.
const DISMISSED_KEY = "offer_bar_2027_dismissed";
// The offer is for client projects, so it stays off the Academy (student) pages.
const ACADEMY_PATH = "/academy";
const SHOW_DELAY_MS = 2000;
const GOLD = "#f4d58d";

/** One firework: rays of two lengths around a centre, each ending in a spark. */
function Burst({ x, y, r, rays, color }: { readonly x: number; readonly y: number; readonly r: number; readonly rays: number; readonly color: string }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} stroke={color} fill={color} strokeLinecap="round">
      {Array.from({ length: rays }, (_, i) => {
        const reach = i % 2 ? r * 0.68 : r;
        return (
          <g key={i} transform={`rotate(${(360 / rays) * i})`}>
            <line y1={-r * 0.28} y2={-reach * 0.78} strokeWidth={1.5} />
            <circle cy={-reach} r={1.4} stroke="none" />
          </g>
        );
      })}
    </g>
  );
}

/** Fireworks over the year. Drawn in code, so it stays sharp on every screen. */
function NewYearArt(): ReactNode {
  return (
    <svg viewBox="0 0 112 84" width={112} height={84} aria-hidden className="hidden shrink-0 sm:block">
      <Burst x={56} y={27} r={25} rays={16} color={GOLD} />
      <Burst x={15} y={36} r={12} rays={12} color="rgb(var(--brand-light-rgb))" />
      <Burst x={97} y={33} r={12} rays={12} color="#ffffff" />
      <text x={56} y={80} textAnchor="middle" fill={GOLD} fontSize={27} fontWeight={700} letterSpacing={1}>2027</text>
    </svg>
  );
}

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
        <NewYearArt />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs text-[#f4d58d]">Happy New Year</p>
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
        className="absolute -top-3 -right-1 grid size-8 place-items-center rounded-full bg-white text-black shadow-lg hover:bg-[#f4d58d]"
      >
        <Icon name="close" className="size-4" strokeWidth={2} />
      </button>
    </aside>
  );
}
