import type { Metadata } from "next";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import CalendlyInline from "@/components/CalendlyInline";
import FaqList from "@/components/FaqList";
import TrasysScene from "@/components/features/TrasysScenes";
import FeatureGrid from "@/components/features/FeatureGrid";
import JsonLd from "@/components/JsonLd";
import AdVideo from "@/components/ui/AdVideo";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal, { LineReveal } from "@/components/ui/Reveal";
import { brand } from "@/lib/content";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from "@/lib/og";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema, buildFaqSchema, getTrasysSchema } from "@/lib/schema";
import { siteConfig } from "@/site.config";
import "./trasys.css";
import "../aiva/aiva.css";

const p = brand.product;

export const metadata: Metadata = {
  title: `${p.name} | AI Observability & LLM Tracing`,
  description: `${p.tagline} Monitor and debug LLM apps in real time.`,
  keywords: ["Trasys AI", "AI Observability", "LLM Tracing", "Token Spend Analytics", "Agent Loop Detection", "Prompt Engineering"],
  alternates: { canonical: `${siteUrl}/trasys` },
  openGraph: {
    title: `${p.name} | AI Observability & LLM Tracing Platform`,
    description: p.tagline,
    url: `${siteUrl}/trasys`,
    images: [{ url: `${siteUrl}/og-image.jpg`, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: `${p.name} | AI Observability & LLM Tracing Platform` }],
  },
  // Without this block the page inherits the homepage's Twitter/X card (title and description).
  twitter: {
    card: "summary_large_image",
    title: `${p.name} | AI Observability & LLM Tracing Platform`,
    description: p.tagline,
    images: [`${siteUrl}/og-image.jpg`],
  },
};

// Product copy based on the public Trasys AI site. Keep in sync with trasys.dev.
const features = [
  { icon: "eye", title: "LLM call tracing", text: "Every prompt, completion, tool call and retrieval step captured with inputs, outputs and latency." },
  { icon: "chart", title: "Token cost tracking", text: "Spend per model, feature, customer and environment, with budgets and alerts before bills surprise you." },
  { icon: "bolt", title: "Loop detection & spend limits", text: "Catch runaway agents and recursive calls automatically and cap spend before it snowballs." },
  { icon: "layers", title: "Distributed tracing", text: "Waterfalls across services, databases and model providers, so you see exactly where time goes." },
  { icon: "search", title: "Natural-language search", text: "Ask questions about anomalies in plain English, or go deep with the TQL query language." },
  { icon: "grid", title: "Log pattern clustering", text: "Millions of log lines grouped into a handful of patterns, so you get fewer alerts." },
];
// Which features get an animated card, by title, and the scene for each (components/features/TrasysScenes.tsx).
// Any feature not listed here is shown as a plain list below the cards.
const FEATURED: [string, string][] = [
  ["LLM call tracing", "trasys-llm-trace"],
  ["Token cost tracking", "trasys-token-cost"],
  ["Loop detection & spend limits", "trasys-loops"],
  ["Distributed tracing", "trasys-tracing"],
  ["Natural-language search", "trasys-search"],
  ["Log pattern clustering", "trasys-clustering"],
];
const FEATURE_SCENES = FEATURED.map(([, key]) => key);
const featured = FEATURED.map(([title]) => features.find((f) => f.title === title)!);
const more = features.filter((f) => !FEATURED.some(([title]) => title === f.title));

// What goes wrong without observability: [short tag, status colour, title, text].
const problems: { tag: string; tone: "err" | "warn"; title: string; text: string }[] = [
  { tag: "cost", tone: "err", title: "Invisible token spend", text: "Costs spread across models, features and environments, and nobody sees the bill until month end." },
  { tag: "loops", tone: "err", title: "Runaway agents", text: "Agent loops and retries silently burn budget and degrade user experience." },
  { tag: "latency", tone: "warn", title: "Latency regressions", text: "A slower model, prompt or retrieval step quietly ruins response times." },
  { tag: "noise", tone: "warn", title: "Noisy, scattered logs", text: "Signals are split across tools, so incidents take hours to diagnose." },
];

const steps: { tag: string; title: string; text: string }[] = [
  { tag: "install", title: "Install the SDK", text: "Add a few lines for JavaScript, TypeScript, Python, Go or Node." },
  { tag: "trace", title: "Trace everything", text: "LLM calls, tools, services and databases stream in automatically." },
  { tag: "detect", title: "Detect issues", text: "Costs, loops, latency and anomalies are flagged in real time." },
  { tag: "alert", title: "Alert & resolve", text: "Slack alerts and on-call escalation route incidents to the right person." },
];

