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

export const metadata: Metadata = {
  title: "Portfolio | SaaS, App & AI Case Studies",
  description: "Case studies of digital products, platforms and AI systems built by Konsilience.",
  alternates: { canonical: `${siteUrl}/portfolio` },
};

export default function PortfolioPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Portfolio", path: "/portfolio" }]} />
      <PageHero
        crumbs={[{ label: "Portfolio" }]}
        eyebrow="Our work"
        title={["Innovation,", <span key="e" className="text-primary">Engineered</span>]}
        text="SaaS platforms, apps and AI tools our team has designed and engineered, each modelled on a proven product category."
        actions={<Button>Start Your Project</Button>}
        stats={[["35+", "Projects done"], [String(facts.industries), "Industries served"], [String(facts.technologies) + "+", "Technologies"], ["100%", "IP ownership"]]}
      />
      <section className="sec bg-black">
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
