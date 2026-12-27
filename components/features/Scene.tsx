"use client";

import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

// The engine behind the animated feature cards on the product pages. A scene is a short timeline of numbered
// steps. It plays once when it scrolls into view, rests on its last step, and replays when pointed at.
// With reduced motion it shows the last step straight away.

const REDUCED = "(prefers-reduced-motion: reduce)";
const REWIND_MS = 420; // matches the quick fade back in features.css
const IN_VIEW = 0.45;

const watchReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const SceneContext = createContext({ step: 0, reduced: false });

/** `at`: when each step starts, in ms. Step 0 is the empty stage. */
export function Scene({ at, label, className = "", children }: { readonly at: readonly number[]; readonly label: string; readonly className?: string; readonly children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0); // 0 = not seen yet; each play adds one
  const reduced = useSyncExternalStore(watchReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const last = at.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRun(1);
        io.disconnect();
      },
      { threshold: IN_VIEW },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run || reduced) return;
    const wait = run > 1 ? REWIND_MS : 0;
    const timers = at.map((ms, i) => setTimeout(() => setStep(i + 1), ms + wait));
    return () => timers.forEach(clearTimeout);
    // `at` is a constant of each scene
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, reduced]);

  const shown = reduced ? last : step;
  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      data-rewind={(run > 1 && shown === 0) || undefined}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || reduced || step < last) return;
        setStep(0);
        setRun((n) => n + 1);
      }}
      className={`fs ${className}`}
    >
      <SceneContext.Provider value={{ step: shown, reduced }}>{children}</SceneContext.Provider>
    </div>
  );
}

/** True once the scene has reached step `n`. */
export const useOn = (n: number) => useContext(SceneContext).step >= n;

type InProps = { readonly at: number; readonly d?: number; readonly className?: string; readonly style?: CSSProperties; readonly children?: ReactNode };

/** Appears at step `at`, `d` ms later. The look of the entrance comes from features.css (.fs-in by default). */
export function In({ at, d = 0, className = "fs-in", style, children }: InProps) {
  const on = useOn(at);
  return (
    <span className={className} data-on={on || undefined} style={{ ...style, "--d": `${d}ms` } as CSSProperties}>
      {children}
    </span>
  );
}

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 4;
export const linear = (t: number) => t;

/** Calls `frame` with 0–1 over `ms` once step `at` starts, and with 0 when the scene rewinds. */
export function useTween(at: number, ms: number, frame: (k: number) => void, ease = easeInOut) {
  const { step, reduced } = useContext(SceneContext);
  const on = step >= at;
  const latest = useRef(frame);
  useEffect(() => {
    latest.current = frame;
  });
  useEffect(() => {
    if (!on || reduced) {
      latest.current(on ? 1 : 0);
      return;
    }
    let start = 0;
    let id = requestAnimationFrame(function tick(now) {
      start ||= now;
      const p = Math.min(1, (now - start) / ms);
      latest.current(ease(p));
      if (p < 1) id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [on, reduced, ms, ease]);
}

/** A number that counts from `from` to `to`. */
export function Num({ at, to, from = 0, ms = 1400, digits = 0, prefix = "", suffix = "" }: { readonly at: number; readonly to: number; readonly from?: number; readonly ms?: number; readonly digits?: number; readonly prefix?: string; readonly suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = (n: number) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}${suffix}`;
  useTween(at, ms, (k) => {
    if (ref.current) ref.current.textContent = text(from + (to - from) * k);
  }, easeOut);
  return <span ref={ref} className="fs-num">{text(from)}</span>;
}

/** Moves the referenced element along an SVG path whose viewBox is stretched over the stage (units are %). */
export function useFollow(at: number, ms: number, ease = easeInOut) {
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  useTween(at, ms, (k) => {
    if (!path.current || !dot.current) return;
    const { x, y } = path.current.getPointAtLength(path.current.getTotalLength() * k);
    dot.current.style.left = `${x}%`;
    dot.current.style.top = `${y}%`;
  }, ease);
  return { path, dot };
}

/** Text typed one letter at a time. `mark` is the part that turns blue at step `markAt`. */
export function Typed({ text, at, perChar = 34, mark = "", markAt = 99 }: { readonly text: string; readonly at: number; readonly perChar?: number; readonly mark?: string; readonly markAt?: number }) {
  const on = useOn(at);
  const marked = useOn(markAt);
  const from = mark ? text.indexOf(mark) : -1;
  return (
    <span className="fs-typed" data-on={on || undefined}>
      {[...text].map((c, i) => {
        const hit = from >= 0 && i >= from && i < from + mark.length;
        return <span key={i} data-hit={(hit && marked) || undefined} style={{ "--d": `${i * perChar}ms` } as CSSProperties}>{c}</span>;
      })}
    </span>
  );
}

export function Check({ className = "" }: { readonly className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`fs-check ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m3.5 8.5 3 3 6-7" pathLength={1} />
    </svg>
  );
}
