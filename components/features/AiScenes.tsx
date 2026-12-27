"use client";

import { Check, In, Scene, useOn } from "./Scene";
import "./ai-scenes.css";

// Animated feature scenes for /ai, built from what the Konsilience AI film shows: a support agent working a refund
// with a person approving it, and an answer that cites the documents it came from. Same engine as the AIVA and
// Trasys scenes (./Scene.tsx).

/* ---------- Agentic AI: the agent works the refund, one step at a time ---------- */
const STEPS: [title: string, source: string, result: string][] = [
  ["Find the order", "Order system", "Done"],
  ["Check policy", "Guardrail", "Passed"],
  ["Ask for approval", "Human in the loop", "Approved"],
  ["Issue the refund", "Payments", "Done"],
];

function AgentBody() {
  const finished = useOn(5);
  return (
    <div className="fa-stage">
      <div className="fa-head">
        <span>
          <strong className="fs-title">Support agent</strong>
          <span className="fs-cap">Refund request, sample run</span>
        </span>
        <span className="fa-state" data-done={finished || undefined}>{finished ? "Done" : "Running"}</span>
      </div>
      <div className="fa-steps">
        {STEPS.map(([title, source, result], i) => (
          <In key={title} at={i + 1} className="fs-in fa-step">
            <span>
              <strong>{title}</strong>
              <span className="fs-cap">{source}</span>
            </span>
            <In at={i + 1} d={450} className="fs-in fa-result"><Check />{result}</In>
          </In>
        ))}
      </div>
    </div>
  );
}

/* ---------- Generative AI: the answer arrives with its sources ---------- */
const SOURCES: [name: string, n: string][] = [["Returns policy", "Source 1"], ["Payments handbook", "Source 2"]];

function AnswerBody() {
  return (
    <div className="fa-stage">
      <span className="fs-cap">Ask your documents</span>
      <div className="fs-talk fa-talk">
        <In at={1} className="fs-say fs-say-me"><span>Can a customer return an opened item?</span></In>
        <In at={2} className="fs-say">
          <span>
            Yes, within the return window if all parts are included.<sup>1</sup> Refunds go to the original payment method.<sup>2</sup>
          </span>
        </In>
      </div>
      <div className="fa-sources">
        {SOURCES.map(([name, n], i) => (
          <In key={name} at={i + 3} className="fs-in fa-source">
            <span>
              <strong>{name}</strong>
              <span className="fs-cap">{n}</span>
            </span>
            <In at={i + 3} d={400} className="fs-in fa-result"><Check />Cited</In>
          </In>
        ))}
      </div>
    </div>
  );
}

export default function AiScene({ id }: { readonly id: string }) {
  switch (id) {
    case "ai-agent":
      return <Scene at={[250, 1000, 1750, 2700, 3500]} label="A support agent works a refund request: it finds the order, checks the policy, asks a person for approval, then issues the refund"><AgentBody /></Scene>;
    default:
      return <Scene at={[250, 1200, 2500, 3100]} label="Asked whether a customer can return an opened item, the assistant answers from the company's documents and cites two sources, the returns policy and the payments handbook"><AnswerBody /></Scene>;
  }
}
