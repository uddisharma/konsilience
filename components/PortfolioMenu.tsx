"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { projects, type Project } from "@/lib/catalog";
import type { NavItem } from "@/lib/content";
import { PhoneArt } from "./ui/Artwork";
import Icon from "./ui/Icon";
import ProjectIcon from "./ui/ProjectIcon";
import "./portfolio.css";

// More projects than this and the list runs in two columns, with names only.
const ONE_COLUMN_MAX = 6;

const projectOf = (href: string) => projects.find((p) => href === `/portfolio/${p.slug}`);

/** Portfolio in the header: the projects of a category on the left, and the one pointed at on stage. */
export default function PortfolioMenu({ item }: { readonly item: NavItem }) {
  const [tab, setTab] = useState(0);
  const group = item.groups[tab];
  const list = group.links.map((l) => projectOf(l.href)).filter((p): p is Project => !!p);
  // The project on stage, and the one leaving it.
  const [stage, setStage] = useState<{ now: Project; before?: Project }>({ now: list[0] });
  const on = stage.now;
  const wide = list.length <= ONE_COLUMN_MAX;

  const show = (p: Project) => setStage((s) => (s.now.slug === p.slug ? s : { now: p, before: s.now }));
  const openTab = (i: number) => {
    if (i === tab) return;
    setTab(i);
    const first = projectOf(item.groups[i].links[0].href);
    if (first) show(first);
  };

  // One highlight that glides to the active row.
  const listRef = useRef<HTMLUListElement>(null);
  const [glide, setGlide] = useState<CSSProperties>({ opacity: 0 });
  useLayoutEffect(() => {
    const place = () => {
      const row = listRef.current?.querySelector<HTMLElement>("[data-on]")?.parentElement;
      if (row) setGlide({ width: row.offsetWidth, height: row.offsetHeight, transform: `translate(${row.offsetLeft}px, ${row.offsetTop}px)` });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [on.slug, tab]);

  return (
    <div className="pm grid flex-1 grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] xl:gap-10">
      <div className="flex min-w-0 flex-col">
        <div role="tablist" aria-label="Project categories" className="flex gap-7 border-b border-white/10">
          {item.groups.map((g, i) => (
            <button
              key={g.title}
              type="button"
              role="tab"
              id={`pm-tab-${i}`}
              aria-selected={i === tab}
              aria-controls="pm-list"
              onClick={() => openTab(i)}
              className={`relative pb-4 text-[15px] font-semibold whitespace-nowrap transition-colors duration-300 ${i === tab ? "text-white" : "text-white/55 hover:text-white"}`}
            >
              {g.title}
              <span className="ml-2 text-white/45 tabular-nums">{g.links.length}</span>
              <span className={`pm-ease absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary transition-transform duration-500 ${i === tab ? "scale-x-100" : "scale-x-0"}`} />
            </button>
          ))}
        </div>

        <ul ref={listRef} id="pm-list" role="tabpanel" aria-labelledby={`pm-tab-${tab}`} className={`relative mt-4 ${wide ? "flex flex-col gap-1" : "grid grid-flow-col grid-cols-2 grid-rows-8 gap-x-2"}`}>
          <li aria-hidden role="presentation" className="pm-glide pointer-events-none absolute top-0 left-0 rounded-2xl bg-white/[.07]" style={glide} />
          {list.map((p, i) => {
            const active = p.slug === on.slug;
            return (
              <li key={p.slug} className="pm-row relative min-w-0" style={{ "--i": i } as CSSProperties}>
                <Link
                  href={`/portfolio/${p.slug}`}
                  data-on={active || undefined}
                  onPointerEnter={() => show(p)}
                  onFocus={() => show(p)}
                  className={`flex items-center transition-colors duration-300 ${wide ? "gap-6 px-5 py-6" : "gap-2.5 px-2.5 py-3 xl:gap-3 xl:px-3"} ${active ? "text-white" : "text-white/70"}`}
                >
                  <ProjectIcon slug={p.slug} className={wide ? "size-11 shrink-0" : "size-6 shrink-0"} />
                  <span className="min-w-0">
                    <span className={`block truncate font-semibold tracking-[-.015em] ${wide ? "text-2xl leading-tight" : "text-sm leading-6 xl:text-[15px]"}`}>{p.client}</span>
                    {wide && <span className="mt-1 block truncate text-sm text-white/55">{p.category}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <Link href={`/portfolio/${on.slug}`} tabIndex={-1} className="pm-stage group relative block h-[440px] overflow-hidden rounded-[20px]">
        {[stage.before, on].map((p) => p && <Scene key={p.slug} p={p} leaving={p !== on} />)}
        <span className="absolute bottom-7 left-7 z-20 hidden items-center xl:flex gap-2.5 text-[15px] font-semibold text-white">
          View case study
          <Icon name="arrow" className="pm-ease size-4 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={2} />
        </span>
      </Link>
    </div>
  );
}

function Scene({ p, leaving }: { readonly p: Project; readonly leaving: boolean }) {
  return (
    <div className={`pm-scene absolute inset-0 ${leaving ? "is-leaving" : ""}`} aria-hidden={leaving}>
      <div className="relative z-10 flex h-full flex-col p-7 xl:w-[41%] xl:pr-0">
        <p className="pm-line text-sm text-white/65" style={{ "--d": 0 } as CSSProperties}>{p.industry}</p>
        <p className="pm-line mt-2 text-[28px] leading-[1.12] font-semibold tracking-[-.03em] text-balance text-white" style={{ "--d": 1 } as CSSProperties}>{p.client}</p>
        <p className="pm-line mt-4 hidden text-sm xl:block leading-relaxed text-white/75" style={{ "--d": 2 } as CSSProperties}>{p.text}</p>
      </div>
      <div className="pm-phones absolute inset-x-5 top-[150px] xl:top-9 xl:-right-[6%] xl:left-auto xl:w-[61%]">
        <PhoneArt slug={p.slug} accent={p.accent} dark={p.dark} />
      </div>
    </div>
  );
}
