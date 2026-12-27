import Link from "next/link";
import AiScene from "@/components/features/AiScenes";
import AivaScene from "@/components/features/AivaScenes";
import FeatureGrid from "@/components/features/FeatureGrid";
import { designStudies } from "@/lib/designStudies";
import TrasysScene from "@/components/features/TrasysScenes";
import Icon from "@/components/ui/Icon";
import Reveal, { LineReveal } from "@/components/ui/Reveal";
import { aiSolutions, aiStack, responsibleAi } from "@/lib/catalog";
import { brand } from "@/lib/content";
import "@/app/trasys/trasys.css";
import "@/app/aiva/aiva.css";

// The former /ai landing page, now the AI Solutions service page (2026-12-27). /ai redirects there (next.config.ts).
// These sections carry over what the landing page had that the service template does not: the five AI solutions as
// animated cards, the responsible-AI list and the stack.

/** The service page these sections are shown on. */
export const AI_SERVICE_SLUG = "ai-solutions";

/** Questions from the former /ai page, added to the service page's own FAQ (and its FAQ schema). */
export const aiFaqs = [
  { q: "Where should we start with AI?", a: "With a use-case assessment. We rank opportunities by value, feasibility and data readiness, then prototype the best one in weeks." },
  { q: "Is our data safe with LLMs?", a: "Yes. We use enterprise endpoints with zero data retention, private deployments where needed, and PII redaction." },
  { q: "Which models do you use?", a: "We are model-agnostic: OpenAI, Claude, Gemini and open-source models, chosen per use case on quality, cost and latency." },
  { q: "How do you measure AI quality?", a: "With automated evaluation suites, human review and production monitoring tied to business KPIs." },
];

// The five solutions, then our own observability product.
const features = [
  ...aiSolutions.map((s) => ({ icon: s.icon, title: s.name, text: s.short, uses: s.useCases, href: `/ai/${s.slug}` })),
  { icon: "chart", title: brand.product.name, text: `We watch what we ship. ${brand.product.name} is our own ${brand.product.short}.`, uses: ["Traces", "Token cost", "Loop detection", "Alerts"], href: "/trasys" },
];

// Status tag beside each responsible-AI item, in the same order.
const RESPONSIBLE_TAGS = ["every call", "audit log", "approval", "every release"];

// The cards that get an animated scene, by title. The agent and answer scenes are built from the Konsilience AI film
// (components/features/AiScenes.tsx); the other two are the real AIVA and Trasys scenes. AI copilots and computer
// vision have no real material to show, so they stay in the plain list below the cards.
const FEATURED = ["Agentic AI", "Generative AI", "Conversational AI", brand.product.name];
const sceneFor = (title: string) => {
  switch (title) {
    case "Agentic AI":
      return <AiScene id="ai-agent" />;
    case "Generative AI":
      return <AiScene id="ai-answer" />;
    case "Conversational AI":
      return <AivaScene id="aiva-order" />;
    default:
      return <TrasysScene id="trasys-llm-trace" />;
  }
};
const featured = FEATURED.map((title) => features.find((f) => f.title === title)!);
const more = features.filter((f) => !FEATURED.includes(f.title));

export default function AiOverview() {
  return (
    // The wrapper only scopes the .av-* styles; the page's black background shows through.
    <div className="kt aiva" style={{ background: "transparent" }}>
      {/* ---------- The five AI solutions ---------- */}
      <section id="ai-solutions" className="sec av-sec scroll-mt-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="av-eyebrow">What we build</p>
              <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["Five ways", "to put AI to work"]} />
            </div>
            <p className="av-p max-w-sm !text-base">
              Patterns we have taken from prototype to production, like{" "}
              <Link href="/aiva" className="av-link">AIVA, our AI voice agent</Link>.
            </p>
          </div>

          <FeatureGrid items={featured.map((f) => ({ title: f.title, text: f.text, href: f.href, meta: f.uses.join(", "), visual: sceneFor(f.title) }))} />

          <ul className="mt-12 grid border-t border-[var(--av-line)] md:grid-cols-2 md:gap-x-16">
            {more.map((f) => (
              <Reveal as="li" key={f.title} variant="fade" className="av-feat">
                <Link href={f.href} className="flex gap-4 py-6">
                  <Icon name={f.icon} className="mt-0.5 size-5 shrink-0 text-[var(--av-t3)]" strokeWidth={1.5} />
                  <div>
                    <h3 className="av-h3 text-[var(--av-t1)]">{f.title}</h3>
                    <p className="av-p mt-2">{f.text}</p>
                    <p className="av-meta mt-3">{f.uses.join(", ")}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- AI automation case studies ---------- */}
      <section className="sec av-sec">
        <div className="wrap">
          <div className="max-w-2xl">
            <LineReveal className="av-h2 text-[var(--av-t1)]" lines={["AI automation", "case studies"]} />
            <p className="av-p mt-6 !text-base">Four systems we have designed, each with its problem, architecture and test plan.</p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {designStudies.map((d) => (
              <li key={d.slug}>
                <Link href={`/portfolio/${d.slug}`} className="group block h-full rounded-3xl border border-[var(--av-line)] p-7 transition-colors hover:border-primary">
                  <p className="av-meta">{d.who}</p>
                  <h3 className="av-h3 mt-3 text-[var(--av-t1)] transition-colors group-hover:text-primary">{d.name}</h3>
                  <p className="av-p mt-3">{d.does}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Responsible AI ---------- */}
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="av-eyebrow">Trust and safety</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["Responsible AI,", "by design"]} />
            <p className="av-p mt-6 max-w-sm !text-base">Guardrails, review steps and testing are part of the build from the start.</p>
          </div>
          <ol className="border-t border-[var(--av-line)]">
            {responsibleAi.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 80} variant="fade" className="av-reason flex gap-6 py-8 sm:gap-8">
                <span className="av-meta av-num pt-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="av-h3 text-[var(--av-t1)]">{item.title}</h3>
                    <span className="av-meta">{RESPONSIBLE_TAGS[i]}</span>
                  </div>
                  <p className="av-p mt-3 max-w-xl">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Stack ---------- */}
      <section id="ai-stack" className="sec av-sec scroll-mt-28">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="av-eyebrow">Our stack</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["Built on the models", "and tools you trust"]} />
            <p className="av-p mt-6 !text-base">Model-agnostic by default: we pick per use case on quality, cost and latency.</p>
          </div>
          <ul className="av-audience mt-12 flex flex-wrap gap-x-8 gap-y-3 py-8 text-lg text-[var(--av-t1)]">
            {aiStack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
