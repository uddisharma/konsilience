"use client";

import { useReducer, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Icon from "@/components/ui/Icon";
import { PauseButton, Stars } from "./DemoParts";
import { DishArt, Rider, Skyline, Street } from "./FoodArt";
import { useAfter, useDemo, useRun } from "./useDemo";
import "./demos.css";

// Playable order for /delivery: fill the bag, cook it, hop the scooter over the puddles and ring
// the bell. One order moves through the four apps. Sample data only.

const DISHES = [
  { name: "Margherita", price: 12, making: "In the oven" },
  { name: "Burger", price: 9, making: "On the grill" },
  { name: "Noodles", price: 11, making: "In the wok" },
  { name: "Berry shake", price: 6, making: "Blending" },
];
const COLD = 3; // the shake needs no flame
const AUTO_PICKS = [[0, 3, 2], [1, 3, 0], [2, 1, 3]]; // what the demo orders, round by round
const STAGES = [
  { id: "menu", app: "Customer", icon: "cart" },
  { id: "kitchen", app: "Restaurant", icon: "food" },
  { id: "ride", app: "Courier", icon: "truck" },
  { id: "door", app: "Delivered", icon: "home" },
] as const;
type Stage = (typeof STAGES)[number]["id"];

type State = { stage: Stage; bag: number[]; ready: boolean[]; open: boolean; stars: number; round: number };
type Action = { type: "add" | "cook" | "rate"; n: number } | { type: "go"; stage: Stage } | { type: "next" | "bell" | "auto" | "again" };

const EMPTY = DISHES.map(() => 0);
const RAW = DISHES.map(() => false);
const start: State = { stage: "menu", bag: EMPTY, ready: RAW, open: false, stars: 0, round: 0 };
const MAX_EACH = 9;

const count = (bag: number[]) => bag.reduce((sum, n) => sum + n, 0);
const isPacked = (s: State) => s.bag.every((n, i) => !n || s.ready[i]);

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "add":
      return { ...s, bag: s.bag.map((n, i) => (i === a.n ? Math.min(MAX_EACH, n + 1) : n)) };
    case "cook":
      return { ...s, ready: s.ready.map((r, i) => r || i === a.n) };
    case "rate":
      return { ...s, stars: a.n };
    case "bell":
      return { ...s, open: true };
    // Any stage can be opened from the tabs; an empty bag gets the sample order.
    case "go": {
      const bag = count(s.bag) ? s.bag : EMPTY.map((_, i) => (AUTO_PICKS[0].includes(i) ? 1 : 0));
      return { ...s, bag: a.stage === "menu" ? s.bag : bag, stage: a.stage, ready: RAW, open: false, stars: 0, round: s.round + 1 };
    }
    case "again":
      return { ...start, round: s.round + 1 };
    case "next":
      return s.stage === "kitchen" ? { ...s, stage: "ride" } : { ...s, stage: "door", open: false, stars: 0 };
    // The demo playing the visitor's part.
    case "auto": {
      if (s.stage === "menu") {
        const missing = AUTO_PICKS[s.round % AUTO_PICKS.length].find((i) => !s.bag[i]);
        return missing === undefined || count(s.bag) > 2 ? { ...s, stage: "kitchen", ready: RAW } : reducer(s, { type: "add", n: missing });
      }
      if (s.stage === "kitchen") return reducer(s, { type: "cook", n: s.bag.findIndex((n, i) => n > 0 && !s.ready[i]) });
      if (s.stage === "door") return !s.open ? { ...s, open: true } : s.stars ? { ...start, round: s.round + 1 } : { ...s, stars: 5 };
      return s;
    }
  }
}

const autoDelay = (s: State) => {
  if (s.stage === "menu") return count(s.bag) ? 900 : 1800;
  if (s.stage === "kitchen") return isPacked(s) ? null : 1300;
  if (s.stage === "door") return s.stars ? 3000 : 1400;
  return null;
};
const PACKED_PAUSE = 1100;

