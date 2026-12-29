import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { CtaBand, SectionHead } from "@/components/page/Blocks";
import { CaseCards } from "@/components/page/CaseStudy";
import PortfolioGrid from "@/components/page/PortfolioGrid";
import PortfolioHero from "@/components/page/PortfolioHero";
import Testimonials from "@/components/sections/Testimonials";
import { projects } from "@/lib/catalog";
import { facts } from "@/lib/content";
import { designCases, devCases } from "@/lib/caseStudies";
import { siteUrl } from "@/lib/routes";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from "@/lib/og";

const PORTFOLIO_URL = `${siteUrl}/portfolio`;
const PORTFOLIO_DESC =
  "Case studies of SaaS platforms, web and mobile apps, and AI systems we designed and built end to end, with the problem, the build and the stack.";

export const metadata: Metadata = {
  title: "Portfolio | SaaS, App & AI Case Studies",
  description: PORTFOLIO_DESC,
  alternates: { canonical: PORTFOLIO_URL },
  openGraph: {
    title: "Portfolio | SaaS, App & AI Case Studies | Konsilience",
    description: PORTFOLIO_DESC,
    url: PORTFOLIO_URL,
    images: [{ url: `${siteUrl}/og-image.jpg`, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: "Konsilience portfolio of SaaS, app and AI case studies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | SaaS, App & AI Case Studies | Konsilience",
    description: PORTFOLIO_DESC,
    images: [`${siteUrl}/og-image.jpg`],
  },
};

export default function PortfolioPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Portfolio", path: "/portfolio" }]} />
      <PortfolioHero stats={[[String(projects.length), "Projects done"], [String(facts.industries), "Industries served"], [String(facts.technologies) + "+", "Technologies"], ["100%", "IP ownership"]]} />
      <section className="sec bg-black">
        <div className="wrap">
          <PortfolioGrid items={projects} />
        </div>
      </section>
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Development case studies"]} text="Six systems in progress or being planned. They are not finished, so they are not counted in the projects above, and their numbers are estimates or targets." />
          <div className="mt-14">
            <CaseCards items={devCases} />
          </div>
        </div>
      </section>
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["AI automation case studies"]} text="Six systems we have designed but not built yet. Each page has the problem, the architecture and the test plan." />
          <div className="mt-14">
            <CaseCards items={designCases} />
          </div>
        </div>
      </section>
      <section className="sec bg-black">
        <div className="wrap grid gap-6 lg:grid-cols-12 lg:gap-5">
          <h2 className="h2 text-balance lg:col-span-5">How to read these case studies</h2>
          <div className="fs-base max-w-[56ch] space-y-5 leading-relaxed text-pretty text-white/75 lg:col-span-6 lg:col-start-7">
            <p>
              We are a small senior team, so the people who designed and built these products are the same people you would work with. Across {facts.industries} industries we have shipped SaaS platforms, web and mobile apps, and AI tools, taking each one from an early MVP to something real users depend on every day.
            </p>
            <p>
              Whatever we build with you is yours. At the end of the engagement we hand over the code, the designs and the intellectual property in full.
            </p>
          </div>
        </div>
      </section>
      <Testimonials />
      <CtaBand title="Planning a product of your own?" text="Let's talk about what you want to build." />
    </>
  );
}
