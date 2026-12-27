"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { serviceList, type Project } from "@/lib/catalog";
import { PhoneArt } from "../ui/Artwork";
import Icon from "../ui/Icon";
import ProjectIcon from "../ui/ProjectIcon";
import Reveal from "../ui/Reveal";
import "../portfolio.css";

const categoryOf = (p: Project) => serviceList.find((s) => s.name === p.service)?.category ?? p.category;

/** Rows of two and three in turn. In a row of two, one project gets the wide blue stage, on alternating sides. */
function spans(count: number): ("wide" | "small")[] {
  const out: ("wide" | "small")[] = [];
  for (let row = 0; out.length < count; row++) {
    const left = count - out.length;
    if (row % 2 || left === 3 || left === 1) out.push(...Array<"small">(Math.min(3, left)).fill("small"));
    else out.push(...(row % 4 ? (["small", "wide"] as const) : (["wide", "small"] as const)));
  }
  return out;
}

/** All case studies, with a filter by service category. */
export default function PortfolioGrid({ items }: { readonly items: Project[] }) {
  const filters = ["All projects", ...new Set(items.map(categoryOf))].map((name, i) => ({ name, list: i ? items.filter((p) => categoryOf(p) === name) : items }));
  const [active, setActive] = useState(0);
  const shown = filters[active].list;
  const size = spans(shown.length);

  // One underline that glides to the chosen filter.
  const bar = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<CSSProperties>({ opacity: 0 });
  useLayoutEffect(() => {
    const place = () => {
      const on = bar.current?.querySelector<HTMLElement>("[aria-pressed=true]");
      if (on) setLine({ width: on.offsetWidth, transform: `translateX(${on.offsetLeft}px)` });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <>
      <div ref={bar} role="group" aria-label="Filter projects" className="no-scrollbar relative flex gap-7 overflow-x-auto border-b border-white/10 sm:gap-10">
        {filters.map((f, i) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`shrink-0 pb-5 text-base font-semibold whitespace-nowrap transition-colors duration-300 sm:text-lg ${i === active ? "text-white" : "text-white/55 hover:text-white"}`}
          >
            {f.name}
            <span className="ml-2 text-white/45 tabular-nums">{f.list.length}</span>
          </button>
        ))}
        <span aria-hidden className="pm-glide absolute bottom-0 left-0 h-0.5 bg-primary" style={line} />
      </div>
      <ul key={active} className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {shown.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 3) * 70} className={size[i] === "wide" ? "md:col-span-2 lg:col-span-8" : "lg:col-span-4"}>
            <Tile p={p} wide={size[i] === "wide"} />
          </Reveal>
        ))}
      </ul>
    </>
  );
}

function Tile({ p, wide }: { readonly p: Project; readonly wide: boolean }) {
  return (
    <Link href={`/portfolio/${p.slug}`} className={`pf-tile group relative flex h-[560px] flex-col overflow-hidden rounded-3xl p-6 sm:p-7 ${wide ? "is-wide md:h-[520px] lg:h-[560px] lg:p-9" : "border border-white/10"}`}>
      <div className={`relative z-10 flex flex-col ${wide ? "md:h-full md:w-[44%]" : ""}`}>
        <div className="flex items-center gap-4">
          <ProjectIcon slug={p.slug} className={`shrink-0 ${wide ? "size-10 lg:size-12" : "size-9"}`} />
          <div className="min-w-0">
            <h2 className={`leading-tight font-semibold tracking-[-.02em] text-balance ${wide ? "text-2xl lg:text-[32px]" : "text-xl"}`}>{p.client}</h2>
            <p className="mt-1 text-sm text-white/60">{p.live ? "Our product" : `${p.style}-style`}, {p.industry}</p>
          </div>
        </div>
        <p className={`mt-5 text-[15px] leading-relaxed text-white/75 ${wide ? "lg:mt-7 lg:text-base" : ""}`}>{p.text}</p>
        <dl className={`mt-5 grid grid-cols-2 gap-5 ${wide ? "lg:mt-8" : ""}`}>
          {p.metrics.map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[13px] leading-snug text-white/60">{l}</dt>
              <dd className={`leading-tight font-semibold tracking-[-.02em] ${wide ? "text-xl lg:text-2xl" : "text-lg"}`}>{v}</dd>
            </div>
          ))}
        </dl>
        {wide && (
          <span className="mt-auto hidden items-center gap-2.5 text-[15px] font-semibold md:flex">
            View case study
            <Icon name="arrow" className="pm-ease size-4 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={2} />
          </span>
        )}
      </div>
      <div className={`pf-phones mt-7 ${wide ? "mx-auto w-full max-w-[420px] md:absolute md:top-9 md:-right-[3%] md:mt-0 md:w-[54%] md:max-w-none" : "mx-auto w-[92%] max-w-[420px]"}`}>
        <PhoneArt slug={p.slug} accent={p.accent} dark={p.dark} />
      </div>
    </Link>
  );
}
