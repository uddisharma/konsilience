import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "../ui/Icon";

export type Crumb = { label: string; href?: string };

// Shared hero for every inner page: breadcrumb, masked title lines, intro, CTAs, optional visual and stat row.
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  text,
  actions,
  aside,
  stats,
  centered = false,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode[];
  text?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  stats?: [string, string][];
  centered?: boolean; // text level with the middle of the visual instead of its bottom edge
}) {
  return (
    <section className="relative overflow-hidden bg-black pt-40 lg:pt-48">
      <div className={`wrap relative grid ${centered ? "items-center" : "items-end"} gap-14 pb-16 lg:pb-24 ${aside ? "lg:grid-cols-[1.15fr_1fr]" : ""}`}>
        <div className="max-w-4xl">
          <nav aria-label="Breadcrumb" className="anim-hero mb-8 flex flex-wrap items-center gap-2 text-sm text-muted">
            <Link href="/" className="-my-1 py-1 hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <Icon name="chevron" className="size-3.5 -rotate-90" />
                {c.href ? (
                  <Link href={c.href} className="-my-1 py-1 hover:text-white">{c.label}</Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          {eyebrow && (
            <p className="anim-hero mb-6 font-mono text-sm text-white/60" style={{ animationDelay: "80ms" }}>
              {eyebrow}
            </p>
          )}
          <h1 className="h1">
            {title.map((l, i) => (
              <span key={i} className="lr-line">
                <span className="anim-line inline-block" style={{ animationDelay: `${150 + i * 130}ms` }}>
                  {l}
                </span>
                {i < title.length - 1 && " "}
              </span>
            ))}
          </h1>
          {text && (
            <p className="anim-hero-text fs-base mt-6 max-w-2xl leading-relaxed font-medium text-white/80" style={{ animationDelay: "120ms" }}>
              {text}
            </p>
          )}
          {actions && (
            <div className="anim-hero mt-10 flex flex-wrap gap-4" style={{ animationDelay: "600ms" }}>
              {actions}
            </div>
          )}
        </div>
        {aside && (
          <div className="anim-hero" style={{ animationDelay: "500ms" }}>
            {aside}
          </div>
        )}
      </div>

      {stats && (
        <div className="relative border-t border-line">
          <div className="wrap grid grid-cols-2 md:grid-cols-4">
            {stats.map(([v, l], i) => (
              <div key={l} className={`anim-hero py-8 ${i % 2 ? "pl-6 md:pl-8" : ""} ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""}`} style={{ animationDelay: `${700 + i * 80}ms` }}>
                <p className="font-condensed text-5xl leading-none font-medium">{v}</p>
                <p className="mt-2 text-sm font-medium text-muted">{l}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
