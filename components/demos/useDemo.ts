"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

const IDLE_MS = 12000; // after this long without a tap, the demo plays itself again
const REDUCED = "(prefers-reduced-motion: reduce)";

const watchReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Shared behaviour of the hero demos: they play themselves while on screen, hand over to the
 * visitor on the first tap and take over again once left alone. Reduced motion never auto-plays.
 */
export function useDemo(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [touches, setTouches] = useState(0);
  const [mine, setMine] = useState(false); // the visitor is in control
  const reduced = useSyncExternalStore(watchReduced, () => window.matchMedia(REDUCED).matches, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!mine) return;
    const timer = setTimeout(() => setMine(false), IDLE_MS);
    return () => clearTimeout(timer);
  }, [mine, touches]);

  const running = visible && !paused;
  return {
    reduced,
    paused,
    running,
    auto: running && !mine && !reduced,
    togglePause: () => setPaused((p) => !p),
    touch: () => {
      setMine(true);
      setPaused(false);
      setTouches((n) => n + 1);
    },
  };
}

/** Calls `run` once, `ms` after `state` last changed. `ms` null switches it off. */
export function useAfter(state: unknown, ms: number | null, run: () => void) {
  const latest = useRef(run);
  useEffect(() => {
    latest.current = run;
  });
  useEffect(() => {
    if (ms === null) return;
    const timer = setTimeout(() => latest.current(), ms);
    return () => clearTimeout(timer);
  }, [state, ms]);
}

/** Runs `frame(progress 0–1, seconds since last frame)` for `ms` while `on`; resumes where it stopped, restarts on a new `key`. */
export function useRun(key: string, on: boolean, ms: number, frame: (p: number, dt: number) => void, done: () => void) {
  const at = useRef({ key: "", p: 0 });
  const latest = useRef({ frame, done });
  useEffect(() => {
    latest.current = { frame, done };
  });
  useEffect(() => {
    if (!on) return;
    if (at.current.key !== key) at.current = { key, p: 0 };
    let last = performance.now();
    let id = requestAnimationFrame(function tick(now) {
      const dt = Math.min(now - last, 60);
      last = now;
      at.current.p = Math.min(1, at.current.p + dt / ms);
      latest.current.frame(at.current.p, dt / 1000);
      if (at.current.p >= 1) latest.current.done();
      else id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [key, on, ms]);
}
