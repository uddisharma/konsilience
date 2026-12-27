import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import FaqList from "@/components/FaqList";
import FeatureGrid from "@/components/features/FeatureGrid";
import PricingSection from "@/components/page/PricingSection";
import { RelatedInsights } from "@/components/page/BlogPosts";
import { GUIDE_POSTS } from "@/lib/guides";
import JsonLd from "@/components/JsonLd";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal, { LineReveal } from "@/components/ui/Reveal";
import type { ProductPoster } from "@/lib/products";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/site.config";
// Same look as /ride-hailing and /delivery (scoped under .aiva).
import "@/app/trasys/trasys.css";
import "@/app/aiva/aiva.css";

const calendlyUrl = siteConfig.booking.calendlyIntroUrl;

type Item = { title: string; text: ReactNode };

export type LikeApp = {
  path: string;
  crumb: string;
  placement: string; // analytics prefix for the book-a-call buttons
  product: { name: string; href: string; poster: ProductPoster };
  hero: { lines: string[]; text: string; note: string };
  parts: { lines: string[]; text: string; rows: { name: string; does: string; without: string }[] };
  screens: { lines: string[]; text: string; items: { title: string; text: string; visual: ReactNode }[]; credit?: string };
  decisions: { lines: string[]; text: string; items: Item[] };
  compare: { lines: string[]; text: string; rows: { topic: string; ready: string; custom: string }[] };
  steps: { lines: string[]; items: Item[] };
  faqs: { q: string; a: string }[];
  other: { label: string; href: string };
  cta: { lines: string[]; text: string };
};

