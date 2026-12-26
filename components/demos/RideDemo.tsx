"use client";

import { useReducer, useRef, useState, type MouseEvent } from "react";
import Icon from "@/components/ui/Icon";
import { PauseButton, Stars } from "./DemoParts";
import { useAfter, useDemo, useRun } from "./useDemo";
import "./demos.css";

// Playable ride for /ride-hailing: pick a place on the map, compare fares, watch one driver at a
// time get the offer, check the PIN and ride. Sample data only.

type Point = [number, number];

// The map is drawn in a 320 × 256 field with streets on x 40/120/200/280 and y 50/100/150/200.
const W = 320;
const H = 256;
const RIDER: Point = [120, 150];
const PLACES: { name: string; icon: string; km: number; route: Point[] }[] = [
  { name: "Airport", icon: "plane", km: 14, route: [RIDER, [120, 100], [280, 100], [280, 50]] },
  { name: "Museum", icon: "bank", km: 6, route: [RIDER, [120, 50], [40, 50]] },
  { name: "Harbour", icon: "compass", km: 9, route: [RIDER, [200, 150], [200, 200], [280, 200]] },
];
const RIDES = [
  { name: "Go", seats: "4 seats", rate: 1, paint: "#f4f6fb", roof: "#dfe5f1", size: 0.92 },
  { name: "Comfort", seats: "4 seats", rate: 1.4, paint: "#ffc21a", roof: "#ffd35c", size: 1 },
  { name: "XL", seats: "6 seats", rate: 1.9, paint: "#3b82f6", roof: "#7fb0ff", size: 1.18 },
  { name: "Premium", seats: "4 seats", rate: 2.6, paint: "#454b5c", roof: "#6a7288", size: 1.06 },
];
const DRIVERS: { name: string; rating: string; away: string; path: Point[] }[] = [
  { name: "Dev", rating: "4.6", away: "1 min", path: [[200, 100], [200, 150], RIDER] },
  { name: "Meera", rating: "4.9", away: "2 min", path: [[40, 200], [40, 150], RIDER] },
  { name: "Arjun", rating: "4.8", away: "4 min", path: [[280, 150], RIDER] },
];
const MATCHED = 1; // Dev is nearest but passes, so the offer moves to Meera
const PIN = "4821";
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const REPLIES = ["I'm at the gate", "In a blue jacket", "Be right there"];
const PICKUP_MS = 5200;
const TRIP_MS = 5600;
const REDUCED_MS = 700;

const fare = (km: number, rate: number) => Math.round((3 + km * 0.8) * rate);

/** Rounded street path through right-angle corners. */
const CORNER = 12;
function toPath(points: Point[]) {
  return points
    .map(([x, y], i) => {
      const prev = points[i - 1];
      const next = points[i + 1];
      if (!prev) return `M${x} ${y}`;
      if (!next) return `L${x} ${y}`;
      const near = ([a, b]: Point): Point => [x + Math.sign(a - x) * CORNER, y + Math.sign(b - y) * CORNER];
      const [ax, ay] = near(prev);
      const [bx, by] = near(next);
      return `L${ax} ${ay}Q${x} ${y} ${bx} ${by}`;
    })
    .join("");
}
const heading = ([ax, ay]: Point, [bx, by]: Point) => (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
const place = ([x, y]: Point, angle: number) => `translate(${x} ${y}) rotate(${angle})`;

type Stage = "where" | "fare" | "match" | "pickup" | "pin" | "trip" | "done";
type State = { stage: Stage; to: number; ride: number; offer: number; pin: string; reply: number | null; stars: number; round: number };
type Action =
  | { type: "to" | "ride" | "reply" | "rate"; n: number }
  | { type: "key"; key: string }
  | { type: "book" | "next" | "auto" | "again" };

const start: State = { stage: "where", to: 0, ride: 0, offer: 0, pin: "", reply: null, stars: 0, round: 0 };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "to":
      return { ...s, stage: "fare", to: a.n };
    case "ride":
      return { ...s, ride: a.n };
    case "book":
      return { ...s, stage: "match", offer: 0 };
    case "reply":
      return { ...s, reply: a.n };
    case "key":
      return s.pin.length < PIN.length ? { ...s, pin: s.pin + a.key } : s;
    case "rate":
      return { ...s, stars: a.n };
    case "again":
      return { ...start, round: s.round + 1, ride: s.ride };
    // Steps the app takes by itself.
    case "next":
      if (s.stage === "match") return s.offer < MATCHED ? { ...s, offer: s.offer + 1 } : { ...s, stage: "pickup", reply: null };
      if (s.stage === "pickup") return { ...s, stage: "pin", pin: "" };
      if (s.stage === "pin") return s.pin === PIN ? { ...s, stage: "trip" } : { ...s, pin: "" };
      if (s.stage === "trip") return { ...s, stage: "done", stars: 0 };
      return s;
    // The demo playing the visitor's part.
    case "auto": {
      const pick = (s.round + 1) % RIDES.length;
      if (s.stage === "where") return { ...s, stage: "fare", to: s.round % PLACES.length };
      if (s.stage === "fare") return s.ride === pick ? { ...s, stage: "match", offer: 0 } : { ...s, ride: pick };
      if (s.stage === "pickup") return { ...s, reply: 0 };
      if (s.stage === "pin") return { ...s, pin: s.pin + PIN[s.pin.length] };
      if (s.stage === "done") return s.stars ? { ...start, round: s.round + 1, ride: s.ride } : { ...s, stars: 5 };
      return s;
    }
  }
}