// Two rows: what you instrument, then where it runs and alerts.
const integrations: [string, string[]][] = [
  ["Instrument", ["JavaScript", "TypeScript", "Python", "Go", "Node.js", "PostgreSQL", "MongoDB", "Redis", "Prisma"]],
  ["Runs on and alerts", ["AWS", "Google Cloud", "Azure", "Kubernetes", "Docker", "Slack", "REST API"]],
];

// Facts shown in the strip under the hero: [value, label].
const heroFacts: [string, string][] = [
  ["1 view", "Traces, logs & incidents"],
  ["Real-time", "Token cost visibility"],
  ["SDKs", "JS/TS · Python · Go · Node"],
  ["Free", "Tier to get started"],
];

const faqs = [
  { q: `What is ${p.name}?`, a: `${p.name} is an observability platform for AI applications, built by ${brand.name}. It traces LLM calls, tracks token spend, detects loops and routes incidents.` },
  { q: "Which languages and stacks are supported?", a: "SDKs for JavaScript, TypeScript, Python, Go and Node.js, with support for common databases, clouds and Kubernetes." },
  { q: "Is there a free plan?", a: `Yes. You can start on the free tier at ${siteConfig.trasys.signupUrl.replace("https://", "")}.` },
  { q: "Can Konsilience help us instrument our AI app?", a: "Yes. Our team can set up tracing, dashboards and alerting as part of our [AI reliability engineering service](/services/ai-reliability-and-observability)." },
];


