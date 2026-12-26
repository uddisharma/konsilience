"use client";

import type { CSSProperties } from "react";
import { In, Num, Scene, Typed, linear, useFollow, useOn } from "./Scene";

const css = (vars: Record<string, string | number>) => vars as CSSProperties;

/* ---------- LLM call tracing: the request replayed against the clock ---------- */
const TOTAL_MS = 1240;
const PLAY_MS = 2600; // screen time for the whole request
// [span, depth, start ms, length ms, label]
const SPANS: [string, number, number, number, string][] = [
  ["POST /api/v1/checkout", 0, 0, 1240, "1.24s"],
  ["verify_token", 1, 5, 15, "15ms"],
  ["get_cart", 1, 25, 45, "45ms"],
  ["redis.get", 2, 30, 5, "5ms"],
  ["process_payment", 1, 80, 850, "850ms"],
  ["stripe_api", 2, 100, 800, "800ms"],
  ["update_inventory", 1, 950, 120, "120ms"],
  ["UPDATE products", 2, 960, 100, "100ms"],
];
const SLOWEST = "stripe_api";
const TICKS = ["0ms", "310ms", "620ms", "930ms", "1240ms"];
const pct = (ms: number) => `${(ms / TOTAL_MS) * 100}%`;
const play = (ms: number) => `${(ms / TOTAL_MS) * PLAY_MS}ms`;

function TraceBody() {
  const on = useOn(1) || undefined;
  const found = useOn(2) || undefined;
  return (
    <div className="fx-trace" data-on={on} data-found={found} style={css({ "--play": `${PLAY_MS}ms` })}>
      <div className="fx-trace-axis">{TICKS.map((t) => <span key={t}>{t}</span>)}</div>
      {SPANS.map(([name, depth, start, length, label]) => (
        <div key={name} className="fx-span" data-slow={name === SLOWEST || undefined} style={css({ "--at": play(start), "--for": play(length), "--end": play(start + length) })}>
          <span className="fx-span-name" style={{ paddingLeft: depth * 12 }}>{name}</span>
          <span className="fx-span-lane"><i style={{ left: pct(start), width: pct(length) }} /></span>
          <span className="fx-span-time">{label}</span>
        </div>
      ))}
      <div className="fx-playhead"><i /></div>
    </div>
  );
}

/* ---------- Token cost: the total counts up while the day's usage builds ---------- */
const USAGE = [62, 65, 72, 74, 72, 70, 70, 69, 65, 62, 57, 50, 45, 47, 52, 55, 58, 62, 63, 68, 70, 71, 73, 76];
const LEGEND = ["Input", "Output", "Reasoning"];

function CostBody() {
  const on = useOn(1) || undefined;
  return (
    <>
      <div className="fx-cost-top">
        <span className="fs-cap">Total cost</span>
        <strong className="fs-figure"><Num at={1} to={142.87} digits={3} prefix="$" ms={2000} /></strong>
        <span className="fx-legend">{LEGEND.map((l, i) => <span key={l} data-k={i}>{l}</span>)}</span>
      </div>
      <div className="fx-usage" data-on={on}>
        {USAGE.map((h, i) => (
          <span key={i} style={css({ height: `${h * 1.25}%`, "--d": `${i * 45}ms` })}><i /><i /><i /></span>
        ))}
      </div>
    </>
  );
}

/* ---------- Loop guard: spend climbs, the breaker cuts it ---------- */
const CLIMB = "M0 88 C12 85 20 74 31 62 S46 50 55 58 S66 62 72 30";
const FALL = "M72 30 C75 16 82 16 88 34 S96 58 100 60";

function LoopBody() {
  const guard = useOn(1) || undefined;
  const cut = useOn(3) || undefined;
  const climb = useOn(2) || undefined;
  const { path, dot } = useFollow(2, 2200, linear);
  return (
    <>
      <div className="fx-guard">
        <span><span className="fs-cap">LLM speed</span><strong className="fs-title"><Num at={1} to={1240} suffix=" t/s" /></strong></span>
        <span className="fx-guard-switch" data-on={guard}>
          <span><span className="fs-cap">Auto-breaker</span><strong className="fs-title">Enabled</strong></span>
          <i />
        </span>
      </div>
      <div className="fx-spend" data-climb={climb} data-cut={cut}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="fx-spend-climb" aria-hidden>
          <path d={`${CLIMB} V100 H0 Z`} className="fx-area" />
          <path ref={path} d={CLIMB} className="fx-line" />
        </svg>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="fx-spend-fall" aria-hidden><path d={FALL} className="fx-line" /></svg>
        <span className="fx-limit" />
        <span ref={dot} className="fx-spend-dot" />
      </div>
    </>
  );
}

