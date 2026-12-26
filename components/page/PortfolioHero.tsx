import type { CSSProperties } from "react";
import Link from "next/link";
import { projects } from "@/lib/catalog";
import { Phone, flushScreens, makeTheme, phoneScreens } from "../ui/PhoneMockups";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import "../portfolio.css";

// The five apps on stage, left to right. The middle one stands highest; the outer two are hidden on small screens.
const LINE_UP = ["salon-and-spa-booking", "trasys-ai", "aiva", "field-service-platform", "construction-field-reporting"];
const DROP = ["mt-[15%]", "mt-[7%]", "mt-0", "mt-[7%]", "mt-[15%]"];

/** Opening of /portfolio: centred headline over a stage of real product screens. */
export default function PortfolioHero({ stats }: { readonly stats: [string, string][] }) {
  return (
    <section className="relative overflow-hidden bg-black pt-36 lg:pt-44">
      <div className="wrap relative flex flex-col items-center text-center">
        <nav aria-label="Breadcrumb" className="anim-hero flex items-center gap-2 text-sm text-muted">
          <Link href="/" className="hover:text-white">Home</Link>
          <Icon name="chevron" className="size-3.5 -rotate-90" />
          <span className="text-white">Portfolio</span>
        </nav>
        <h1 className="h1 mt-6 max-w-5xl lg:!text-[clamp(3.6rem,5.6vw,5.75rem)] lg:!leading-[1.04] lg:!tracking-[-.04em]">
          {["A portfolio of", <>products we&rsquo;ve shipped</>].map((l, i) => (
            <span key={i} className="lr-line">
              <span className="anim-line inline-block" style={{ animationDelay: `${100 + i * 110}ms` }}>{l}</span>
            </span>
          ))}
        </h1>
        <p className="anim-hero-text fs-base mt-6 max-w-2xl leading-relaxed font-medium text-white/75" style={{ animationDelay: "120ms" }}>
          Every entry here is a product we designed and built end to end: SaaS platforms, web and mobile apps, and production AI systems. Each case study is modelled on a proven product category, so you can see the kind of build we&apos;d run for you.
        </p>
        <div className="anim-hero mt-8" style={{ animationDelay: "350ms" }}><Button>Start Your Project</Button></div>
      </div>

      <div className="wrap mt-12 lg:mt-16">
        <div className="pm-stage anim-hero relative h-[340px] overflow-hidden rounded-3xl sm:h-[420px] lg:h-[500px]" style={{ animationDelay: "250ms" }} aria-hidden>
          <div className="mx-auto flex max-w-[1240px] items-start justify-center gap-[3%] px-[5%] pt-10 lg:pt-14">
            {LINE_UP.map((slug, i) => {
              const p = projects.find((x) => x.slug === slug);
              if (!p) return null;
              const t = makeTheme(p.accent, p.dark);
              return (
                <div key={slug} className={`pf-rise w-[34%] shrink-0 md:w-[17.600%] md:shrink ${DROP[i]} ${i === 0 || i === 4 ? "hidden md:block" : ""}`} style={{ "--i": Math.abs(i - 2) } as CSSProperties}>
                  <Phone t={t} flush={flushScreens.has(`${slug}:front`)}>{phoneScreens[slug].front(t)}</Phone>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <dl className="wrap mt-4 grid grid-cols-2 md:grid-cols-4">
        {stats.map(([v, l]) => (
          <div key={l} className="flex flex-col-reverse py-7 text-center">
            <dt className="mt-2 text-sm font-medium text-white/60">{l}</dt>
            <dd className="font-condensed text-5xl leading-none font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
