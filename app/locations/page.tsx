import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Link from "next/link";
import { CardGrid, Chips, CtaBand, ProcessSteps, SectionHead, Split } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import ProjectCard from "@/components/page/ProjectCard";
import Compliance from "@/components/sections/Compliance";
import Testimonials from "@/components/sections/Testimonials";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { deliveryProcess, engagementModels, projects, whyUs } from "@/lib/catalog";
import { locationsList } from "@/lib/locationData";
import { countryHubs } from "@/lib/regionalServiceData";
import { siteUrl } from "@/lib/routes";

// Each /locations/<slug> now 301s to its /<country> hub (see next.config). The cards below link
// straight to the hub so no internal link points at a redirecting URL. Mirrors the redirect rules.
const LOCATION_HUB: Record<string, string> = {
  usa: "us",
  uae: "ae",
  dubai: "ae",
  canada: "ca",
  uk: "uk",
  australia: "au",
  germany: "de",
  "saudi-arabia": "sa",
};

export const metadata: Metadata = {
  title: "Global Offshore Software & App Development",
  description: "Konsilience serves clients across Dubai, UAE, Canada, USA, UK, Australia, and Germany. Senior engineering pods from India, built to local compliance.",
  keywords: [
    "Outsource software development to India",
    "Offshore app development company",
    "App development Dubai",
    "Software outsourcing Canada",
    "Offshore engineering USA",
    "UK software development partner",
    "Konsilience markets served",
  ],
  alternates: { canonical: `${siteUrl}/locations` },
  openGraph: {
    title: "Markets We Serve & Offshore Engineering | Konsilience",
    description: "Senior-led software engineering and mobile app development for international enterprises and startups.",
    url: `${siteUrl}/locations`,
    images: [{ url: `${siteUrl}/og?title=Markets+We+Serve&subtitle=Offshore+Engineering+Studio`, width: 1200, height: 630, alt: "Markets Konsilience serves" }],
  },
};

export default function LocationsIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Locations", path: "/locations" }]} />
      <PageHero
        crumbs={[{ label: "Locations" }]}
        eyebrow="Global Technology Delivery"
        title={["Software & app", <span key="l" className="text-primary">development hubs</span>]}
        text="Partner with senior Indian engineering squads building mobile apps, SaaS platforms, and AI architectures across Dubai, North America, Europe, and the Asia-Pacific."
        actions={
          <>
            <Button href="/contact">Book an offshore strategy call</Button>
            <Button variant="outline" href="/portfolio">Explore client work</Button>
          </>
        }
        stats={[
          ["8+", "Global target regions"],
          ["Offshore", "Cost advantage"],
          ["100%", "Source code & IP ownership"],
          ["24/7", "Continuous delivery cycles"],
        ]}
      />

      {/* Global Locations Grid */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["Markets we serve", "& regional focus"]}
            text="Explore region-specific compliance frameworks, local payment integrations, and dedicated engineering pods."
          />

          {/* Direct Regional Portals Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            <span className="font-mono text-sm text-muted mr-2">Dedicated country hubs:</span>
            {Object.values(countryHubs).map((c) => (
              <Link
                key={c.code}
                href={`/${c.code}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-white/80 hover:border-primary hover:bg-primary/10 hover:text-white transition-colors"
              >
                <span>{c.flag}</span>
                <span>{c.name}</span>
              </Link>
            ))}
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {locationsList.map((loc, i) => (
              <Reveal key={loc.slug} delay={i * 80}>
                <Link
                  href={`/${LOCATION_HUB[loc.slug] ?? ""}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-card p-8 transition-colors duration-200 hover:border-primary"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="rounded-full border border-line bg-black px-3.5 py-1 text-xs font-semibold text-primary">
                        {loc.region}
                      </span>
                      <span className="grid size-10 place-items-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
                        <Icon name="upRight" className="size-4" strokeWidth={2} />
                      </span>
                    </div>

                    <h2 className="subtitle mt-6 text-xl">{loc.name}</h2>
                    <p className="fs-para mt-2 font-medium text-muted">{loc.tagline}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      <span className="rounded-md border border-line bg-black/40 px-2.5 py-1 text-xs font-semibold text-white/80">
                        🛡️ {loc.complianceBadge}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-line pt-5 text-sm font-semibold text-primary transition-colors group-hover:text-white">
                    Explore {loc.name} services & case studies →
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The Global Offshore Advantage */}
      <section className="sec bg-black">
        <Split
          title={["Why outsource to", "Konsilience India?"]}
          text="A senior-led engineering studio in India that builds products for international clients."
        >
          <div className="flex flex-col gap-6">
            {[
              {
                title: "Overnight development cycles",
                text: "For North American and European clients, work continues while you sleep. Features you specify during your workday are built, tested, and staged overnight in India.",
              },
              {
                title: "50%–65% engineering cost advantage",
                text: "Avoid high domestic agency rates in London, New York, Toronto, or Dubai. Redirect your technology budget into building more features and deeper test automation.",
              },
              {
                title: "Code quality and automated QA",
                text: "We reject typical offshore maintenance shortcuts. Every commit undergoes automated linting, unit testing, integration tests via Playwright, and containerized CI/CD builds.",
              },
              {
                title: "Full intellectual property transfer and NDAs",
                text: "We operate under enforceable international contracts and bilateral NDAs. All source code, design systems, and patentable logic belong 100% to your company from commit one.",
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 80}>
                <div className="rounded-3xl border border-line bg-card p-6">
                  <span className="font-mono text-lg text-primary">[ 0{idx + 1} ]</span>
                  <h3 className="subtitle mt-3">{item.title}</h3>
                  <p className="fs-para mt-2 text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Split>
      </section>

      {/* Featured Global Case Studies */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["Production platforms", "built for global clients"]}
            text="High-concurrency systems, mobile apps, and SaaS products built by senior engineers."
            action={<Button variant="ghost" href="/portfolio">All case studies</Button>}
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["How we collaborate globally"]}
            text="An agile process you can follow in your own Slack, Jira, and GitHub."
          />
          <div className="mt-14">
            <ProcessSteps steps={deliveryProcess} />
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["Flexible global engagement models"]}
            text="Choose between Dedicated Pods, Fixed-Scope Milestones, or Staff Augmentation."
          />
          <div className="mt-14">
            <CardGrid items={engagementModels} />
          </div>
        </div>
      </section>

      <Compliance />
      <Testimonials />

      <CtaBand
        title="Ready to discuss your cross-border software project?"
        text="Book a 30-minute discovery consultation with our senior architects. We provide a full roadmap and fixed estimate within 48 hours."
        label="Book Discovery Call"
        href="/contact"
      />
    </>
  );
}
