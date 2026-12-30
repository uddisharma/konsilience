import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { PhoneArt } from "@/components/ui/Artwork";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SiteImg from "@/components/ui/SiteImg";
import type { CaseSummary, Picture } from "@/lib/caseStudies";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { CtaBand, SectionHead, Split } from "./Blocks";
import PageHero from "./PageHero";

// The one format every /portfolio/<slug> page uses. Order: hero, at a glance, challenge, solution, parts, app screens,
// architecture, tech stack, hard parts, results, plan, next, more, call to action. A page leaves out what it has no
// content for, but never changes the order or the look of a section.

/** Every picture sits in a frame of one shape (4:3, or 16:9 for wide app screens) and is always shown whole: the frame's
    colour matches the picture's own edge, so a wider or narrower picture is never cropped to fit. */
export function Frame({ pic, wide = false, priority = false, dim = false, sizes = "(min-width: 1024px) 45vw, 100vw" }: { readonly pic: Picture; readonly wide?: boolean; readonly priority?: boolean; readonly dim?: boolean; readonly sizes?: string }) {
  return (
    <div className={`grid place-items-center overflow-hidden bg-[#f5f3ef] ${wide ? "aspect-video" : "aspect-[4/3]"} ${dim ? "opacity-85 transition-opacity group-hover:opacity-100" : ""}`}>
      {"phones" in pic ? (
        <div role="img" aria-label={pic.alt} className={wide ? "w-[45%]" : "w-[60%]"}>
          <PhoneArt slug={pic.phones} dark={pic.dark} />
        </div>
      ) : (
        <SiteImg img={pic} priority={priority} sizes={sizes} className="size-full object-contain" />
      )}
    </div>
  );
}

export function Picture4x3({ pic, priority = false, caption }: { readonly pic: Picture; readonly priority?: boolean; readonly caption?: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-3xl border border-line"><Frame pic={pic} priority={priority} /></div>
      {caption && <figcaption className="mt-3 text-xs text-white/60">{caption}</figcaption>}
    </figure>
  );
}

export function Section({ children }: { readonly children: ReactNode }) {
  return (
    <section className="sec bg-black">
      <div className="wrap">{children}</div>
    </section>
  );
}

export const Note = ({ children }: { readonly children: ReactNode }) => <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-white/75">{children}</p>;

