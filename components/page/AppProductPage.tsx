import type { ReactNode } from "react";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import CalendlyInline from "@/components/CalendlyInline";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal, { LineReveal } from "@/components/ui/Reveal";
import SiteImg from "@/components/ui/SiteImg";
import { brand } from "@/lib/content";
import { image } from "@/lib/images";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/site.config";
// Same product-page styling as /trasys and /aiva (scoped under .kt).
import "@/app/trasys/trasys.css";

type Item = { title: string; text: string };

export type AppProduct = {
  name: string;
  kind: string;
  path: string;
  placement: string; // analytics prefix for the book-a-call buttons
  hero: {
    lines: [string, string, string]; // the third line is highlighted
    text: string;
    note: string;
    guide?: { label: string; href: string }; // a visible link near the top, to the matching "app like X" guide
    demo: ReactNode; // demo of the app: a video, or a playable one drawn for this product
    pins: [string, string];
    facts: [string, string][]; // [value, label]
  };
  why: { lines: string[]; text: string; items: (Item & { tag: string })[] };
  features: { lines: [string, string]; accent: string; text: ReactNode; images: string[]; visuals?: Record<string, ReactNode>; credit?: string; items: (Item & { icon: string })[] }; // images: registry ids for the first cards; visuals: a live component shown in place of a registry image, by id
  steps: { eyebrow: string; lines: string[]; items: (Item & { tag?: string })[] };
  audience: { lines: string[]; text: string; rows: string[][]; labels?: string[] };
  demo: { lines: string[]; text: string; points: string[] };
  faqs: { q: string; a: string }[];
  cta: { lines: string[]; text: string };
};

const LINK = "text-[var(--kt-sky)] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white";
const calendlyUrl = siteConfig.booking.calendlyIntroUrl;