/* ---------- The ride: a 300 × 250 street that scrolls under the scooter ---------- */
const RIDE_MS = 11000;
const REDUCED_MS = 700;
const ROAD = 1700; // length of the trip in scene units
const PUDDLES = [420, 840, 1260];
const WHEEL_X = 194; // front wheel on screen
const HOP_S = 0.85;
const HOP_H = 48;
const CLEAR_H = 7; // wheels must be this high to miss a puddle
const HOP_LEAD = 22; // the demo jumps this far before a puddle

export default function FoodDemo() {
  const frame = useRef<HTMLDivElement>(null);
  const demo = useDemo(frame);
  const [s, dispatch] = useReducer(reducer, start);
  const [flying, setFlying] = useState<{ id: number; dish: number; style: CSSProperties } | null>(null);
  const [eta, setEta] = useState(12);
  const [splash, setSplash] = useState(0);
  const bagRef = useRef<HTMLSpanElement>(null);
  const far = useRef<SVGGElement>(null);
  const near = useRef<SVGGElement>(null);
  const road = useRef<SVGPathElement>(null);
  const puddles = useRef<SVGGElement>(null);
  const scooter = useRef<SVGGElement>(null);
  const shadow = useRef<SVGEllipseElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const hop = useRef(-1); // seconds into the hop, or -1 on the ground
  const hit = useRef(-1); // last puddle already counted

  const act = (a: Action) => {
    demo.touch();
    dispatch(a);
  };
  const jump = () => {
    if (hop.current < 0) hop.current = 0;
  };

  const packed = s.stage === "kitchen" && isPacked(s);
  const auto = autoDelay(s);
  useAfter(s, demo.running && packed ? PACKED_PAUSE : null, () => dispatch({ type: "next" }));
  useAfter(s, demo.auto ? auto : null, () => dispatch({ type: "auto" }));

  useRun(
    `${s.round}-${s.stage}`,
    demo.running && s.stage === "ride",
    demo.reduced ? REDUCED_MS : RIDE_MS,
    (p, dt) => {
      const x = p * ROAD;
      if (x < PUDDLES[0] / 2) hit.current = -1;
      far.current?.setAttribute("transform", `translate(${-(x * 0.16) % 300} 0)`);
      near.current?.setAttribute("transform", `translate(${-(x * 0.8) % 300} 0)`);
      road.current?.setAttribute("transform", `translate(${-x % 40} 0)`);
      puddles.current?.setAttribute("transform", `translate(${WHEEL_X - x} 0)`);
      if (dot.current) dot.current.style.left = `${p * 100}%`;
      const minutes = Math.ceil(12 * (1 - p));
      if (minutes !== eta) setEta(minutes);

      const nextPuddle = PUDDLES.findIndex((at) => at > x);
      if (demo.auto && nextPuddle >= 0 && PUDDLES[nextPuddle] - x < HOP_LEAD) jump();
      if (hop.current >= 0) hop.current = hop.current + dt > HOP_S ? -1 : hop.current + dt;
      const up = hop.current < 0 ? 0 : Math.sin((Math.PI * hop.current) / HOP_S);
      const tilt = hop.current < 0 ? 0 : -9 * Math.cos((Math.PI * hop.current) / HOP_S);
      scooter.current?.setAttribute("transform", `translate(70 ${78 - up * HOP_H}) rotate(${tilt} 80 110) scale(1.27)`);
      if (shadow.current) shadow.current.style.opacity = `${0.28 - up * 0.16}`;

      const under = PUDDLES.findIndex((at) => Math.abs(at - x) < 9);
      if (under > hit.current && up * HOP_H < CLEAR_H) {
        hit.current = under;
        setSplash((n) => n + 1);
      }
    },
    () => {
      hop.current = -1;
      dispatch({ type: "next" });
    },
  );

  /** Adds a dish and flies a copy of it from its card into the bag. */
  const add = (n: number) => (e: MouseEvent<HTMLButtonElement>) => {
    act({ type: "add", n });
    const box = frame.current?.getBoundingClientRect();
    const to = bagRef.current?.getBoundingClientRect();
    if (!box || !to || demo.reduced) return;
    const from = e.currentTarget.getBoundingClientRect();
    const left = from.left + from.width / 2 - box.left - 28;
    const top = from.top - box.top + 14;
    const style = { left, top, "--fx": `${to.left - box.left - left - 12}px`, "--fy": `${to.top - box.top - top - 12}px` } as CSSProperties;
    setFlying((f) => ({ id: (f?.id ?? 0) + 1, dish: n, style }));
  };

  const items = count(s.bag);
  const total = s.bag.reduce((sum, n, i) => sum + n * DISHES[i].price, 0);
  const lines = DISHES.map((d, i) => ({ ...d, i, n: s.bag[i] })).filter((d) => d.n);
  const cooked = lines.filter((d) => s.ready[d.i]).length;
  const stageAt = STAGES.findIndex((x) => x.id === s.stage);

  return (
    <div ref={frame} role="group" aria-label="Playable demo: follow a sample food order" className="dm fd">
      {/* ---------- One tab per app ---------- */}
      <div className="flex items-center gap-1 p-3 pb-2">
        {STAGES.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={i === stageAt} data-on={i === stageAt || undefined} data-past={i < stageAt || undefined} onClick={() => act({ type: "go", stage: x.id })} className="fd-tab">
            <span><Icon name={i < stageAt ? "check" : x.icon} className="size-4" /></span>
            {x.app}
          </button>
        ))}
        <PauseButton paused={demo.paused} onClick={demo.togglePause} className="fd-pause" />
      </div>

      {s.stage === "menu" && (
        <div key="menu" className="dm-in flex flex-1 flex-col px-4 pb-4">
          <p className="fd-head">What are you hungry for?</p>
          <div className="mt-3 grid flex-1 grid-cols-2 gap-2.5">
            {DISHES.map((d, i) => (
              <button key={d.name} type="button" onClick={add(i)} aria-label={`Add ${d.name}, $${d.price}`} className="fd-dish">
                <DishArt dish={i} className="size-[84px]" />
                <span className="flex w-full items-center justify-between gap-1 text-left font-bold"><span>{d.name}</span><span className="tabular-nums">${d.price}</span></span>
                {s.bag[i] > 0 && <span key={s.bag[i]} className="fd-count">{s.bag[i]}</span>}
              </button>
            ))}
          </div>
          <button type="button" disabled={!items} onClick={() => act({ type: "go", stage: "kitchen" })} className="fd-go mt-3">
            <span ref={bagRef} key={items} className="fd-bag"><Icon name="cart" className="size-5" /></span>
            <span className="flex-1 text-left">{items ? `Send ${items} ${items === 1 ? "dish" : "dishes"} to the kitchen` : "Tap a dish to add it"}</span>
            {items > 0 && <span className="tabular-nums">${total}</span>}
          </button>
        </div>
      )}

      {s.stage === "kitchen" && (
        <div key="kitchen" className="dm-in fd-kitchen">
          <div className="flex items-baseline justify-between"><p className="fd-head">Order 204</p><p className="text-xs font-semibold opacity-70" role="status">{cooked} of {lines.length} ready</p></div>
          <div className="mt-3 flex flex-1 flex-col gap-2">
            {lines.map((d) => {
              const done = s.ready[d.i];
              return (
                <button key={d.name} type="button" disabled={done} onClick={() => act({ type: "cook", n: d.i })} data-done={done || undefined} className="fd-ticket">
                  <span className="fd-pan">
                    <DishArt dish={d.i} className="fd-toss size-11" />
                    {!done && d.i !== COLD && <span className="fd-flames"><i /><i /><i /></span>}
                  </span>
                  <span className="flex-1 text-left"><b className="block text-[15px]">{d.n} × {d.name}</b><span className="opacity-70">{done ? "Packed" : d.making}</span></span>
                  <span className="fd-mark">{done ? "Ready" : "Mark ready"}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3">
            <p className="text-[13px] font-semibold">{packed ? "Courier is here, right on time" : "Courier is timed to your kitchen"}</p>
            <div className="fd-lane">
              <span style={{ left: `${(cooked / lines.length) * 78}%` }}><svg viewBox="-4 -12 146 118" className="h-10 w-auto" aria-hidden><Rider /></svg></span>
              <Icon name="food" className="absolute right-2 bottom-2.5 size-5" />
            </div>
          </div>
        </div>
      )}

      {s.stage === "ride" && (
        <div key="ride" className="dm-in flex flex-1 flex-col">
          <button type="button" onClick={() => { demo.touch(); jump(); }} aria-label="Hop over the puddle" className="fd-scene">
            <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden>
              <rect y="-120" width="300" height="370" fill="#ffe9d6" /><circle cx="232" cy="78" r="24" fill="#ffc08f" />
              <g transform="translate(0 38)"><g ref={far}><Skyline x={0} /><Skyline x={300} /></g><g ref={near}><Street x={0} /><Street x={300} /></g></g>
              <path d="M0 190h300v60H0z" fill="#544d5c" /><path d="M0 190h300v4H0z" fill="#a59caf" />
              <path ref={road} d="M0 232h640" stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeDasharray="24 16" />
              <g ref={puddles} transform={`translate(${WHEEL_X} 0)`}>
                {PUDDLES.map((x) => <g key={x} transform={`translate(${x} 206)`}><ellipse rx="19" ry="5.5" fill="#7cc4f0" /><path d="M-10-1h9M3 1.500h7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></g>)}
              </g>
              <ellipse ref={shadow} cx="150" cy="207" rx="70" ry="4.5" fill="#000" opacity=".28" />
              <g ref={scooter} transform="translate(70 78) scale(1.27)"><Rider /></g>
              {splash > 0 && <g key={splash} className="fd-splash" transform="translate(194 204)"><g>{[-60, -30, 0, 30, 60].map((r) => <path key={r} d="M0-6v-15" transform={`rotate(${r})`} stroke="#7cc4f0" strokeWidth="5" strokeLinecap="round" />)}</g></g>}
            </svg>
            <span className="fd-hint">Tap to hop the puddles</span>
          </button>
          <div className="px-4 pt-3 pb-4">
            <div className="flex items-baseline justify-between"><p className="fd-head">Arriving in {eta} min</p><p className="text-xs font-semibold opacity-70">Order 204</p></div>
            <div className="mt-4 flex items-center gap-3"><Icon name="food" className="size-5" /><span className="fd-route"><span ref={dot} /></span><Icon name="home" className="size-5" /></div>
          </div>
        </div>
      )}

      {s.stage === "door" && (
        <div key="door" className="dm-in flex flex-1 flex-col px-4 pb-4">
          <p className="fd-head">{s.open ? "Enjoy your meal" : "Ring the bell"}</p>
          <button type="button" disabled={s.open} onClick={() => act({ type: "bell" })} aria-label="Ring the bell" data-open={s.open || undefined} className="fd-porch">
            <span className="fd-inside">
              {lines.map((d, i) => <span key={d.name} style={{ animationDelay: `${0.35 + i * 0.12}s` }}><DishArt dish={d.i} className="size-14" /></span>)}
            </span>
            <span className="fd-door"><i>204</i><b /></span>
            <span className="fd-bell"><i /></span>
            <span className="fd-mat" />
          </button>
          <div className="mt-3 min-h-9">{s.open ? <Stars value={s.stars} onRate={(n) => act({ type: "rate", n })} /> : <p className="pt-2 text-center font-semibold opacity-70">Tap the bell. The food is still hot.</p>}</div>
          <button type="button" onClick={() => act({ type: "again" })} className="fd-go mt-3 justify-center">Order again</button>
        </div>
      )}

      {flying && s.stage === "menu" && <span key={flying.id} className="fd-fly" style={flying.style}><DishArt dish={flying.dish} className="size-14" /></span>}
    </div>
  );
}