/** A table on a wide screen; on a phone each row becomes a small block, so no column runs off the side. */
export function Table({ head, rows }: { readonly head: readonly string[]; readonly rows: readonly (readonly string[])[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-card">
      <table role="table" className="block w-full border-collapse md:table">
        <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
          <tr role="row" className="border-b border-line">
            {head.map((h) => <th key={h} role="columnheader" scope="col" className="px-5 py-3 text-left text-sm font-medium text-white/60">{h}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block md:table-row-group">
          {rows.map((r) => (
            <tr key={r[0]} role="row" className="block border-b border-line px-5 py-4 last:border-0 md:table-row md:p-0">
              {r.map((c, i) => (
                <td key={head[i]} role="cell" className={`block text-[15px] leading-relaxed md:table-cell md:px-5 md:py-4 md:align-top ${i ? "mt-2 text-white/75 md:mt-0" : `font-medium text-white ${r.length > 2 ? "md:w-[28%]" : "md:w-[38%]"}`}`}>
                  {i > 0 && r.length > 2 && <span aria-hidden className="block text-xs text-white/55 md:hidden">{head[i]}</span>}
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type StepItem = string | readonly [string, string];

/** Ruled rows. Numbered when the order matters, ticked when it is a list of features. */
export function Steps({ items, ordered = true }: { readonly items: readonly StepItem[]; readonly ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List>
      {items.map((s, i) => {
        const [label, text] = typeof s === "string" ? [null, s] : s;
        return (
          <li key={text} className="flex gap-5 border-t border-line py-4 last:border-b">
            <span className="w-6 shrink-0 text-[15px] leading-relaxed font-semibold text-primary tabular-nums">{ordered ? i + 1 : <Icon name="check" className="mt-1 size-4" strokeWidth={2} />}</span>
            <span className="text-[15px] leading-relaxed text-white/90">{label && <strong className="font-semibold text-white">{label}: </strong>}{text}</span>
          </li>
        );
      })}
    </List>
  );
}

export type GlanceItem = readonly [label: string, value: string, href?: string];

/** Hero and the blue "at a glance" band. */
export function CaseHero({ item, title, glance, caption, action }: { readonly item: CaseSummary; readonly title: readonly [string, string]; readonly glance: readonly GlanceItem[]; readonly caption?: string; readonly action?: { readonly label: string; readonly href: string } }) {
  return (
    <>
      <PageHero
        centered
        crumbs={[{ label: "Portfolio", href: "/portfolio" }, { label: item.name }]}
        // Hidden for now: the status line above the name, and the line saying what it is below it (title[1]).
        // eyebrow={`Status: ${item.status}`}
        // title={[title[0], <span key="what" className="fs-base mt-4 block leading-relaxed font-semibold tracking-normal text-white">{title[1]}</span>]}
        title={[title[0].replace(/:$/, "")]}
        text={item.intro}
        aside={<Picture4x3 pic={item.picture} priority caption={caption} />}
        actions={
          <>
            <Button href="/contact">Plan a system like this</Button>
            {action && <Button variant="outline" href={action.href}>{action.label}</Button>}
          </>
        }
      />
      <section className="bg-black">
        <div className="wrap">
          <dl className="grid gap-px overflow-hidden rounded-3xl bg-white/20 sm:grid-cols-2 lg:grid-cols-3">
            {glance.map(([k, v, href]) => (
              <div key={k} className="bg-primary p-6">
                <dt className="text-sm font-medium text-white/85">{k}</dt>
                <dd className="subtitle mt-2 text-white">
                  {href ? <Link href={href} className="underline decoration-white/50 underline-offset-4 hover:decoration-white" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{v}</Link> : v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

export const CaseBreadcrumb = ({ item }: { readonly item: CaseSummary }) => (
  <JsonLd
    data={buildBreadcrumbSchema([
      { name: "Home", item: siteUrl },
      { name: "Portfolio", item: `${siteUrl}/portfolio` },
      { name: item.name, item: `${siteUrl}/portfolio/${item.slug}` },
    ])}
  />
);

export function Challenge({ title, intro, problems, picture }: { readonly title: string; readonly intro: string; readonly problems?: readonly (readonly [string, string])[]; readonly picture?: Picture }) {
  return (
    <section className="sec bg-black">
      <Split title={[title]}>
        <div className="flex flex-col gap-6">
          {picture && <Reveal><Picture4x3 pic={picture} /></Reveal>}
          <Reveal><p className="subtitle !font-normal text-white/85">{intro}</p></Reveal>
          {problems && (
            <ul className="space-y-3">
              {problems.map(([label, text]) => (
                <li key={label} className="rounded-2xl border border-line bg-card px-5 py-4 text-[15px] leading-relaxed text-white/80">
                  <strong className="font-semibold text-white">{label}:</strong> {text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Split>
    </section>
  );
}

export function Solution({ title, text, steps, ordered, picture, example }: { readonly title: string; readonly text: string; readonly steps: readonly StepItem[]; readonly ordered?: boolean; readonly picture?: Picture; readonly example?: string }) {
  const side = picture || example;
  return (
    <Section>
      <SectionHead title={[title]} text={text} />
      <div className={`mt-12 grid items-start gap-10 ${side ? "lg:grid-cols-[1.4fr_1fr] lg:gap-16" : ""}`}>
        <Steps items={steps} ordered={ordered} />
        {side && (
          <Reveal className="flex flex-col gap-6">
            {picture && <Picture4x3 pic={picture} />}
            {example && (
              <p className="rounded-2xl border border-primary/40 px-5 py-4 text-[15px] leading-relaxed text-white/85">
                <strong className="font-semibold text-white">Example:</strong> {example}
              </p>
            )}
          </Reveal>
        )}
      </div>
    </Section>
  );
}

/** A picture that opens at full size when tapped, for detail that is small on a phone. */
function Zoom({ src, children }: { readonly src: string; readonly children: ReactNode }) {
  return (
    <a href={src} target="_blank" rel="noopener" className="block overflow-hidden rounded-3xl border border-line focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
      {children}
      <span className="sr-only">Open the full-size picture</span>
    </a>
  );
}
const ZOOM_HINT = "Select the picture to see it full size.";

/** Words on the left, pictures on the right: the same two columns as the challenge section, so a picture is
    neither the full page wide nor alone beside an empty half. The words stay in view while the pictures scroll. */
function PictureSplit({ title, text, note, children }: { readonly title: string; readonly text?: string; readonly note?: string; readonly children: ReactNode }) {
  return (
    <section className="sec bg-black">
      <Split title={[title]} text={text} action={note ? <p className="text-[15px] leading-relaxed text-white/75">{note}</p> : undefined}>
        {children}
      </Split>
    </section>
  );
}

const HALF = "(min-width: 1440px) 752px, (min-width: 1024px) 56vw, 100vw";

export function Screens({ text, items }: { readonly text: string; readonly items: readonly Picture[] }) {
  return (
    <PictureSplit title="App screens" text={text}>
      <div className="grid gap-10">
        {items.map((pic, i) => {
          const frame = <Frame pic={pic} wide={!("src" in pic) || pic.height / pic.width < 0.7} sizes={HALF} />;
          return (
            <figure key={i}>
              {"src" in pic ? <Zoom src={pic.src}>{frame}</Zoom> : <div className="overflow-hidden rounded-3xl border border-line">{frame}</div>}
              {"src" in pic && <figcaption className="mt-4 text-sm text-white/60">{ZOOM_HINT}</figcaption>}
            </figure>
          );
        })}
      </div>
    </PictureSplit>
  );
}

/** `picture` for a diagram that is an image file, `children` for one drawn in HTML. */
export function Architecture({ text, note, picture, children }: { readonly text?: string; readonly note?: string; readonly picture?: { readonly src: string; readonly alt: string; readonly width: number; readonly height: number }; readonly children?: ReactNode }) {
  return (
    <PictureSplit title="How it is put together" text={text} note={note}>
      {picture ? (
        <figure>
          <Zoom src={picture.src}><SiteImg img={picture} sizes={HALF} className="h-auto w-full bg-card" /></Zoom>
          <figcaption className="mt-4 text-sm text-white/60">{ZOOM_HINT}</figcaption>
        </figure>
      ) : (
        <div className="rounded-3xl border border-line bg-card p-5 sm:p-8">{children}</div>
      )}
    </PictureSplit>
  );
}

export type StackRow = { readonly label: string; readonly items: readonly string[]; readonly job?: string };

export function TechStack({ rows, note, links }: { readonly rows: readonly StackRow[]; readonly note?: string; readonly links: readonly { readonly label: string; readonly href: string }[] }) {
  return (
    <Section>
      <SectionHead title={["Tech stack"]} text={note} />
      <dl className="mt-12 overflow-hidden rounded-3xl border border-line bg-card">
        {rows.filter((r) => r.items.length > 0).map((r) => (
          <div key={r.label} className="grid gap-3 border-b border-line p-5 last:border-0 md:grid-cols-[28%_1fr] md:items-center">
            <dt className="text-[15px] font-medium text-white">{r.label}</dt>
            <dd className="grid gap-3 md:has-[p]:grid-cols-2 md:items-center">
              <ul className="flex flex-wrap gap-2">
                {r.items.map((t) => <li key={t} className="rounded-full border border-line bg-black px-4 py-2 text-sm font-semibold">{t}</li>)}
              </ul>
              {r.job && <p className="text-[15px] leading-relaxed text-white/75">{r.job}</p>}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="u-link inline-flex items-center gap-2 py-1 font-semibold text-[rgb(var(--brand-light-rgb))]">
            {l.label} <Icon name="arrow" className="size-4" />
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function TableSection({ title, text, head, rows, children }: { readonly title: readonly string[]; readonly text?: string; readonly head: readonly string[]; readonly rows: readonly (readonly string[])[]; readonly children?: ReactNode }) {
  return (
    <Section>
      <SectionHead title={[...title]} text={text} />
      <div className="mt-12"><Table head={head} rows={rows} /></div>
      {children}
    </Section>
  );
}

/** One card for every case study, whatever its status. */
export function CaseCards({ items }: { readonly items: readonly CaseSummary[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((d, i) => (
        <Reveal as="li" key={d.slug} delay={(i % 3) * 100}>
          <Link href={`/portfolio/${d.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
            <Frame pic={d.picture} dim sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
            <div className="p-7">
              <p className="flex flex-wrap items-center gap-3 text-sm text-white/65">
                <span className={`rounded-full border px-3 py-1 font-medium text-white ${d.status === "In progress" || d.status === "Live product" ? "border-primary bg-primary" : "border-white/30"}`}>{d.status}</span>
                {d.sector}
              </p>
              <h3 className="h3 mt-4 font-semibold transition-colors group-hover:text-[rgb(var(--brand-light-rgb))]">{d.name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-pretty text-white/75">{d.intro}</p>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

/** The end of every page: next study, three more, and the call to action. `group` is the list this page belongs to. */
export function CaseEnd({ item, group, ctaTitle }: { readonly item: CaseSummary; readonly group: readonly CaseSummary[]; readonly ctaTitle: string }) {
  const at = group.findIndex((g) => g.slug === item.slug);
  const after = [1, 2, 3].map((n) => group[(at + n) % group.length]);
  return (
    <>
      <section className="bg-black">
        <Link href={`/portfolio/${after[0].slug}`} className="group wrap flex items-center justify-between gap-8 border-y border-line py-12">
          <div>
            <p className="text-sm font-medium text-white/60">Next case study</p>
            <p className="h2 mt-3 transition-colors group-hover:text-primary">{after[0].name}</p>
          </div>
          <span className="grid size-16 shrink-0 place-items-center rounded-full border border-line transition-[transform,border-color,background-color] duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary">
            <Icon name="upRight" className="size-6" />
          </span>
        </Link>
      </section>
      <Section>
        <SectionHead title={["More case studies"]} />
        <div className="mt-12"><CaseCards items={after} /></div>
      </Section>
      <CtaBand title={ctaTitle} text="Tell us how the work is done today, and we will plan a system around it." label="Plan a system like this" href="/contact" />
    </>
  );
}
