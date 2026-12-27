import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Link from "next/link";
import { CtaBand, SectionHead } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import ProjectCard from "@/components/page/ProjectCard";
import Compliance from "@/components/sections/Compliance";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SiteImg from "@/components/ui/SiteImg";
import { industryList, projects } from "@/lib/catalog";
import { facts } from "@/lib/content";
import { image, industryImage, ogImage } from "@/lib/images";
import { siteUrl } from "@/lib/routes";

const TITLE = "Industries We Serve | Software Engineering";
const DESCRIPTION = "Domain-specific digital solutions for healthcare, finance, retail, logistics, education and 13 more industries.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/industries` },
  openGraph: { url: `${siteUrl}/industries`, images: [ogImage("/industries")!] },
  twitter: { card: "summary_large_image", title: `${TITLE} | Konsilience`, description: DESCRIPTION, images: [ogImage("/industries")!.url] },
};

export default function IndustriesPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Industries", path: "/industries" }]} />
      <PageHero
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industries we serve"
        title={["Solving complex", "challenges across", <span key="s" className="text-primary">every major sector</span>]}
        text="We've built platforms for support, legal, HR, real estate, healthcare, construction and more, and we bring those lessons to every new domain."
        actions={<Button>Discuss your industry</Button>}
        aside={<SiteImg img={image("industries-overview")} priority className="hidden aspect-[4/3] w-full rounded-3xl border border-line object-cover lg:block" />}
        stats={[[String(facts.industries), "Industries served"], [facts.projectsDone, "Projects done"], [String(facts.technologies) + "+", "Technologies"], ["AI-first", "Delivery"]]}
      />

      <section className="sec bg-black">
        <div className="wrap grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industryList.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 3) * 90}>
              <Link href={`/industries/${ind.slug}`} className="group block overflow-hidden rounded-3xl border border-line bg-card transition-colors hover:border-primary">
                <div className="overflow-hidden">
                  <SiteImg img={industryImage(ind.slug)} sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 92vw" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-start justify-between gap-6 p-7">
                  <div>
                    <h2 className="subtitle">{ind.name}</h2>
                    <p className="fs-para mt-2 font-medium text-muted">{ind.short}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <Icon name="upRight" className="size-4" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Industry success stories"]} action={<Button variant="ghost" href="/portfolio">All case studies</Button>} />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Compliance />
      <CtaBand title="Don't see your industry?" text="We learn domains fast. Tell us about yours." />
    </>
  );
}