/* ---------- Distributed tracing: one request across four services ---------- */
const NODES: { name: string; time: string; x: number; y: number; at: number; slow?: boolean }[] = [
  { name: "gateway_auth", time: "18ms", x: 17, y: 46, at: 1 },
  { name: "pea_router", time: "1.1s", x: 45, y: 46, at: 2 },
  { name: "clickhouse_query", time: "42ms", x: 80, y: 24, at: 3 },
  { name: "llm_groq_llama3", time: "980ms", x: 80, y: 68, at: 4, slow: true },
];
const LINKS = { hop: "M17 46 L45 46", query: "M45 46 C62 46 60 24 80 24", model: "M45 46 C62 46 60 68 80 68" };

function Hop({ d, at, ms, slow }: { readonly d: string; readonly at: number; readonly ms: number; readonly slow?: boolean }) {
  const { path, dot } = useFollow(at, ms);
  const on = useOn(at) || undefined;
  return (
    <>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="fs-fill" aria-hidden><path ref={path} d={d} className="fx-link" /></svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="fs-fill fx-link-on" data-on={on} data-slow={slow || undefined} style={{ transitionDuration: `${ms}ms` }} aria-hidden><path d={d} className="fx-link" /></svg>
      <span ref={dot} className="fx-packet" data-on={on} style={css({ "--d": `${ms}ms` })} />
    </>
  );
}

function ServicesBody() {
  const settled = useOn(5) || undefined;
  return (
    <div className="fs-fill fx-services" data-settled={settled}>
      <Hop d={LINKS.hop} at={1} ms={700} />
      <Hop d={LINKS.query} at={2} ms={700} />
      <Hop d={LINKS.model} at={2} ms={1900} slow />
      {NODES.map((n) => (
        <In key={n.name} at={n.at} className="fx-node" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <i data-slow={n.slow || undefined} />
          <strong>{n.time}</strong>
          <span>{n.name}</span>
        </In>
      ))}
    </div>
  );
}

/* ---------- Search: a plain question becomes a query ---------- */
function SearchBody() {
  return (
    <div className="fx-search">
      <p className="fx-ask"><Typed text="Find slow LLM sessions for john@example.com" at={1} mark="slow" markAt={2} /></p>
      <In at={2} className="fx-rule" />
      <p className="fx-tql"><Typed text="SELECT * FROM spans WHERE latency > 1.5s" at={3} perChar={16} mark="latency > 1.5s" markAt={3} /></p>
    </div>
  );
}

/* ---------- Clustering: a stream of log lines folds into one pattern ---------- */
const LINES = Array.from({ length: 44 }, (_, i) => ({
  x: (i * 37 + (i % 5) * 11) % 100,
  y: 7 + ((i * 53) % 88),
  w: 44 + ((i * 29) % 76),
  d: (i * 71) % 520,
}));

function ClusterBody() {
  const on = useOn(1) || undefined;
  const fold = useOn(2) || undefined;
  return (
    <>
      <div className="fs-fill fx-logs" data-on={on} data-fold={fold}>
        {LINES.map((l, i) => (
          <i key={i} style={css({ "--x": `${l.x}cqw`, "--y": `${l.y}cqh`, "--w": `${l.w}px`, "--d": `${l.d}ms` })} />
        ))}
      </div>
      <div className="fx-pattern">
        <In at={3} className="fx-pattern-box">
          <span className="fx-pattern-name">db_timeout_e…</span>
          <strong className="fs-figure"><Num at={3} to={43} suffix="k" ms={1300} /> <small>events</small></strong>
          <span className="fs-cap">99% match, auto-grouped</span>
        </In>
        <In at={4} className="fs-in fx-pattern-note">98% volume compaction</In>
      </div>
    </>
  );
}

export default function TrasysScene({ id }: { readonly id: string }) {
  switch (id) {
    case "trasys-llm-trace":
      return <Scene at={[200, 3000]} label="One checkout request traced: eight spans over 1.24 seconds, with the 800 millisecond stripe_api call standing out"><TraceBody /></Scene>;
    case "trasys-token-cost":
      return <Scene at={[200]} label="Total cost of $142.870, above a day of input, output and reasoning tokens"><CostBody /></Scene>;
    case "trasys-loops":
      return <Scene at={[200, 700, 2900]} label="Spend climbs to its limit and the auto-breaker, which is enabled, cuts it. LLM speed is 1,240 tokens a second"><LoopBody /></Scene>;
    case "trasys-tracing":
      return <Scene at={[200, 950, 1650, 2850, 3300]} label="One request across four services: gateway_auth 18 ms, pea_router 1.1 s, clickhouse_query 42 ms and llm_groq_llama3 980 ms, the slowest call"><ServicesBody /></Scene>;
    case "trasys-search":
      return <Scene at={[250, 1900, 2350]} label="The question Find slow LLM sessions for john@example.com, translated into the query SELECT * FROM spans WHERE latency > 1.5s"><SearchBody /></Scene>;
    default:
      return <Scene at={[150, 1100, 1800, 2700]} label="A stream of log lines grouped into one pattern, db_timeout_e, with 43k events, a 99% match and 98% volume compaction"><ClusterBody /></Scene>;
  }
}