/** Delay before the app's own next step, or null when it waits for the visitor or the car. */
const nextDelay = (s: State) => {
  if (s.stage === "match") return 1500;
  if (s.stage === "pin" && s.pin.length === PIN.length) return 700;
  return null;
};
const autoDelay = (s: State) => {
  if (s.stage === "where") return 2200;
  if (s.stage === "fare") return 1600;
  if (s.stage === "pickup") return s.reply === null ? 1500 : null;
  if (s.stage === "pin") return s.pin ? 380 : 1100;
  if (s.stage === "done") return s.stars ? 3000 : 1300;
  return null;
};

const HEADLINES: Record<Stage, string> = {
  where: "Where to?",
  fare: "Pick a ride",
  match: "Finding your driver",
  pickup: "Meera is on the way",
  pin: "Check the PIN",
  trip: "On the trip",
  done: "You have arrived",
};

function Cab({ ride, lights }: { readonly ride: number; readonly lights: boolean }) {
  const { paint, roof, size } = RIDES[ride];
  return (
    <g transform={`scale(${size * 0.86})`}>
      <path d="M20-6l34-11v34L20 6Z" fill="#fff3b0" className="rd-beam" data-on={lights || undefined} />
      <rect x="-19" y="-9" width="40" height="21" rx="7" fill="#000" opacity=".22" />
      <path d="M-13-12h7M7-12h7M-13 12h7M7 12h7" stroke="#0b0d13" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="-20" y="-11" width="40" height="22" rx="7.5" fill={paint} stroke="#0b1220" strokeOpacity=".25" />
      <path d="M-13-8h6v16h-6c-1.5-5-1.5-11 0-16ZM5-8.500h6c3 5 3 12 0 17H5Z" fill="#25324a" />
      <rect x="-7" y="-8.5" width="12" height="17" rx="2.5" fill={roof} />
      <path d="M18.5-8v4M18.5 4v4" stroke="#fff6cf" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M-19-8v3M-19 5v3" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

const STREETS = "M-10 50H330M-10 100H330M-10 150H330M-10 200H330M40-10V270M120-10V270M200-10V270M280-10V270M-10 246H330M-10 8H330";
const HOUSES: [number, number, number, number][] = [[54, 62, 24, 26], [84, 62, 22, 26], [134, 18, 52, 20], [214, 18, 24, 20], [244, 18, 22, 20], [134, 62, 24, 26], [164, 62, 22, 26], [54, 112, 52, 26], [134, 112, 24, 26], [164, 112, 22, 26], [214, 112, 52, 26], [54, 162, 24, 26], [84, 162, 22, 26], [134, 162, 52, 26], [214, 162, 24, 26], [244, 162, 22, 26], [54, 212, 52, 22], [134, 212, 52, 22], [2, 62, 24, 26], [2, 112, 24, 26], [2, 162, 24, 26], [294, 62, 24, 26], [294, 112, 24, 26]];

function CityMap() {
  return (
    <>
      <rect width={W} height={H} className="rd-land" />
      <path d="M54 18h52v20H54zM214 62h52v26h-52z" className="rd-park" />
      <path d="M214 214c20-6 40 4 60-2s30-60 60-56v120H200c0-30 4-58 14-62Z" className="rd-water" />
      <path d={STREETS} className="rd-street" />
      {HOUSES.map(([x, y, w, h]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y + 2.5} width={w} height={h} rx="3" className="rd-side" />
          <rect x={x} y={y} width={w} height={h} rx="3" className="rd-roof" />
          <path d={`M${x + 6} ${y + 7}h5M${x + w - 11} ${y + h - 7}h5`} className="rd-window" />
        </g>
      ))}
      {[[224, 72], [238, 80], [254, 70], [64, 26], [82, 32], [98, 25]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" className="rd-tree" />)}
    </>
  );
}

export default function RideDemo() {
  const frame = useRef<HTMLDivElement>(null);
  const demo = useDemo(frame);
  const [s, dispatch] = useReducer(reducer, start);
  const [night, setNight] = useState(false);
  const cab = useRef<SVGGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  const act = (a: Action) => {
    demo.touch();
    dispatch(a);
  };

  const to = PLACES[s.to];
  const driver = DRIVERS[MATCHED];
  const driving = s.stage === "pickup" || s.stage === "trip";
  const onRoute = s.stage === "pickup" ? driver.path : to.route;
  const wait = nextDelay(s);
  const auto = autoDelay(s);
  useAfter(s, demo.running ? wait : null, () => dispatch({ type: "next" }));
  useAfter(s, demo.auto && wait === null ? auto : null, () => dispatch({ type: "auto" }));

  const fullMs = s.stage === "pickup" ? PICKUP_MS : TRIP_MS;
  useRun(
    `${s.round}-${s.stage}`,
    demo.running && driving,
    demo.reduced ? REDUCED_MS : fullMs,
    (p) => {
      const path = line.current;
      if (!path || !cab.current) return;
      const length = path.getTotalLength();
      const at = length * (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);
      const a = path.getPointAtLength(Math.max(0, at - 2));
      const b = path.getPointAtLength(Math.min(length, at + 2));
      cab.current.setAttribute("transform", place([(a.x + b.x) / 2, (a.y + b.y) / 2], heading([a.x, a.y], [b.x, b.y])));
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${-at}`; // the road already driven clears behind the cab
      if (bar.current) bar.current.style.transform = `scaleX(${at / length})`;
    },
    () => dispatch({ type: "next" }),
  );

  /** Tapping anywhere on the map picks the nearest place. */
  const pickNearest = (e: MouseEvent<HTMLDivElement>) => {
    if (s.stage !== "where" && s.stage !== "fare") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * W;
    const y = ((e.clientY - box.top) / box.height) * H;
    const far = PLACES.map(({ route }) => {
      const [px, py] = route[route.length - 1];
      return Math.hypot(px - x, py - y);
    });
    act({ type: "to", n: far.indexOf(Math.min(...far)) });
  };

  const choosing = s.stage === "where" || s.stage === "fare";
  const end = to.route[to.route.length - 1];
  const firstLeg = heading(driver.path[0], driver.path[1]);
  const cabAt: Record<string, string> = {
    pickup: place(driver.path[0], firstLeg),
    pin: place(RIDER, 0),
    trip: place(RIDER, 0),
    done: place(end, heading(to.route[to.route.length - 2], end)),
  };
  const wrongPin = s.pin.length === PIN.length && s.pin !== PIN;

  return (
    <div ref={frame} role="group" aria-label="Playable demo: book a sample ride" className="dm rd" data-night={night || undefined}>
      {/* ---------- Map ---------- */}
      <div className="relative" onClick={pickNearest} style={{ cursor: choosing ? "pointer" : undefined }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" aria-hidden>
          <CityMap />
          {s.stage !== "where" && s.stage !== "pickup" && s.stage !== "done" && (
            <path key={`plan-${s.round}-${s.to}`} d={toPath(to.route)} pathLength={1} className="rd-plan" />
          )}
          {driving && <path key={s.stage} ref={line} d={toPath(onRoute)} className="rd-route" />}
          {s.stage === "match" && <circle key={s.offer} cx={RIDER[0]} cy={RIDER[1]} r="26" className="rd-radar" />}

          {!cabAt[s.stage] && DRIVERS.map((d, i) => (
            <g key={d.name} transform={place(d.path[0], heading(d.path[0], d.path[1]))} className="rd-idle" data-off={(s.stage === "match" && i !== s.offer) || undefined}>
              {s.stage === "match" && i === s.offer && <circle r="20" className="rd-asked" />}
              <Cab ride={s.ride} lights={night} />
            </g>
          ))}
          {cabAt[s.stage] && <g key={s.round} ref={cab} transform={cabAt[s.stage]}><Cab ride={s.ride} lights={night} /></g>}

          {s.stage !== "trip" && s.stage !== "done" && (
            <g transform={`translate(${RIDER[0]} ${RIDER[1] - 3})`}>
              <ellipse cy="3" rx="11" ry="4.5" fill="#1a69fd" className="rd-spot" />
              <g className="rd-rider">
                <path d="M0 0C-9-11-14-17-14-25a14 14 0 0 1 28 0C14-17 9-11 0 0Z" fill="#0b1220" stroke="#fff" strokeWidth="1.5" />
                <circle cy="-25" r="9.6" fill="#ffd9c2" />
                <path d="M-9.6-26a9.6 9.6 0 0 1 19.2 0c-3.6.6-6-1.2-7.8-3.6-2.4 3-6.6 4.2-11.4 3.600Z" fill="#4a2c20" />
                <path d="M-3-23v.6M3-23v.6M-2.4-19.400c1.5 1.2 3.3 1.2 4.8 0" stroke="#4a2c20" strokeWidth="1.2" strokeLinecap="round" fill="none" />
              </g>
            </g>
          )}
        </svg>

        {PLACES.map((p, i) => {
          const [x, y] = p.route[p.route.length - 1];
          const on = !choosing || s.stage === "fare" ? i === s.to : false;
          if (!choosing && i !== s.to) return null;
          return (
            <button
              key={p.name}
              type="button"
              disabled={!choosing}
              data-on={on || undefined}
              data-arrived={s.stage === "done" || undefined}
              onClick={(e) => { e.stopPropagation(); act({ type: "to", n: i }); }}
              className="rd-place"
              style={{ left: `clamp(50px, ${(x / W) * 100}%, 100% - 50px)`, top: `${(y / H) * 100}%` }}
            >
              <Icon name={p.icon} className="size-3.5" /> {p.name}
            </button>
          );
        })}

        {s.stage === "pickup" && s.reply !== null && <span key={s.reply} className="rd-bubble">{REPLIES[s.reply]}</span>}
        <button type="button" onClick={(e) => { e.stopPropagation(); demo.touch(); setNight((n) => !n); }} aria-pressed={night} aria-label="Night map" className="dm-round rd-round left-[calc(50%-36px)]">
          <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
            {night ? <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM11 1h2v3h-2zM11 20h2v3h-2zM1 11h3v2H1zM20 11h3v2h-3z" /> : <path d="M20 14.500A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.500Z" />}
          </svg>
        </button>
        <span onClick={(e) => e.stopPropagation()}><PauseButton paused={demo.paused} onClick={demo.togglePause} className="rd-round left-[calc(50%+4px)]" /></span>
      </div>

      {/* ---------- Sheet ---------- */}
      <div className="rd-sheet">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[17px] font-bold tracking-tight">{HEADLINES[s.stage]}</p>
          <p className="rd-mute text-xs font-medium">{s.stage === "where" ? "Tap the map" : `${to.name}, ${to.km} km`}</p>
        </div>

        <div key={s.stage} className="dm-in mt-3 flex min-h-0 flex-1 flex-col">
          {s.stage === "where" && (
            <div className="flex flex-col gap-2">
              {PLACES.map((p, i) => (
                <button key={p.name} type="button" onClick={() => act({ type: "to", n: i })} className="rd-row">
                  <Icon name={p.icon} className="size-4 text-[#1a69fd]" />
                  <span className="flex-1 text-left font-semibold">{p.name}</span>
                  <span className="rd-mute">from ${fare(p.km, 1)}</span>
                </button>
              ))}
            </div>
          )}

          {s.stage === "fare" && (
            <>
              <div className="grid grid-cols-4 gap-1.5">
                {RIDES.map((r, i) => (
                  <button key={r.name} type="button" aria-pressed={i === s.ride} data-on={i === s.ride || undefined} onClick={() => act({ type: "ride", n: i })} className="rd-ride">
                    <svg viewBox="-26 -16 52 32" className="h-7 w-full" aria-hidden><Cab ride={i} lights={false} /></svg>
                    <span className="text-[11px] font-semibold">{r.name}</span>
                    <span className="text-base font-bold tabular-nums">${fare(to.km, r.rate)}</span>
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => act({ type: "book" })} className="rd-go mt-auto">Book {RIDES[s.ride].name} for ${fare(to.km, RIDES[s.ride].rate)}</button>
            </>
          )}

          {s.stage === "match" && (
            <div className="flex flex-col gap-2">
              {DRIVERS.map((d, i) => {
                const passed = i < s.offer;
                const asked = i === s.offer;
                return (
                  <div key={d.name} className="rd-row" data-on={asked || undefined} data-off={passed || undefined}>
                    <span className="grid size-6 place-items-center rounded-full bg-[#1a69fd] text-[11px] font-bold text-white">{d.name[0]}</span>
                    <span className="font-semibold">{d.name}</span>
                    <span className="rd-mute flex-1 text-left">{d.rating} · {d.away}</span>
                    <span className="text-xs font-semibold">{passed ? "Passed" : asked ? "Offered" : "Waiting"}</span>
                    {asked && <span key={s.offer} className="rd-offer" />}
                  </div>
                );
              })}
            </div>
          )}

          {s.stage === "pickup" && (
            <>
              <p className="rd-mute text-[13px]">{RIDES[s.ride].name}, {RIDES[s.ride].seats}, rated {driver.rating}. Tell them where you are:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {REPLIES.map((r, i) => (
                  <button key={r} type="button" data-on={s.reply === i || undefined} onClick={() => act({ type: "reply", n: i })} className="rd-chip">{r}</button>
                ))}
              </div>
              <span className="rd-track mt-auto"><span ref={bar} /></span>
            </>
          )}

          {s.stage === "pin" && (
            <div className="grid flex-1 grid-cols-[1fr_auto] gap-4">
              <div className="flex flex-col">
                <p className="rd-mute text-[13px]">The rider shows</p>
                <p className="text-2xl font-bold tracking-[.18em] tabular-nums">{PIN}</p>
                <p className="rd-mute mt-auto text-[13px]" role="status">{wrongPin ? "Wrong PIN, try again" : s.pin === PIN ? "PIN matches" : "The driver types it"}</p>
                <div className="mt-1.5 flex gap-1.5" data-shake={wrongPin || undefined}>
                  {[...PIN].map((_, i) => <span key={i} className="rd-digit" data-on={s.pin === PIN || undefined}>{s.pin[i] ?? ""}</span>)}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {KEYS.map((k) => (
                  <button key={k} type="button" onClick={() => act({ type: "key", key: k })} data-hint={(!demo.auto && k === PIN[s.pin.length]) || undefined} className={`rd-key ${k === "0" ? "col-start-2" : ""}`}>{k}</button>
                ))}
              </div>
            </div>
          )}

          {s.stage === "trip" && (
            <>
              <p className="rd-mute text-[13px]">Rider and admin both follow the car on the live map.</p>
              <div className="rd-row mt-3"><Icon name="lock" className="size-4 text-[#1a69fd]" /><span className="flex-1 font-semibold">PIN verified</span><span className="rd-mute">Fare fixed at ${fare(to.km, RIDES[s.ride].rate)}</span></div>
              <span className="rd-track mt-auto"><span ref={bar} /></span>
            </>
          )}

          {s.stage === "done" && (
            <>
              <div className="rd-row"><Icon name="bank" className="size-4 text-[#1a69fd]" /><span className="flex-1 font-semibold">Paid from wallet</span><span className="font-bold tabular-nums">${fare(to.km, RIDES[s.ride].rate)}</span></div>
              <div className="my-auto"><Stars value={s.stars} onRate={(n) => act({ type: "rate", n })} /></div>
              <button type="button" onClick={() => act({ type: "again" })} className="rd-go">Ride again</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
