"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

// Inertia-style smooth scrolling, as used on the reference site. Desktop (mouse or trackpad) only:
// Lenis leaves touch scrolling native anyway, so on phones its per-frame loop was pure main-thread cost.
// The library is loaded on demand, so touch devices never download it.
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cancelled = false;
    let raf = 0;
    import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;
      const l = new LenisCtor({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: true });
      lenis.current = l;
      raf = requestAnimationFrame(function loop(time) {
        l.raf(time);
        raf = requestAnimationFrame(loop);
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  // Start each new page at the top.
  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
