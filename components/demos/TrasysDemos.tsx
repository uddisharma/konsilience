"use client";

import { useState } from "react";

// Two small product views for /trasys, built from the same data the old rendered images used
// (app/render-kit/compositions-a.tsx). They are real markup, so they stay sharp and react to hover and focus.
// Styles live in app/aiva/aiva.css under .tr-*.

// One traced request: [span name, start %, width %, duration, start in ms].
const SPANS: [string, number, number, string, string][] = [
  ["agent.run", 0, 100, "1.21 s", "0 ms"],
  ["llm.plan", 0, 27, "420 ms", "0 ms"],
  ["tool.orders.lookup", 29, 14, "180 ms", "350 ms"],
  ["guard.refund_policy", 45, 7, "60 ms", "545 ms"],
  ["tool.refunds.create", 54, 22, "310 ms", "655 ms"],
  ["llm.reply", 78, 22, "240 ms", "945 ms"],
];
const OPEN_SPAN = 1;
// Only the llm.plan span carries a recorded prompt, so only it shows input, output and tokens.
const PLAN_DETAIL: [string, string][] = [
  ["Input", "Refund order #4821 and let the customer know"],
  ["Output", "Look up order, check policy, refund, email"],
];

export function TraceDemo() {
  const [open, setOpen] = useState(OPEN_SPAN);
  const [name, start, , time, at] = SPANS[open];
  return (
    <div className="tr-screen" role="group" aria-label="Example trace: support-refund, 6 spans">
      <div className="tr-head">
        <span>trace / support-refund</span>
        <span>{SPANS.length} spans</span>
      </div>
      <div className="tr-trace">
        <ul className="tr-spans">
          {SPANS.map(([n, s, w, t], i) => (
            <li key={n}>
              <button
                type="button"
                className="tr-span"
                data-open={i === open || undefined}
                aria-pressed={i === open}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
              >
                <span className="tr-span-row">
                  <span className={i ? "tr-indent" : ""}>{n}</span>
                  <span className="tr-num">{t}</span>
                </span>
                <span className="tr-track">
                  <span className="tr-bar" style={{ left: `${s}%`, width: `${w}%` }} />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="tr-detail" aria-live="polite">
          <p className="tr-detail-name">{name}</p>
          {open === OPEN_SPAN ? (
            <>
              {PLAN_DETAIL.map(([k, v]) => (
                <div key={k} className="tr-field">
                  <span className="tr-key">{k}</span>
                  <span>{v}</span>
                </div>
              ))}
              <div className="tr-field tr-pair">
                <div>
                  <span className="tr-key">Tokens</span>
                  <span className="tr-num">310</span>
                </div>
                <div>
                  <span className="tr-key">Latency</span>
                  <span className="tr-num">{time}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="tr-field tr-pair">
              <div>
                <span className="tr-key">Starts at</span>
                <span className="tr-num">{at}</span>
              </div>
              <div>
                <span className="tr-key">Duration</span>
                <span className="tr-num">{time}</span>
              </div>
              <div>
                <span className="tr-key">Offset</span>
                <span className="tr-num">{start}%</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Daily spend as a share of the chart height, Monday to Sunday. Shapes only: no amounts are claimed,
// so the chart carries no value axis, and the budget line is named but not numbered.
const DAYS: [string, number][] = [["Mon", 38], ["Tue", 46], ["Wed", 42], ["Thu", 55], ["Fri", 51], ["Sat", 60], ["Sun", 88]];
const BUDGET = 70; // the budget line, in % of the chart height
// Share of spend by feature, largest first, in % of the row width.
const FEATURES: [string, number][] = [["Support agent", 78], ["Search", 46], ["Summaries", 24]];

const dayState = (h: number) => (h > BUDGET ? "Over budget, alert sent" : "Under budget");

export function CostDemo() {
  const [day, setDay] = useState<number | null>(null);
  return (
    <div className="tr-screen tr-cost" role="group" aria-label="Example token spend by feature and by day, against a budget line">
      <div className="tr-feat">
        <p className="tr-cap">Spend by feature</p>
        <ul>
          {FEATURES.map(([n, share]) => (
            <li key={n}>
              <span>{n}</span>
              <span className="tr-track" aria-hidden>
                <span className="tr-bar" style={{ width: `${share}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <table className="sr-only">
          <caption>Spend by feature, largest first, as a share of the widest bar</caption>
          <tbody>
            {FEATURES.map(([n, share]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{share}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="tr-chart">
        <p className="tr-cap">Token spend, last 7 days</p>
        <div className="tr-plot" onMouseLeave={() => setDay(null)}>
          {DAYS.map(([d, h], i) => {
            const over = h > BUDGET;
            return (
              <button
                key={d}
                type="button"
                className="tr-slot"
                data-on={i === day || undefined}
                aria-label={`${d}: ${dayState(h)}`}
                onMouseEnter={() => setDay(i)}
                onFocus={() => setDay(i)}
                onBlur={() => setDay(null)}
              >
                <span className="tr-col" data-over={over || undefined} style={{ height: `${h}%` }} />
                {over && <span className="tr-note">Over budget</span>}
                {i === day && (
                  <span className="tr-tip" role="status">
                    <strong>{dayState(h)}</strong>
                    <span>{d}</span>
                  </span>
                )}
              </button>
            );
          })}
          <div className="tr-budget" style={{ bottom: `${BUDGET}%` }}>
            <span>Budget</span>
          </div>
        </div>
        <div className="tr-days" aria-hidden>
          {DAYS.map(([d]) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <table className="sr-only">
          <caption>Token spend by day, against the budget line</caption>
          <tbody>
            {DAYS.map(([d, h]) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                <td>{dayState(h)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