/** Guide page for people who search "app like Uber" or "app like Talabat". It explains the choice and leads to our product page. */
export default function LikeAppPage({ page: p }: { readonly page: LikeApp }) {
  return (
    <div className="kt aiva">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteUrl },
          { name: "Products", item: `${siteUrl}/products` },
          { name: p.crumb, item: `${siteUrl}${p.path}` },
        ])}
      />

      {/* ---------- Hero ---------- */}
      <section className="pt-36 sm:pt-40 lg:pt-44">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="anim-hero mb-12 flex items-center gap-2 text-sm text-[var(--av-t3)]">
            <Link href="/" className="transition-colors hover:text-[var(--av-t1)]">Home</Link>
            <Icon name="chevron" className="size-3 -rotate-90" />
            <Link href="/products" className="transition-colors hover:text-[var(--av-t1)]">Products</Link>
            <Icon name="chevron" className="size-3 -rotate-90" />
            <span className="text-[var(--av-t1)]">{p.crumb}</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16 xl:gap-24">
            <div>
              <LineReveal as="h1" className="av-h1 text-[var(--av-t1)]" lines={p.hero.lines} />
              <p className="av-lead anim-hero mt-8 max-w-xl" style={{ animationDelay: "250ms" }}>{p.hero.text}</p>
              <div className="anim-hero mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "380ms" }}>
                <BookCallButton placement={`${p.placement}_hero`} url={calendlyUrl}>Book a call</BookCallButton>
                <Button href={p.product.href} variant="outline" icon={false}>See {p.product.name}</Button>
              </div>
              <p className="av-p anim-hero mt-8 max-w-xl" style={{ animationDelay: "480ms" }}>{p.hero.note}</p>
            </div>
            <div className="av-player anim-hero mx-auto w-full max-w-[380px]" style={{ animationDelay: "300ms" }}>
              <Image
                src={p.product.poster.src}
                alt={p.product.poster.alt}
                width={p.product.poster.width}
                height={p.product.poster.height}
                sizes="(min-width: 1024px) 380px, 90vw"
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full rounded-xl"
              />
            </div>
          </div>
        </div>
        <div className="h-[clamp(56px,5.5vw,110px)]" />
      </section>

      {/* ---------- The apps it is made of ---------- */}
      <section className="sec av-sec">
        <div className="wrap">
          <SectionHead lines={p.parts.lines} text={p.parts.text} />
          <CompareTable
            head={["App", "What it does", "What happens without it"]}
            rows={p.parts.rows.map((r) => [r.name, r.does, r.without])}
          />
        </div>
      </section>

      {/* ---------- Real screens ---------- */}
      <section className="sec av-sec">
        <div className="wrap">
          <SectionHead lines={p.screens.lines} text={p.screens.text} />
          <FeatureGrid even items={p.screens.items} />
          {p.screens.credit && <p className="fc-credit">{p.screens.credit}</p>}
          <p className="av-p mt-8 !text-base">
            See everything it does on the <Link href={p.product.href} className="av-link">{p.product.name} page</Link>.
          </p>
        </div>
      </section>

      {/* ---------- Decisions to make first ---------- */}
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <LineReveal className="av-h2 text-[var(--av-t1)]" lines={p.decisions.lines} />
            <p className="av-p mt-6 max-w-sm !text-base">{p.decisions.text}</p>
          </div>
          <ul className="border-t border-[var(--av-line)]">
            {p.decisions.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 80} variant="fade" className="av-reason py-8">
                <h3 className="av-h3 text-[var(--av-t1)]">{item.title}</h3>
                <p className="av-p mt-3 max-w-xl">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Ready-made or custom ---------- */}
      <section className="sec av-sec">
        <div className="wrap">
          <SectionHead lines={p.compare.lines} text={p.compare.text} />
          <CompareTable head={["", "Ready-made app with your brand", "App built from zero"]} rows={p.compare.rows.map((r) => [r.topic, r.ready, r.custom])} />
        </div>
      </section>

      {/* ---------- Prices and today's offer, from /admin/pricing (hidden until published) ---------- */}
      <PricingSection placement={p.placement} />

      {/* ---------- Steps ---------- */}
      <section className="sec av-sec">
        <div className="wrap">
          <LineReveal className="av-h2 text-[var(--av-t1)]" lines={p.steps.lines} />
          <ol className="av-tl mt-12 grid sm:mt-16 lg:grid-cols-4">
            {p.steps.items.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} variant="fade">
                <span className="av-meta av-num">Step {i + 1}</span>
                <h3 className="av-h3 mt-4 text-[var(--av-t1)]">{step.title}</h3>
                <p className="av-p mt-3">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <RelatedInsights slugs={GUIDE_POSTS} className="av-sec" />

      {/* ---------- FAQ (no FAQPage markup) ---------- */}
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <LineReveal className="av-h2 text-[var(--av-t1)]" lines={["Common", "questions"]} />
            <p className="av-p mt-6 !text-base">
              Planning the other one too? Read about <Link href={p.other.href} className="av-link">{p.other.label}</Link>.
            </p>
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
                <Button variant="ghost" href={p.product.href}>See {p.product.name}</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function SectionHead({ lines, text }: { readonly lines: string[]; readonly text: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-8">
      <LineReveal className="av-h2 text-[var(--av-t1)]" lines={lines} />
      <p className="av-p max-w-md !text-base">{text}</p>
    </div>
  );
}

/** Three-column table. On phones each row becomes a block, with the column name above its text. */
function CompareTable({ head, rows }: { readonly head: [string, string, string]; readonly rows: string[][] }) {
  return (
    <table className="mt-12 block w-full border-t border-[var(--av-line)] text-left sm:mt-16 md:table md:table-fixed">
      <thead className="hidden md:table-header-group">
        <tr className="border-b border-[var(--av-line)]">
          {head.map((h, i) => (
            <th key={h} scope="col" className={`av-meta py-4 pr-8 font-normal ${i === 0 ? "w-1/5" : ""}`}>
              {h || <span className="sr-only">Topic</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block md:table-row-group">
        {rows.map(([name, a, b]) => (
          <tr key={name} className="block border-b border-[var(--av-line)] py-6 md:table-row md:py-0">
            <th scope="row" className="av-h3 block pr-8 align-top text-[var(--av-t1)] md:table-cell md:py-6">{name}</th>
            {[a, b].map((text, i) => (
              <td key={head[i + 1]} className="av-p mt-4 block pr-8 align-top md:mt-0 md:table-cell md:py-6">
                <span className="av-meta mb-1 block md:hidden">{head[i + 1]}</span>
                {text}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
