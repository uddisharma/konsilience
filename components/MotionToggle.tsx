"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const KEY = "kc-motion";

// Pause control for the page's looping motion (logo strips, the hero wave).
// WCAG 2.2.2: anything that moves on its own for more than five seconds needs a way to pause it.
// It sets data-motion="paused" on <html>; globals.css stops the CSS loops and HeroCanvas stops its frame loop.
// It only shows on pages that have something looping, and never under prefers-reduced-motion (already still).
export default function MotionToggle() {
  const path = usePathname();
  const [paused, setPaused] = useState(false);
  const [present, setPresent] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "paused") setPaused(true); // eslint-disable-line react-hooks/set-state-in-effect
    } catch {}
  }, []);

  // Look for looping motion after each navigation.
  useEffect(() => {
    const id = window.setTimeout(() => setPresent(!!document.querySelector(".marquee-track, [data-motion-loop]")), 300);
    return () => window.clearTimeout(id);
  }, [path]);

  useEffect(() => {
    const root = document.documentElement;
    if (paused) root.dataset.motion = "paused";
    else delete root.dataset.motion;
    window.dispatchEvent(new Event("motionchange"));
  }, [paused]);

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    try {
      if (next) localStorage.setItem(KEY, "paused");
      else localStorage.removeItem(KEY);
    } catch {}
  };

  // Hidden on the homepage (2026-12-27): there it sat on top of the hero's "Gemini" logo.
  if (!present || path === "/") return null;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      aria-label={paused ? "Play animations" : "Pause animations"}
      title={paused ? "Play animations" : "Pause animations"}
      className="motion-toggle fixed right-6 bottom-[10.25rem] z-40 grid size-11 place-items-center rounded-full border border-line bg-card text-white transition-colors duration-200 hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--brand-light-rgb))] print:hidden"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden>
        {paused ? <path d="M8 5v14l11-7L8 5Z" /> : <path d="M9 5v14M15 5v14" />}
      </svg>
    </button>
  );
}
