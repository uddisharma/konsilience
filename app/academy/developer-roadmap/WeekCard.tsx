"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { runWhenIdle } from "@/lib/idle";
import { weeks } from "./data";
import { WEEK_EVENT } from "./Roadmap";

// Hero illustration for the developer roadmap: a course card with one punch hole per week.
// Slide (or click a hole) to see what you study and build that week; Weeks 12 and 24 get the finish stamp.
// On load the holes punch through to Week 12 once (skipped under prefers-reduced-motion).
// Styles: academy.css (.kc-course-*).

const FINISH: Record<number, string> = { 12: "3-month finish", 24: "6-month finish" };

const left = (k: number, to: string): string => `${k} ${k === 1 ? "week" : "weeks"} to the ${to}`;
const progress = (n: number): string =>
  n < 12 ? left(12 - n, "3-month finish") : n === 12 ? "Finish here, or carry on to Week 24" : n < 24 ? left(24 - n, "6-month finish") : "The full path, done";

export default function WeekCard(): ReactNode {
  const id = useId();
  const [n, setN] = useState(1);
  const touched = useRef(false);
  const w = weeks[n - 1];

  // One orchestrated moment: punch weeks 1 to 12, then stop on the 3-month milestone.
  // Deferred to idle/first interaction so the decorative timer does not compete with hydration at load.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(12);
      return;
    }
    let interval: number | undefined;
    const cancelIdle = runWhenIdle(() => {
      let i = 1;
      interval = window.setInterval(() => {
        if (touched.current || i >= 12) return window.clearInterval(interval);
        i += 1;
        setN(i);
      }, 90);
    });
    return () => {
      cancelIdle();
      if (interval !== undefined) window.clearInterval(interval);
    };
  }, []);

  const pick = (v: number): void => {
    touched.current = true;
    setN(v);
  };

  const openInRoadmap = (): void => {
    window.dispatchEvent(new CustomEvent<number>(WEEK_EVENT, { detail: n }));
  };

  return (
    <div className="kc-course">
      <div className="kc-course-card">
        <div className="kc-course-band">
          <span>Konsilience</span>
          <span className="kc-course-role">Course card</span>
        </div>

        <div className="kc-course-body" aria-live="polite">
          <div className="kc-course-top">
            <p className="kc-course-num">
              <span>Week</span>
              {String(n).padStart(2, "0")}
            </p>
            <span className="kc-course-track" data-track={w.track}>
              {w.track}
            </span>
          </div>
          <p className="kc-course-title">{w.title}</p>
          <p className="kc-course-build">
            <b>You build</b> {w.build}
          </p>
          {FINISH[n] && (
            <span key={n} className="kc-course-stamp" aria-hidden>
              {FINISH[n]}
            </span>
          )}
        </div>

        <div className="kc-course-holes" role="group" aria-label="Pick a week">
          {[0, 12].map((from) => (
            <div key={from} className="kc-course-row">
              <span className="kc-course-row-label">{from === 0 ? "Both options" : "6-month option"}</span>
              <div className="kc-course-row-holes">
                {weeks.slice(from, from + 12).map((x) => (
                  <button
                    key={x.week}
                    type="button"
                    className="kc-course-hole"
                    data-track={x.track}
                    data-punched={x.week <= n || undefined}
                    aria-current={x.week === n || undefined}
                    aria-label={`Week ${x.week}: ${x.title}`}
                    onClick={() => pick(x.week)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="kc-course-foot">
          <span>{progress(n)}</span>
          <a href={`#kc-week-${n}`} onClick={(e) => { e.preventDefault(); openInRoadmap(); }}>
            Open Week {n}
          </a>
        </div>
      </div>

      <div className="kc-course-input">
        <label htmlFor={id}>Slide through the 24 weeks</label>
        <input id={id} type="range" min={1} max={24} value={n} onChange={(e) => pick(Number(e.target.value))} aria-valuetext={`Week ${n}: ${w.title}`} />
      </div>
    </div>
  );
}
