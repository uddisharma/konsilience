import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardGrid, Chips, CtaBand, SectionHead, Split } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import ProjectCard from "@/components/page/ProjectCard";
import { PhoneArt } from "@/components/ui/Artwork";
import { ogImage } from "@/lib/images";
import SiteImg from "@/components/ui/SiteImg";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import JsonLd from "@/components/JsonLd";
import { industryList, projects, serviceList } from "@/lib/catalog";
import { siteUrl } from "@/lib/routes";
import { buildCaseStudySchema } from "@/lib/schema";

const find = (slug: string) => projects.find((p) => p.slug === slug);

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  const url = `${siteUrl}/portfolio/${p.slug}`;
  // real screenshot cover when we have one, otherwise the generic text card from /og
  const share = ogImage(`/portfolio/${p.slug}`) ?? {
    url: `${siteUrl}/og?title=${encodeURIComponent(p.client + " Case Study")}&subtitle=${encodeURIComponent(p.category)}`,
    width: 1200,
    height: 630,
    alt: `${p.client} Case Study`,
  };
  // Short client names (e.g. "AIVA Case Study", 15 chars) make a thin title; append the category
  // for those so the title carries the extra keyword, while long client names stay as-is.
  const baseTitle = `${p.client} Case Study`;
  const pageTitle = p.seoTitle ?? (baseTitle.length < 24 ? `${baseTitle}: ${p.category}` : baseTitle);
  return {
    title: pageTitle,
    description: p.seoDescription ?? `${p.text} Built by Konsilience.`,
    keywords: [p.client, p.category, p.service, p.industry, ...p.tech, "Case Study", "Konsilience Portfolio"],
    alternates: { canonical: url },
    openGraph: {
      title: `${pageTitle} | Konsilience`,
      description: p.text,
      url,
      images: [share],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | Konsilience`,
      description: p.text,
      images: [share.url],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/portfolio/[slug]">) {
  const p = find((await params).slug);
  if (!p) notFound();

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const more = [...projects.filter((x) => x.slug !== p.slug && x.industry === p.industry), ...projects.filter((x) => x.slug !== p.slug && x.industry !== p.industry)].slice(0, 3);
  const service = serviceList.find((s) => s.name === p.service);
  const industry = industryList.find((i) => i.name.toLowerCase() === p.industry.toLowerCase());
  const linkLabel = p.live ? "Visit Live Platform" : `Visit ${p.style}`;
  const host = p.url && new URL(p.url).hostname.replace(/^www./, "");
  const schema = buildCaseStudySchema(p);

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={[
          { label: "Portfolio", href: "/portfolio" },
          ...(industry ? [{ label: industry.name, href: `/industries/${industry.slug}` }] : []),
          { label: p.client },
        ]}
        eyebrow={p.category}
        title={[p.client]}
        text={p.text}
        actions={
          <>
            <Button href="/contact">Build a platform like this</Button>
            {p.slug === "aiva" && <Button variant="outline" href="/aiva">See the AIVA product page</Button>}
            {p.url && <Button variant="outline" href={p.url}>{linkLabel}</Button>}
            <span className="flex items-center gap-2 self-center rounded-full border border-line bg-card px-4 py-2.5 text-sm text-white/80">
              <Icon name="layers" className="size-4 text-primary" /> {p.live ? `Our own product` : `${p.style}-style platform`}
            </span>
          </>
        }
        stats={[...p.metrics, [String(p.platforms.length), "Platforms"], ...(p.tech.length ? [[String(p.tech.length), "Core technologies"] as [string, string]] : [])]}
      />

      {/* Showcase banner */}
      <section className="bg-black">
        <Reveal variant="zoom" className="wrap">
          <div className="relative flex h-[420px] items-end justify-center overflow-hidden rounded-3xl sm:h-[560px]" style={{ backgroundColor: p.bg }}>
            <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_100%,rgba(255,255,255,.35),transparent_70%)]" />
            <PhoneArt slug={p.slug} accent={p.accent} dark={p.dark} className="float-a relative w-[70%] max-w-md translate-y-16" />
          </div>
        </Reveal>
      </section>

      <section className="sec bg-black">
        <Split title={["About the", "platform"]}>
          <div className="flex flex-col gap-8">
            <Reveal>
              <p className="subtitle !font-normal text-white/85">{p.about}</p>
            </Reveal>
            <Reveal delay={100}>
              <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
                {[
                  ["Industry", p.industry],
                  ["Category", p.category],
                  [p.live ? "Product" : "Comparable to", p.style],
                  ...(p.url ? [] : [["Platforms", p.platforms.join(", ")]]),
                ].map(([k, v]) => (
                  <div key={k} className="bg-card p-6">
                    <dt className="text-xs font-semibold tracking-[.2em] text-muted uppercase">{k}</dt>
                    <dd className="subtitle mt-2">
                      {k === "Industry" && industry ? (
                        <Link href={`/industries/${industry.slug}`} className="u-link inline-flex items-center gap-1.5 text-primary hover:underline">
                          {v} <Icon name="upRight" className="size-3.5" strokeWidth={2} />
                        </Link>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                ))}
                {p.url && (
                  <div className="bg-card p-6">
                    <dt className="text-xs font-semibold tracking-[.2em] text-muted uppercase">Website</dt>
                    <dd className="subtitle mt-2">
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="u-link inline-flex items-center gap-2 text-primary">
                        {host} <Icon name="upRight" className="size-4" strokeWidth={2} />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </Reveal>
          </div>
        </Split>
      </section>

      <section className="sec bg-black pt-0">
        <Split title={["The challenge"]}>
          <Reveal>
            <p className="subtitle !font-normal text-white/85">{p.challenge}</p>
          </Reveal>
        </Split>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["What we built"]} text="The core capabilities we designed, built and shipped." />
          <div className="mt-14">
            <CardGrid items={p.solution.map((s) => ({ title: s }))} />
          </div>
        </div>
      </section>

      {p.images && p.images.length > 0 && (
        <section className="sec bg-black">
          <div className="wrap">
            <SectionHead title={["Inside the platform"]} text="Architecture and concept screens from the build." />
            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {p.images.map((img) => (
                <Reveal key={img.src}>
                  {/* equal frames from md up; object-contain so nothing in the image is cropped */}
                  <div className="overflow-hidden rounded-3xl border border-line bg-card md:aspect-[8/7]" style={{ backgroundColor: img.bg }}>
                    <SiteImg img={img} className="h-auto w-full md:h-full md:object-contain" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["The outcome"]} />
          <div className="mt-14 grid gap-3 md:grid-cols-2">
            {p.metrics.map(([v, l], i) => (
              <Reveal key={l} delay={i * 120}>
                <div className="rounded-3xl border border-line bg-card p-10">
                  <p className="font-condensed text-6xl font-medium text-primary sm:text-7xl">{v}</p>
                  <p className="subtitle mt-4">{l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-black">
        <div className="wrap grid gap-14 lg:grid-cols-3">
          {[
            ["Tech Stack", p.tech],
            ["Integrations & Tools", p.tools],
            ["Platforms", p.platforms],
          ].filter(([, items]) => items.length > 0).map(([title, items]) => (
            <div key={title as string}>
              <Reveal>
                <h2 className="h3 mb-8 font-semibold">{title as string}</h2>
              </Reveal>
              <Chips items={items as string[]} />
            </div>
          ))}
        </div>
        <div className="wrap mt-12 flex flex-wrap gap-8 border-t border-line pt-8">
          {service && (
            <Link href={`/services/${service.slug}`} className="u-link inline-flex items-center gap-2 font-semibold text-primary">
              Explore our {service.name} services <Icon name="arrow" className="size-4" />
            </Link>
          )}
          {industry && (
            <Link href={`/industries/${industry.slug}`} className="u-link inline-flex items-center gap-2 font-semibold text-white/80 hover:text-primary">
              Explore {industry.name} software & AI solutions <Icon name="arrow" className="size-4" />
            </Link>
          )}
        </div>
      </section>

      {/* Next project */}
      <section className="bg-black">
        <Link href={`/portfolio/${next.slug}`} className="group wrap flex items-center justify-between gap-8 border-y border-line py-12">
          <div>
            <p className="text-sm font-semibold tracking-[.2em] text-muted uppercase">Next project</p>
            <p className="h2 mt-3 transition-colors group-hover:text-primary">{next.client}</p>
          </div>
          <span className="grid size-16 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary">
            <Icon name="upRight" className="size-6" />
          </span>
        </Link>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["More case studies"]} />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {more.map((m, i) => (
              <Reveal key={m.slug} delay={i * 100}>
                <ProjectCard p={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Planning a product like ${p.client}?`}
        text={`We've built production ${industry ? industry.name : "digital"} platforms before. Let's talk about yours.`}
        label={industry ? `Talk to a ${industry.name} Expert` : "Talk to Our Experts"}
        href="/contact"
      />
    </>
  );
}
