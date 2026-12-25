import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { CtaBand } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import PortfolioGrid from "@/components/page/PortfolioGrid";
import Clients from "@/components/sections/Clients";
import Testimonials from "@/components/sections/Testimonials";
import Button from "@/components/ui/Button";
import { projects } from "@/lib/catalog";
import { facts } from "@/lib/content";
import { siteUrl } from "@/lib/routes";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from "@/lib/og";

const PORTFOLIO_URL = `${siteUrl}/portfolio`;
const PORTFOLIO_DESC =
  "Case studies of SaaS platforms, web and mobile apps, and AI systems Konsilience designed and built end to end, each modelled on a proven product category.";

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
      <PageHero
        crumbs={[{ label: "Portfolio" }]}
        eyebrow="Our work"
        title={["A portfolio of", <span key="e" className="text-primary">products we&rsquo;ve shipped</span>]}
        text="Every entry here is a product we designed and engineered end to end: SaaS platforms, web and mobile apps, and production AI systems. Each case study is modelled on a proven product category, so you can see the kind of build we'd run for you."
        actions={<Button>Start Your Project</Button>}
        stats={[[facts.projectsDone, "Projects done"], [String(facts.industries), "Industries served"], [String(facts.technologies) + "+", "Technologies"], ["100%", "IP ownership"]]}
      />
      <section className="sec bg-black">
        <div className="wrap max-w-3xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">How to read these case studies</h2>
          <p className="mt-5 text-base md:text-lg text-white/70 leading-relaxed">
            We are a small senior team, so the people who designed and built these products are the same people you would work with. Across {facts.industries} industries we have shipped SaaS platforms, web and mobile apps, and AI tools, taking each one from an early MVP to something real users depend on every day.
          </p>
          <p className="mt-4 text-base md:text-lg text-white/70 leading-relaxed">
            Rather than list every feature, each case study names the proven product category it is modelled on, the problem it set out to solve and the stack behind it. And whatever we build with you stays yours: the code, the designs and the intellectual property are handed over in full at the end of the engagement.
          </p>
        </div>
      </section>
      <section className="sec bg-black pt-0">
        <div className="wrap">
          <PortfolioGrid items={projects} />
        </div>
      </section>
      <Clients />
      <Testimonials />
      <CtaBand title="Your success story could be next." text="Let's talk about what you want to build." />
    </>
  );
}
