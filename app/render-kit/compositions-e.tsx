import type { ReactNode } from "react";
import type { Entry } from "@/lib/image-registry";
import { outdatedSkills, tracks } from "@/lib/training";
import { BARLOW, Frame, Label, MONO, Slab, iso, tint, u } from "./kit";

// Images for /training. One art direction each (see lib/image-registry.ts).

type P = { e: Entry; og: boolean };

/* ---------- Training hero: typographic poster, split into "stopped teaching" and "teaching now" ---------- */
const HERO_OLD = outdatedSkills.slice(0, 5).map((s) => s.skill);
const HERO_NEW = tracks.slice(0, 5).map((t) => t.title);

function TrainingHero({ e, og }: P) {
  const [, ink, ac] = e.palette;
  const row = og ? 1.05 : 1.9;
  return (
    <Frame e={e} og={og} logo="tr">
      <div className="absolute" style={{ left: "6%", top: og ? "9%" : "8%" }}>
        <Label style={{ color: ac }}>Konsilience · Training</Label>
        <h2 style={{ fontSize: u(og ? 6.4 : 7.6), fontWeight: 600, lineHeight: 0.98, letterSpacing: "-0.035em", marginTop: u(2) }}>
          Skills AI
          <br />
          <span style={{ color: ac }}>can&apos;t replace</span>
        </h2>
      </div>
      <div className="absolute grid grid-cols-2" style={{ left: "6%", right: "6%", bottom: og ? "8%" : "7%", borderTop: `1px solid ${tint(ink, 0.3)}` }}>
        <div style={{ paddingTop: u(2.2), paddingRight: u(3) }}>
          <Label style={{ color: tint(ink, 0.45) }}>Stopped teaching</Label>
          <ul style={{ marginTop: u(1.4) }}>
            {HERO_OLD.map((s) => (
              <li key={s} className="flex items-center" style={{ gap: u(1.4), padding: `${u(row)} 0`, borderBottom: `1px solid ${tint(ink, 0.12)}`, fontSize: u(og ? 1.9 : 2.2), fontWeight: 600, color: tint(ink, 0.4) }}>
                <span style={{ fontFamily: MONO, color: tint(ink, 0.4) }}>−</span>
                <span className="relative">
                  {s}
                  <span aria-hidden className="absolute" style={{ left: "-3%", right: "-3%", top: "54%", height: u(og ? 0.22 : 0.28), background: tint(ink, 0.75), transform: "rotate(-1.5deg)" }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div style={{ paddingTop: u(2.2), paddingLeft: u(3), borderLeft: `1px solid ${tint(ink, 0.3)}` }}>
          <Label style={{ color: ac }}>Teaching now</Label>
          <ul style={{ marginTop: u(1.4) }}>
            {HERO_NEW.map((s, i) => (
              <li key={s} className="flex items-center" style={{ gap: u(1.4), padding: `${u(row)} 0`, borderBottom: `1px solid ${tint(ink, 0.12)}`, fontSize: u(og ? 1.9 : 2.2), fontWeight: 600 }}>
                <span style={{ fontFamily: BARLOW, fontSize: u(og ? 2.2 : 2.6), color: ac, lineHeight: 1 }}>0{i + 1}</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- What a student ships: isometric capstone stack, labels left and stack right ---------- */
// Layers from the bottom up: [name, what the student builds]. The agent layer is drawn in the accent colour.
const SHIP_LAYERS: [string, string][] = [
  ["Data & retrieval", "Embeddings, vector search, RAG"],
  ["MCP tools", "Your APIs, exposed safely to the model"],
  ["AI agent", "Plans, calls tools, finishes the task"],
  ["Evals & tracing", "Quality, cost and regressions"],
  ["Live product", "Deployed, monitored, on a real URL"],
];
const SHIP_ACCENT = 2;
const SHIP_SIDE = 30;
const SHIP_THICK = 2;
const SHIP_GAP = 6.4;

function TrainingCapstone({ e, og }: P) {
  const [bg, ink, ac] = e.palette;
  const last = SHIP_LAYERS.length - 1;
  return (
    <Frame e={e} og={og} logo="tl">
      <div className="absolute" style={{ left: "6%", top: "9%" }}>
        <Label style={{ color: tint(ink, 0.55) }}>Capstone project</Label>
        <h2 style={{ fontSize: u(5.2), fontWeight: 600, lineHeight: 1, letterSpacing: "-0.03em", marginTop: u(1.8), whiteSpace: "nowrap" }}>
          What you <span style={{ color: ac }}>ship</span>
        </h2>
      </div>
      <svg viewBox="-104 -36 140 70" className="absolute" style={{ right: "2%", bottom: "4%", height: "74%", width: "auto" }} aria-hidden>
        {SHIP_LAYERS.map(([name, text], i) => {
          const z = i * SHIP_GAP;
          const accent = i === SHIP_ACCENT;
          const [lx, ly] = iso(0, SHIP_SIDE, z + SHIP_THICK);
          const [fx, fy] = iso(SHIP_SIDE, SHIP_SIDE, z + SHIP_THICK);
          return (
            <g key={name}>
              <Slab x={0} y={0} z={z} w={SHIP_SIDE} d={SHIP_SIDE} h={SHIP_THICK} top={accent ? ac : bg} left={accent ? tint(ac, 0.7) : bg} right={accent ? tint(ac, 0.85) : bg} stroke={accent ? ac : ink} sw={0.2} />
              {i < last && <line x1={fx} y1={fy} x2={fx} y2={fy - (SHIP_GAP - SHIP_THICK)} stroke={ac} strokeWidth={0.45} />}
              <circle cx={fx} cy={fy} r={0.8} fill={accent ? ink : ac} />
              <line x1={-52} y1={ly} x2={lx - 1} y2={ly} stroke={tint(ink, 0.35)} strokeWidth={0.14} />
              <text x={-100} y={ly + 1} fontSize={2.1} fontFamily={MONO} fill={tint(ink, 0.5)}>0{i + 1}</text>
              <text x={-94} y={ly + 1} fontSize={3} fontWeight={600} fill={accent ? ac : ink}>{name}</text>
              <text x={-94} y={ly + 3.9} fontSize={1.95} fontWeight={500} fill={tint(ink, 0.55)}>{text}</text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

/* ---------- Mentor code review: pull-request fragment cropped by the right and bottom edges ---------- */
type Line = { n: number; kind: " " | "+" | "-"; code: string };
const DIFF: Line[] = [
  { n: 12, kind: " ", code: "const agent = createAgent({" },
  { n: 13, kind: " ", code: '  model: "claude-sonnet",' },
  { n: 14, kind: "-", code: "  tools: [searchOrders, refundOrder]," },
  { n: 15, kind: "+", code: "  tools: [searchOrders, withApproval(refundOrder)]," },
  { n: 16, kind: "+", code: "  maxSteps: 8," },
  { n: 17, kind: "+", code: "  budget: { maxTokens: 20_000 }," },
  { n: 18, kind: " ", code: "});" },
];
const COMMENTS: [string, string][] = [
  ["Mentor", "Refunds move money. Gate the tool behind human approval before this ships."],
  ["Mentor", "Nice. Add an eval for the refund path so a prompt change can't break it."],
];

function TrainingReview({ e, og }: P) {
  const [, ink, ac] = e.palette;
  const rule = `1px solid ${tint(ink, 0.16)}`;
  return (
    <Frame e={e} og={og} logo="bl">
      <div className="absolute" style={{ left: "6%", top: "9%", width: "30%" }}>
        <Label style={{ color: ac }}>Mentor review</Label>
        <h2 style={{ fontSize: u(4.6), fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.03em", marginTop: u(1.8) }}>
          Every pull request, reviewed
        </h2>
        <p style={{ fontSize: u(1.7), fontWeight: 500, lineHeight: 1.55, marginTop: u(2), color: tint(ink, 0.65) }}>By engineers who ship AI agents for clients.</p>
      </div>
      {/* the PR panel runs off the right and bottom edges */}
      <div className="absolute" style={{ left: "40%", top: "9%", right: "-6%", bottom: "-8%", border: rule, borderRadius: u(1.4), background: tint(ink, 0.04), fontFamily: MONO, overflow: "hidden" }}>
        <div className="flex items-center" style={{ gap: u(2), padding: `${u(1.5)} ${u(2.2)}`, borderBottom: rule, fontSize: u(1.45), color: tint(ink, 0.7) }}>
          <span>agents/refund.ts</span>
          <span style={{ color: ac }}>+3 −1</span>
        </div>
        <div style={{ fontSize: u(1.5), lineHeight: 1 }}>
          {DIFF.map((l) => (
            <div key={l.n}>
              <div className="flex" style={{ padding: `${u(0.85)} ${u(2.2)}`, background: l.kind === "+" ? tint(ac, 0.14) : l.kind === "-" ? tint(ink, 0.06) : undefined, color: l.kind === "-" ? tint(ink, 0.45) : ink }}>
                <span style={{ width: u(3.4), color: tint(ink, 0.35) }}>{l.n}</span>
                <span style={{ width: u(2), color: l.kind === "+" ? ac : undefined }}>{l.kind}</span>
                <span style={{ whiteSpace: "pre", textDecoration: l.kind === "-" ? "line-through" : undefined }}>{l.code}</span>
              </div>
              {(l.n === 15 || l.n === 17) && (
                <Comment who={COMMENTS[l.n === 15 ? 0 : 1][0]} text={COMMENTS[l.n === 15 ? 0 : 1][1]} ink={ink} ac={ac} />
              )}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function Comment({ who, text, ink, ac }: { who: string; text: string; ink: string; ac: string }): ReactNode {
  return (
    <div style={{ margin: `${u(1)} ${u(2.2)} ${u(1.2)} ${u(5.6)}`, padding: `${u(1.3)} ${u(1.6)}`, borderLeft: `${u(0.3)} solid ${ac}`, background: tint(ink, 0.06), fontFamily: "var(--font-jakarta), sans-serif", maxWidth: "72%" }}>
      <span style={{ fontSize: u(1.35), fontWeight: 600, color: ac }}>{who}</span>
      <p style={{ fontSize: u(1.5), fontWeight: 500, lineHeight: 1.45, marginTop: u(0.5), color: ink }}>{text}</p>
    </div>
  );
}

export const trainingCompositions: Record<string, (p: P) => ReactNode> = {
  "training-hero": TrainingHero,
  "training-capstone": TrainingCapstone,
  "training-review": TrainingReview,
};
