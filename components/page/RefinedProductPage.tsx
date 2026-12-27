import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import CalendlyInline from "@/components/CalendlyInline";
import FaqList from "@/components/FaqList";
import FeatureGrid from "@/components/features/FeatureGrid";
import JsonLd from "@/components/JsonLd";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal, { LineReveal } from "@/components/ui/Reveal";
import { brand } from "@/lib/content";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/site.config";
import type { AppProduct } from "./AppProductPage";
// Same product-page base as /trasys, with the quieter /aiva look layered on top (scoped under .aiva).
import "@/app/trasys/trasys.css";
import "@/app/aiva/aiva.css";

const calendlyUrl = siteConfig.booking.calendlyIntroUrl;
const DEFAULT_AUDIENCE_LABELS = ["Built for", "Includes"];

/** The /aiva look for an app product page. Takes the same data as AppProductPage, so a page switches by changing its import. */
export default function RefinedProductPage({ product: p }: { readonly product: AppProduct }) {
  const labels = p.audience.labels ?? DEFAULT_AUDIENCE_LABELS;
  return (
    <div className="kt aiva">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteUrl },
          { name: "Products", item: `${siteUrl}/products` },
          { name: p.name, item: `${siteUrl}${p.path}` },
        ])}
      />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pt-36 sm:pt-40 lg:pt-44">
        <div className="wrap relative z-10">
          <nav aria-label="Breadcrumb" className="anim-hero mb-12 flex items-center gap-2 text-sm text-[var(--av-t3)]">
            <Link href="/" className="transition-colors hover:text-[var(--av-t1)]">Home</Link>
            <Icon name="chevron" className="size-3 -rotate-90" />
            <Link href="/products" className="transition-colors hover:text-[var(--av-t1)]">Products</Link>
            <Icon name="chevron" className="size-3 -rotate-90" />
            <span className="text-[var(--av-t1)]">{p.name}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16 xl:gap-24">
            <div>
              <p className="av-eyebrow anim-hero">{p.name} by {brand.name}, {p.kind.toLowerCase()}</p>
              <LineReveal as="h1" className="av-h1 mt-6 text-[var(--av-t1)]" lines={[...p.hero.lines]} />
              <p className="av-lead anim-hero mt-8 max-w-xl" style={{ animationDelay: "250ms" }}>{p.hero.text}</p>
              <div className="anim-hero mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "380ms" }}>
                <BookCallButton placement={`${p.placement}_hero`} url={calendlyUrl}>Book a call</BookCallButton>
                <Button href="#features" variant="outline" icon={false}>See features</Button>
              </div>
              <p className="av-meta anim-hero mt-8" style={{ animationDelay: "480ms" }}>{p.hero.note}</p>
              {p.hero.guide && (
                <p className="anim-hero mt-4 text-sm" style={{ animationDelay: "520ms" }}>
                  <Link href={p.hero.guide.href} className="text-[var(--av-t1)] underline underline-offset-4 transition-colors hover:text-primary">{p.hero.guide.label}</Link>
                </p>
              )}
            </div>

            <figure className="anim-hero mx-auto w-full max-w-[420px]" style={{ animationDelay: "300ms" }}>
              <div className="av-player">{p.hero.demo}</div>
              <figcaption className="av-meta mt-4 flex items-center gap-2">
                <span className="av-dot bg-[var(--kt-ok)]" />
                In the film: {p.hero.pins[0].toLowerCase()}, {p.hero.pins[1].toLowerCase()}
              </figcaption>
            </figure>
          </div>

          <dl className="av-facts mt-20 grid grid-cols-2 border-t border-[var(--av-line)] sm:mt-24 lg:grid-cols-4">
            {p.hero.facts.map(([value, label], i) => (
              <Reveal key={label} delay={i * 80} variant="fade" className={`py-6 sm:py-8 ${i % 2 ? "pl-6" : ""} ${i ? "lg:border-l lg:pl-8" : ""} ${i > 1 ? "border-t border-[var(--av-line)] lg:border-t-0" : ""}`}>
                <dt className="av-num text-2xl font-medium text-[var(--av-t1)]">{value}</dt>
                <dd className="av-p mt-2">{label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="h-[clamp(56px,5.5vw,110px)]" />
      </section>

      {/* ---------- Why we built it ---------- */}
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="av-eyebrow">Why we built it</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={p.why.lines} />
            <p className="av-p mt-6 max-w-sm !text-base">{p.why.text}</p>
          </div>
          <ol className="border-t border-[var(--av-line)]">
            {p.why.items.map((item, i) => (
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

      {/* ---------- Features ---------- */}
      <section id="features" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="av-eyebrow">What it does</p>
              <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={[p.features.lines[0], `${p.features.lines[1]} ${p.features.accent}`]} />
            </div>
            <p className="av-p max-w-sm !text-base">{p.features.text}</p>
          </div>

          <FeatureGrid
            even
            items={p.features.items.slice(0, p.features.images.length).map((f, i) => ({ title: f.title, text: f.text, visual: p.features.visuals?.[p.features.images[i]] }))}
          />
          {p.features.credit && <p className="fc-credit">{p.features.credit}</p>}

          {p.features.items.length > p.features.images.length && (
            <ul className="mt-12 grid border-t border-[var(--av-line)] md:grid-cols-2 md:gap-x-16">
              {p.features.items.slice(p.features.images.length).map((f) => (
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

      {/* ---------- How it works: a timeline ---------- */}
      <section className="sec av-sec">
        <div className="wrap">
          <p className="av-eyebrow">{p.steps.eyebrow}</p>
          <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={p.steps.lines} />
          <ol className="av-tl mt-12 grid sm:mt-16 lg:grid-cols-4">
            {p.steps.items.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} variant="fade">
                <span className="av-meta av-num">{String(i + 1).padStart(2, "0")}{step.tag ? ` ${step.tag}` : ""}</span>
                <h3 className="av-h3 mt-4 text-[var(--av-t1)]">{step.title}</h3>
                <p className="av-p mt-3">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Who it is for, and what is inside ---------- */}
      <section id="businesses" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="av-eyebrow">Who it&rsquo;s for</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={p.audience.lines} />
            <p className="av-p mt-6 !text-base">{p.audience.text}</p>
          </div>
          <dl className="av-audience mt-12">
            {p.audience.rows.map((row, r) => (
              <div key={row[0]} className="grid gap-3 py-6 sm:grid-cols-[176px_1fr] sm:gap-8">
                <dt className="av-meta pt-1">{labels[r] ?? ""}</dt>
                <dd className="flex flex-wrap gap-x-8 gap-y-2 text-lg text-[var(--av-t1)]">
                  {row.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Walkthrough & booking ---------- */}
      <section id="demo" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="av-panel grid gap-10 p-6 sm:p-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16 lg:p-12">
            <div>
              <p className="av-eyebrow">See it for yourself</p>
              <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={p.demo.lines} />
              <p className="av-p mt-6 max-w-sm !text-base">
                {p.demo.text} Prefer to write first? <Link href="/contact" className="av-link">Talk to our team</Link>.
              </p>
              <ul className="mt-8 flex flex-col gap-3 text-[15px] text-[var(--av-t1)]">
                {p.demo.points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <Icon name="check" className="size-4 shrink-0 text-[var(--kt-sky)]" strokeWidth={1.5} />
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
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="av-eyebrow">FAQ</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={[`${p.name},`, "explained"]} />
          </div>
          <FaqList items={p.faqs} />
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="px-[clamp(16px,3.4vw,48px)] pb-[clamp(56px,5.5vw,110px)]">
        <Reveal variant="fade">
          <div className="av-cta px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-20">
            <div className="max-w-3xl">
              <LineReveal className="av-h2" lines={p.cta.lines} />
              <p className="mt-6 max-w-xl text-lg text-white/85">{p.cta.text}</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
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
