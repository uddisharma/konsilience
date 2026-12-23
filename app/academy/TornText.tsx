"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";

// Words that burst out through a ripped sheet of notebook paper (the /academy headline).
// On load the sheet drops in, shakes, rips open, and the words jump out one by one while scraps fly off.
// Hovering or tapping the paper makes the words hop and throws the scraps again.
// The paper is an SVG drawn in em units (100 units = 1em), so it scales with the heading. It is sized for
// about 14 characters; for longer or shorter text change W. Styles and the rip animation: training.css (.kt-torn*).

const W = 800;
const H = 230;
const MID = 115;

type Point = [number, number];

// Seeded random numbers, so the tear is the same on every render.
function random(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

const path = (points: Point[]): string => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

// One jagged edge of the hole, left to right. `side` is -1 for the top edge and 1 for the bottom one.
function holeEdge(side: 1 | -1, seed: number, grow = 0): Point[] {
  const r = random(seed);
  const points: Point[] = [];
  for (let x = 34; x <= W - 34; x += 9 + r() * 15) {
    const t = Math.abs((x - W / 2) / (W / 2 - 24));
    const depth = 68 * (1 - t ** 9) + (points.length % 2 ? 7 : -5) * r();
    points.push([x, MID + side * (Math.max(depth, 3) + grow)]);
  }
  return points;
}

function hole(grow = 0): string {
  return path([[22 - grow, MID + 4], ...holeEdge(-1, 71, grow), [W - 20 + grow, MID - 5], ...holeEdge(1, 113, grow).reverse()]);
}

// The sheet itself, with slightly rough outer edges.
function sheet(): string {
  const r = random(29);
  const rough = () => r() * 5;
  const top: Point[] = [];
  const bottom: Point[] = [];
  for (let x = 4; x <= W - 4; x += 22) {
    top.push([x, 12 + rough()]);
    bottom.push([x, H - 12 - rough()]);
  }
  return path([...top, [W - 3, 60], [W - 7, 120], [W - 2, 180], ...bottom.reverse(), [3, 170], [8, 110], [2, 55]]);
}

// Strips of paper folded back from the hole: [centre x, half width, how far it folds, sideways lean].
const TOP_FLAPS = [[112, 40, 40, -20], [236, 52, 50, 12], [402, 46, 42, -14], [560, 56, 54, 16], [694, 38, 40, 22]];
const BOTTOM_FLAPS = [[150, 48, 46, -16], [318, 50, 40, 14], [486, 54, 52, -12], [640, 46, 44, 20]];

function flap([x, half, fold, lean]: number[], side: 1 | -1): string {
  const edge = holeEdge(side, side === -1 ? 71 : 113).filter(([px]) => Math.abs(px - x) <= half);
  const y = edge[Math.floor(edge.length / 2)][1] + side * fold;
  return path([...edge, [x + lean + half * 0.34, y - side * 9], [x + lean + 4, y], [x + lean - 7, y - side * 5], [x + lean - half * 0.3, y - side * 14]]);
}

// Scraps thrown out of the rip: [label, x and y distance in em, spin in degrees, delay in ms]. No label = a plain bit of paper.
const SCRAPS: [string, number, number, number, number][] = [
  ["AI", -3.1, -2, -38, 0],
  ["Code", -1.3, -2.5, 22, 60],
  ["DevOps", 1.5, -2.4, -18, 120],
  ["Projects", 3.7, -1.7, 30, 40],
  ["DSA", -2.6, 2, 34, 100],
  ["Cloud", 2.7, 2.1, -28, 150],
  ["", -4, -0.8, 160, 30],
  ["", 0.2, -2, -140, 90],
  ["", 0.4, 2.2, 190, 20],
  ["", 4.3, 0.7, -170, 80],
];

const REPLAY_GAP = 1600;

export default function TornText({ text }: { text: string }): ReactNode {
  const [plays, setPlays] = useState(0);
  const last = useRef(0);

  const replay = () => {
    const now = performance.now();
    if (now - last.current < REPLAY_GAP) return;
    last.current = now;
    setPlays((n) => n + 1);
  };

  return (
    <span className="kt-torn" onPointerEnter={replay} onPointerDown={replay}>
      <svg className="kt-torn-paper" viewBox={`0 0 ${W} ${H}`} aria-hidden>
        <defs>
          <linearGradient id="torn-inside" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#02050f" />
            <stop offset="1" stopColor="#0f2f8c" />
          </linearGradient>
          <linearGradient id="torn-flap-top" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#aab4c9" />
            <stop offset="0.45" stopColor="#f3f5fa" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="torn-flap-bottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c3cbdc" />
            <stop offset="0.45" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e6eaf3" />
          </linearGradient>
          <clipPath id="torn-sheet">
            <path d={sheet()} />
          </clipPath>
        </defs>
        <path d={sheet()} fill="#e9edf6" />
        <g clipPath="url(#torn-sheet)" strokeWidth={1.6}>
          {[36, 62, 88, 114, 140, 166, 192].map((y) => (
            <path key={y} d={`M0 ${y}H${W}`} stroke="#a9bdea" />
          ))}
        </g>
        <g className="kt-torn-rip">
          <path d={hole(6)} fill="#ffffff" />
          <path d={hole()} fill="url(#torn-inside)" />
          <g className="kt-torn-flaps">
            {TOP_FLAPS.map((f) => (
              <path key={f[0]} d={flap(f, -1)} fill="url(#torn-flap-top)" />
            ))}
            {BOTTOM_FLAPS.map((f) => (
              <path key={f[0]} d={flap(f, 1)} fill="url(#torn-flap-bottom)" />
            ))}
          </g>
        </g>
      </svg>
      <span key={`words-${plays}`} className={plays ? "kt-torn-words kt-torn-again" : "kt-torn-words"}>
        {text.split(" ").map((word, i) => (
          <span key={word}>
            {i > 0 && " "}
            <span className="kt-torn-word" style={{ "--i": i } as CSSProperties}>
              {word}
            </span>
          </span>
        ))}
      </span>
      <span key={`scraps-${plays}`} className={plays ? "kt-torn-scraps kt-torn-again" : "kt-torn-scraps"} aria-hidden>
        {SCRAPS.map(([label, x, y, spin, delay]) => (
          <span
            key={`${x},${y}`}
            className={label ? "kt-scrap" : "kt-scrap kt-scrap-bit"}
            data-label={label}
            style={{ "--x": `${x}em`, "--y": `${y}em`, "--spin": `${spin}deg`, "--wait": `${delay}ms` } as CSSProperties}
          />
        ))}
      </span>
    </span>
  );
}