/** Product page for an app platform (/ride-hailing, /delivery), section for section like /trasys and /aiva. */
export default function AppProductPage({ product: p }: { readonly product: AppProduct }) {
  return (
    <div className="kt">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteUrl },
          { name: "Products", item: `${siteUrl}/products` },
          { name: p.name, item: `${siteUrl}${p.path}` },
        ])}
      />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pt-36 sm:pt-40 lg:pt-44">
        <div className="kt-grid pointer-events-none absolute inset-0" />
        <div className="kt-glow pointer-events-none -top-40 right-[2%] size-[600px] bg-primary/40" />
        <div className="kt-glow pointer-events-none bottom-[-25%] left-[-12%] size-[480px] bg-primary/15" style={{ animationDelay: "-5s" }} />

        <div className="wrap relative z-10">
          <nav aria-label="Breadcrumb" className="anim-hero mb-8 flex items-center gap-2 text-xs text-white/50 sm:text-sm">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <Icon name="chevron" className="size-3 -rotate-90 text-white/30" />
            <Link href="/products" className="transition-colors hover:text-white">Products</Link>
            <Icon name="chevron" className="size-3 -rotate-90 text-white/30" />
            <span className="font-medium text-white">{p.name}</span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_.8fr] lg:gap-10 xl:gap-20">
            <div>
              <p className="kt-eyebrow anim-hero">{p.name} by {brand.name} · {p.kind}</p>
              <LineReveal
                as="h1"
                className="kt-title kt-hero-title mt-6 text-white"
                lines={[p.hero.lines[0], p.hero.lines[1], <span key="l3" className="kt-grad">{p.hero.lines[2]}</span>]}
              />
              <p className="anim-hero mt-7 max-w-xl text-base leading-relaxed font-medium text-white/70 sm:text-lg" style={{ animationDelay: "250ms" }}>
                {p.hero.text}
              </p>
              <div className="anim-hero mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "380ms" }}>
                <BookCallButton placement={`${p.placement}_hero`} url={calendlyUrl}>Book a call</BookCallButton>
                <Button href="#features" variant="outline" icon={false}>See features</Button>
              </div>
              <p className="kt-mono anim-hero mt-8 text-xs text-white/45" style={{ animationDelay: "480ms" }}>{p.hero.note}</p>
            </div>

            <div className="anim-hero relative mx-auto w-full max-w-[420px]" style={{ animationDelay: "300ms" }}>
              <div className="kt-player">
                {p.hero.demo}
              </div>
              <span aria-hidden className="kt-pin kt-mono -left-4 -top-9 -z-10 hidden text-white/85 sm:flex lg:-left-10">
                <span className="kt-dot bg-[var(--kt-ok)]" /> {p.hero.pins[0]}
              </span>
              <span aria-hidden className="kt-pin kt-mono -right-4 -bottom-9 -z-10 hidden text-white/85 sm:flex lg:-right-10" style={{ animationDelay: "-4s" }}>
                <span className="kt-dot bg-[var(--kt-warn)]" /> {p.hero.pins[1]}
              </span>
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-[24px] border border-[var(--kt-line)] bg-white/[.03] sm:mt-20 lg:grid-cols-4">
            {p.hero.facts.map(([value, label], i) => (
              <Reveal key={label} delay={i * 80} variant="fade" className={`border-[var(--kt-line)] p-6 sm:p-8 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i ? "lg:border-l" : ""}`}>
                <dt className="kt-title text-2xl text-white sm:text-3xl">{value}</dt>
                <dd className="mt-2 text-sm font-medium text-white/55">{label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="h-[clamp(56px,5.5vw,110px)]" />
      </section>

      {/* ---------- Why we built it ---------- */}
      <section className="sec border-t border-[var(--kt-line)]">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="kt-eyebrow">Why we built it</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={p.why.lines} />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-white/65">{p.why.text}</p>
          </div>
          <ol className="border-t border-[var(--kt-line)]">
            {p.why.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 80} variant="fade" className="kt-problem flex gap-5 border-b border-[var(--kt-line)] py-7 sm:gap-8">
                <span className="kt-mono pt-1.5 text-xs font-semibold text-white/35">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="kt-h3 text-white">{item.title}</h3>
                    <span className="kt-mono flex items-center gap-2 rounded-full border border-white/12 px-3 py-1 text-[11px] text-white/60">
                      <span className="kt-dot bg-[var(--kt-warn)]" />
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section id="features" className="sec scroll-mt-24 border-t border-[var(--kt-line)]">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="kt-eyebrow">What it does</p>
              <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={[p.features.lines[0], <span key="l2">{p.features.lines[1]} <span className="kt-grad">{p.features.accent}</span></span>]} />
            </div>
            <p className="max-w-sm text-base leading-relaxed text-white/65">{p.features.text}</p>
          </div>
          <div className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-12">
            {p.features.items.map((f, i) => {
              const picture = p.features.images[i];
              // Every feature has a picture: it fills the top of the card and needs no icon or number.
              if (picture && p.features.images.length === p.features.items.length) {
                return (
                  <Reveal key={f.title} delay={(i % 2) * 80} variant="fade" className="lg:col-span-6">
                    <article className="kt-card flex h-full flex-col">
                      <SiteImg img={image(picture)} sizes="(min-width: 768px) 48vw, 100vw" className="h-auto w-full" />
                      <div className="p-7 sm:p-8">
                        <h3 className="kt-h3 text-white">{f.title}</h3>
                        <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-white/65 sm:text-base">{f.text}</p>
                      </div>
                    </article>
                  </Reveal>
                );
              }
              return (
                <Reveal key={f.title} delay={(i % 4) * 80} variant="zoom" className={picture ? "lg:col-span-6" : "lg:col-span-3"}>
                  <article className="kt-card flex h-full flex-col gap-8 p-7">
                    <div className="flex items-start justify-between">
                      <span className="kt-card-icon grid size-12 place-items-center rounded-xl bg-white/[.07] text-[var(--kt-sky)]">
                        <Icon name={f.icon} className="size-5" />
                      </span>
                      <span className="kt-mono text-xs font-semibold text-white/30">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    {picture && <SiteImg img={image(picture)} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full rounded-2xl border border-white/10" />}
                    <div className="mt-auto">
                      <h3 className="kt-h3 text-white">{f.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-white/60">{f.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="sec border-t border-[var(--kt-line)]">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kt-eyebrow">{p.steps.eyebrow}</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={p.steps.lines} />
          </div>
          <ol className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {p.steps.items.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90}>
                <div className="kt-step flex h-full flex-col gap-10 p-7">
                  <div className="flex items-start justify-between">
                    <span className="kt-step-num">{i + 1}</span>
                    {i < p.steps.items.length - 1 && <Icon name="arrow" className="mt-2 hidden size-5 text-white/30 lg:block" strokeWidth={2} />}
                  </div>
                  <div>
                    <h3 className="kt-h3 text-white">{step.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/60">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Who it is for, and what is inside ---------- */}
      <section id="businesses" className="sec scroll-mt-24 border-t border-[var(--kt-line)]">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kt-eyebrow">Who it&rsquo;s for</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={p.audience.lines} />
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/65">{p.audience.text}</p>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4">
          {p.audience.rows.map((row, r) => (
            <div key={row[0]} className="kt-marquee" data-reverse={r % 2 ? true : undefined} style={{ ["--kt-speed" as string]: r % 2 ? "38s" : "46s" }}>
              {[false, true].map((copy) => (
                <div key={String(copy)} aria-hidden={copy || undefined}>
                  {/* each row is repeated so short lists still fill wide screens */}
                  {[...row, ...row].map((name, k) => (
                    <span key={k} className="kt-mono mr-3 flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[.03] px-5 py-2.5 text-sm whitespace-nowrap text-white/75">
                      <span className="kt-dot bg-[var(--kt-ok)]" />
                      {name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Walkthrough & booking ---------- */}
      <section id="demo" className="sec scroll-mt-24 border-t border-[var(--kt-line)]">
        <div className="wrap">
          <div className="kt-panel grid gap-10 p-6 sm:p-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-14 lg:p-14">
            <div>
              <p className="kt-eyebrow">See it for yourself</p>
              <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={p.demo.lines} />
              <p className="mt-6 max-w-sm text-base leading-relaxed text-white/65">
                {p.demo.text} Prefer to write first?{" "}
                <Link href="/contact" className={LINK}>Talk to our team</Link>.
              </p>
              <ul className="mt-8 flex flex-col gap-3.5 text-[15px] font-medium text-white/80">
                {p.demo.points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--kt-blue)] text-white">
                      <Icon name="check" className="size-3" strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <CalendlyInline url={calendlyUrl} />
          </div>
        </div>
      </section>

      {/* ---------- FAQ (no FAQPage markup) ---------- */}
      <section className="sec border-t border-[var(--kt-line)]">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="kt-eyebrow">FAQ</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={[`${p.name},`, "explained"]} />
          </div>
          <FaqList items={p.faqs} />
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="px-[clamp(16px,3.4vw,48px)] pb-[clamp(56px,5.5vw,110px)]">
        <Reveal variant="zoom">
          <div className="kt-cta px-7 py-14 text-white sm:px-14 sm:py-20 lg:px-20">
            <div className="kt-cta-grid pointer-events-none absolute inset-0" />
            <div className="relative max-w-3xl">
              <LineReveal className="kt-title kt-h2" lines={p.cta.lines} />
              <p className="mt-6 max-w-xl text-base leading-relaxed font-medium text-white/80 sm:text-lg">{p.cta.text}</p>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <BookCallButton variant="white" placement={`${p.placement}_cta`} url={calendlyUrl}>Book a call</BookCallButton>
                <Button variant="ghost" href="/products">See all products</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