export default function TrasysAiPage() {
  const faqSchema = buildFaqSchema(faqs);
  const schema: Record<string, unknown>[] = [
    buildBreadcrumbSchema([
      { name: "Home", item: siteUrl },
      { name: p.name, item: `${siteUrl}/trasys` },
    ]),
    getTrasysSchema(),
  ];
  if (faqSchema) schema.push(faqSchema);

  return (
    <div className="kt aiva">
      <JsonLd data={schema} />

      {/* ---------- Hero: headline and the product video ---------- */}
      <section className="relative overflow-hidden pt-36 sm:pt-40 lg:pt-44">
        <div className="wrap relative z-10">
          <nav aria-label="Breadcrumb" className="anim-hero mb-12 flex items-center gap-2 text-sm text-[var(--av-t3)]">
            <Link href="/" className="transition-colors hover:text-[var(--av-t1)]">Home</Link>
            <Icon name="chevron" className="size-3 -rotate-90" />
            <span className="text-[var(--av-t1)]">{p.name}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16 xl:gap-24">
            <div>
              <p className="av-eyebrow anim-hero">Our product, {p.short}</p>
              <LineReveal
                as="h1"
                className="av-h1 mt-6 text-[var(--av-t1)]"
                lines={["See every signal", "your AI stack", "produces"]}
              />
              <p className="av-lead anim-hero mt-8 max-w-xl" style={{ animationDelay: "250ms" }}>
                {p.name} traces every LLM call, tracks token spend, catches runaway agents and routes incidents to the right person before your users notice.
              </p>
              <div className="anim-hero mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "380ms" }}>
                <Button href={siteConfig.trasys.signupUrl}>Try {p.name} free</Button>
                <BookCallButton variant="outline" placement="trasys_hero" url={siteConfig.booking.calendlyTrasysUrl}>
                  Book a 30-min demo
                </BookCallButton>
              </div>
              <p className="av-meta anim-hero mt-8" style={{ animationDelay: "480ms" }}>
                SDKs for JavaScript, TypeScript, Python, Go and Node.js
              </p>
            </div>

            <figure className="anim-hero mx-auto w-full max-w-[420px]" style={{ animationDelay: "300ms" }}>
              <div className="av-player">
                <AdVideo
                  src="/trasys-observability-ad-4x5-v1.mp4"
                  poster="/trasys-observability-ad-poster.jpg"
                  label={`${p.name}: trace LLM calls, track token spend and catch runaway agents`}
                />
              </div>
              <figcaption className="av-meta mt-4 flex items-center gap-2">
                <span className="av-dot bg-[var(--kt-ok)]" />
                In the film: ask in plain English, get alerted
              </figcaption>
            </figure>
          </div>

          <dl className="av-facts mt-20 grid grid-cols-2 border-t border-[var(--av-line)] sm:mt-24 lg:grid-cols-4">
            {heroFacts.map(([value, label], i) => (
              <Reveal key={label} delay={i * 80} variant="fade" className={`py-6 sm:py-8 ${i % 2 ? "pl-6" : ""} ${i ? "lg:border-l lg:pl-8" : ""} ${i > 1 ? "border-t border-[var(--av-line)] lg:border-t-0" : ""}`}>
                <dt className="av-num text-2xl font-medium text-[var(--av-t1)]">{value}</dt>
                <dd className="av-p mt-2">{label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="h-[clamp(56px,5.5vw,110px)]" />
      </section>

      {/* ---------- Why we built it: the four problems ---------- */}
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="av-eyebrow">Why we built it</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["AI breaks in ways", "old monitoring", "never saw coming"]} />
            <p className="av-p mt-6 max-w-sm !text-base">Running AI in production creates problems traditional monitoring was never designed for.</p>
          </div>
          <ol className="border-t border-[var(--av-line)]">
            {problems.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 80} variant="fade" className="av-reason flex gap-6 py-8 sm:gap-8">
                <span className="av-meta av-num pt-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="av-h3 text-[var(--av-t1)]">{item.title}</h3>
                    <span className="av-meta">{item.tag}</span>
                  </div>
                  <p className="av-p mt-3 max-w-xl">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Features: six animated cards ---------- */}
      <section id="features" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="av-eyebrow">What you get</p>
              <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["Everything you need", "to run AI in production"]} />
            </div>
            <p className="av-p max-w-sm !text-base">Tracing, cost, loops and logs in one place, so an incident is one search instead of five tools.</p>
          </div>

          <FeatureGrid items={featured.map((f, i) => ({ title: f.title, text: f.text, visual: <TrasysScene id={FEATURE_SCENES[i]} /> }))} />

          {more.length > 0 && (
          <ul className="mt-12 grid border-t border-[var(--av-line)] md:grid-cols-2 md:gap-x-16">
            {more.map((f) => (
              <Reveal as="li" key={f.title} variant="fade" className="av-feat flex gap-4 py-6">
                <Icon name={f.icon} className="mt-0.5 size-5 shrink-0 text-[var(--av-t3)]" strokeWidth={1.5} />
                <div>
                  <h3 className="av-h3 text-[var(--av-t1)]">{f.title}</h3>
                  <p className="av-p mt-2">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          )}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="sec av-sec">
        <div className="wrap">
          <p className="av-eyebrow">How it works</p>
          <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["From install", "to first alert"]} />
          <ol className="av-tl mt-12 grid sm:mt-16 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} variant="fade">
                <span className="av-meta av-num">{String(i + 1).padStart(2, "0")} {step.tag}</span>
                <h3 className="av-h3 mt-4 text-[var(--av-t1)]">{step.title}</h3>
                <p className="av-p mt-3">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Integrations ---------- */}
      <section id="integrations" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="av-eyebrow">Integrations</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["Works with your stack"]} />
            <p className="av-p mt-6 !text-base">SDKs, databases, clouds and alerting tools supported out of the box.</p>
          </div>
          <dl className="av-audience mt-12">
            {integrations.map(([label, items]) => (
              <div key={label} className="grid gap-3 py-6 sm:grid-cols-[176px_1fr] sm:gap-8">
                <dt className="av-meta pt-1">{label}</dt>
                <dd className="flex flex-wrap gap-x-8 gap-y-2 text-lg text-[var(--av-t1)]">
                  {items.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Demo booking ---------- */}
      <section id="demo" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="av-panel grid gap-10 p-6 sm:p-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16 lg:p-12">
            <div>
              <p className="av-eyebrow">Live demo</p>
              <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["See it on", "your stack"]} />
              <p className="av-p mt-6 max-w-sm !text-base">Book a 30-minute {p.name} demo with the team that builds it.</p>
              <ul className="mt-8 flex flex-col gap-3 text-base text-[var(--av-t1)]">
                {["A walkthrough on a real trace", "Your questions, answered by engineers", "Help getting the SDK into your app"].map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <Icon name="check" className="size-4 shrink-0 text-[var(--kt-sky)]" strokeWidth={1.5} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <CalendlyInline url={siteConfig.booking.calendlyTrasysUrl} />
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="av-eyebrow">FAQ</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={[`${p.name},`, "explained"]} />
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="px-[clamp(16px,3.4vw,48px)] pb-[clamp(56px,5.5vw,110px)]">
        <Reveal variant="fade">
          <div className="av-cta px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-20">
            <div className="max-w-3xl">
              <LineReveal className="av-h2" lines={["Start monitoring your AI", `with ${p.name}`]} />
              <p className="mt-6 max-w-xl text-lg text-white/85">Free tier available. Set up in minutes.</p>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Button variant="white" href={siteConfig.trasys.signupUrl}>Try {p.name} free</Button>
                <Link href={siteConfig.trasys.docsUrl} target="_blank" rel="noopener noreferrer" className="text-base text-white underline decoration-1 underline-offset-4">
                  Read the docs
                </Link>
                <Link href="/products" className="text-base text-white underline decoration-1 underline-offset-4">
                  See all our products
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
