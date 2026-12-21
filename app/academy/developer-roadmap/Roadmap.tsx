"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import { milestones, monthOf, months, weeks, type Week } from "./data";

type Duration = "3" | "6";
const PLAN_EVENT = "kr:plan";
/** Opens one week in the roadmap and scrolls to it (sent by the hero course card). */
export const WEEK_EVENT = "kr:week";

/** Button that picks a plan in the roadmap below and scrolls to it. */
export function PlanButton({ duration, variant, children }: { duration: Duration; variant?: "primary" | "outline" | "white"; children: ReactNode }) {
  return (
    <Button
      variant={variant}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<Duration>(PLAN_EVENT, { detail: duration }));
        document.getElementById("roadmap")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {children}
    </Button>
  );
}

const TABS: { d: Duration; weeks: string }[] = [
  { d: "3", weeks: "Weeks 1 to 12" },
  { d: "6", weeks: "Weeks 1 to 24" },
];

/** The week's topics as a list: its own list if it has one, otherwise "a, b, c and d" -> ["A", "B", "C and d"]. */
const topics = (w: Week) =>
  w.topics ??
  w.text
    .replace(/\.$/, "")
    .split(/,\s+/)
    .map((t) => t.replace(/^and\s+/, ""))
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1));

function WeekRow({ w, open }: { w: Week; open: boolean }) {
  return (
    <details id={`kr-week-${w.week}`} className="kr-week" data-track={w.track} open={open}>
      <summary>
        <span className="kr-week-num">{String(w.week).padStart(2, "0")}</span>
        <span className="kr-week-title min-w-0">{w.title}</span>
        <span className="kr-week-toggle" aria-hidden />
      </summary>
      <div className="kr-week-body">
        <ul className="kr-topics" aria-label="Topics">
          {topics(w).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="kr-week-cols">
          {w.dsa && (
            <div>
              <h5>DSA alongside development</h5>
              <p>{w.dsa}</p>
            </div>
          )}
          <div>
            <h5>You build</h5>
            <p>{w.build}</p>
          </div>
        </div>
      </div>
    </details>
  );
}

/** Week-by-week curriculum with a sticky month menu. The 3-month view ends at Week 12; the 6-month view runs to Week 24. */
export default function Roadmap() {
  const [duration, setDuration] = useState<Duration>("3");
  const [active, setActive] = useState(1);
  // Week asked for by the hero card; `asks` re-runs the effect below even when the same week is asked twice.
  const goTo = useRef<number | null>(null);
  const [asks, setAsks] = useState(0);
  const maxWeek = duration === "3" ? 12 : 24;
  const shown = months.filter((m) => (m.n - 1) * 4 < maxWeek);

  useEffect(() => {
    const onPlan = (e: Event) => setDuration((e as CustomEvent<Duration>).detail);
    const onWeek = (e: Event) => {
      const n = (e as CustomEvent<number>).detail;
      if (n > 12) setDuration("6");
      goTo.current = n;
      setAsks((a) => a + 1);
    };
    window.addEventListener(PLAN_EVENT, onPlan);
    window.addEventListener(WEEK_EVENT, onWeek);
    return () => {
      window.removeEventListener(PLAN_EVENT, onPlan);
      window.removeEventListener(WEEK_EVENT, onWeek);
    };
  }, []);

  // Once the asked-for week is on the page, open it, bring it into view and move focus to it.
  useEffect(() => {
    if (goTo.current === null) return;
    const el = document.getElementById(`kr-week-${goTo.current}`) as HTMLDetailsElement | null;
    if (!el) return;
    goTo.current = null;
    el.open = true;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.querySelector("summary")?.focus({ preventScroll: true });
  }, [asks, duration]);

  // Highlight the month whose sheet is crossing the upper third of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.month));
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-month]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [duration]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div role="tablist" aria-label="Choose program duration" className="kr-tabs">
          {TABS.map((t) => (
            <button key={t.d} type="button" role="tab" aria-selected={t.d === duration} aria-controls="kr-weeks" onClick={() => setDuration(t.d)} className="kr-tab">
              <span className="kr-tab-n">{t.d}</span>
              <span>
                <b>months</b>
                {t.weeks}
              </span>
            </button>
          ))}
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-[var(--kr-muted)]">Open a week to see its topics, the DSA practice and what you build.</p>
      </div>

      <div className="kr-note">
        <p>
          <b>Learning sequence.</b> Weeks 1–3 focus on JavaScript. DSA starts in Week 4, after JavaScript fundamentals are complete, and continues alongside development. No AI or GenAI is included in Weeks 1–12; AI begins in Month 6.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
        <aside className="hidden lg:block">
          <nav aria-label="Months" className="kr-nav sticky top-32 flex flex-col">
            {shown.map((m) => (
              <a key={m.n} href={`#kr-month-${m.n}`} aria-current={active === m.n || undefined}>
                <span className="kr-nav-n">{m.n}</span>
                <span className="text-sm leading-snug font-medium">{m.title}</span>
              </a>
            ))}
            <div className="kr-legend">
              {(["Foundation", "Advanced", "AI Engineering"] as const).map((t) => (
                <span key={t} data-track={t}>{t}</span>
              ))}
            </div>
          </nav>
        </aside>

        <div id="kr-weeks" role="tabpanel" className="flex flex-col gap-12">
          {shown.map((m) => {
            const milestone = m.n === 3 ? milestones["3"] : m.n === 6 ? milestones["6"] : null;
            const monthWeeks = weeks.filter((w) => monthOf(w.week) === m.n);
            // every month sits in one track, so it is named once in the month header rather than on each week
            const track = monthWeeks[0].track;
            return (
              <section key={m.n} id={`kr-month-${m.n}`} data-month={m.n} aria-labelledby={`kr-month-h-${m.n}`} className="kr-month scroll-mt-32">
                <div className="kr-month-head">
                  <span>Month {m.n}</span>
                  <span className="kr-week-track" data-track={track}>
                    Weeks {(m.n - 1) * 4 + 1}–{m.n * 4}, {track}
                  </span>
                </div>
                <h3 id={`kr-month-h-${m.n}`} className="kr-month-title">{m.title}</h3>
                <div className="kr-month-weeks">
                  {monthWeeks.map((w) => (
                    <WeekRow key={w.week} w={w} open={w.week === 1 || w.week === 13 || w.week === 21} />
                  ))}
                </div>
                {milestone && (
                  <div className="kr-milestone">
                    <h4>{milestone.title}</h4>
                    <p>{milestone.text}</p>
                  </div>
                )}
              </section>
            );
          })}
          {duration === "3" && (
            <div className="kr-more">
              <p>Want to keep going after Week 12?</p>
              <button type="button" onClick={() => setDuration("6")}>
                Show Weeks 13–24 of the 6-month path
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
