import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardGrid, Chips, CtaBand, NumberedRows, ProcessSteps, SectionHead, Split } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import ProjectCard from "@/components/page/ProjectCard";
import Compliance from "@/components/sections/Compliance";
import Faq from "@/components/sections/Faq";
import Testimonials from "@/components/sections/Testimonials";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import JsonLd from "@/components/JsonLd";
import { deliveryProcess, engagementModels, industryList, projects, serviceList } from "@/lib/catalog";
import { locationsList } from "@/lib/locationData";
import { getCountryHub } from "@/lib/regionalServiceData";
import { siteUrl } from "@/lib/routes";
import { buildLocationPageSchema } from "@/lib/schema";

const findLocation = (slug: string) => locationsList.find((l) => l.slug === slug);

// The /{country} hub that serves each location, so location pages link to it.
const HUB_FOR_LOCATION: Record<string, string> = {
  dubai: "ae",
  uae: "ae",
  canada: "ca",
  usa: "us",
  uk: "uk",
  australia: "au",
  germany: "de",
  "saudi-arabia": "sa",
};

export function generateStaticParams() {
  return locationsList.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const loc = findLocation((await params).slug);
  if (!loc) return {};
  const url = `${siteUrl}/locations/${loc.slug}`;

  return {
    title: { absolute: loc.metaTitle },
    description: loc.metaDescription,
    keywords: [
      `Mobile app development ${loc.name}`,
      `Software development company ${loc.name}`,
      `App developers ${loc.name}`,
      `Outsource software to India from ${loc.name}`,
      `Custom software ${loc.country}`,
      `Offshore developers ${loc.name}`,
      "Konsilience",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${loc.h1} | Konsilience`,
      description: loc.metaDescription,
      url,
      images: [
        {
          url: `${siteUrl}/og?title=${encodeURIComponent(loc.h1)}&subtitle=${encodeURIComponent(loc.tagline)}`,
          width: 1200,
          height: 630,
          alt: loc.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${loc.h1} | Konsilience`,
      description: loc.metaDescription,
      images: [`${siteUrl}/og?title=${encodeURIComponent(loc.h1)}`],
    },
  };
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const loc = findLocation((await params).slug);
  if (!loc) notFound();
  const hub = getCountryHub(HUB_FOR_LOCATION[loc.slug] ?? "");

  const services = loc.featuredServices
    .map((slug) => serviceList.find((s) => s.slug === slug))
    .filter((s): s is (typeof serviceList)[0] => !!s);

  const industries = loc.featuredIndustries
    .map((slug) => industryList.find((i) => i.slug === slug))
    .filter((i): i is (typeof industryList)[0] => !!i);

  const work = loc.featuredCaseStudies
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[0] => !!p);

  const otherLocations = locationsList.filter((l) => l.slug !== loc.slug);

  const schema = buildLocationPageSchema(loc, loc.faqs);

  return (
    <>
      <JsonLd data={schema} />

      <PageHero
        crumbs={[{ label: "Locations", href: "/locations" }, { label: loc.name }]}
        eyebrow={loc.eyebrow}
        title={[loc.h1]}
        text={loc.tagline}
        actions={
          <>
            <Button href="/contact">Book free strategy call</Button>
            <Button variant="outline" href="/portfolio">Explore case studies</Button>
            <span className="flex items-center gap-2 self-center rounded-full border border-line bg-card px-4 py-2.5 text-sm font-medium text-white/85">
              <Icon name="shield" className="size-4 text-primary" /> {loc.complianceBadge}
            </span>
          </>
        }
        stats={loc.heroStats}
      />

      {/* The India Offshore Engineering Advantage */}
      <section className="sec bg-black">
        <Split title={["The offshore", "advantage"]} text={loc.whyOutsourceText}>
          <NumberedRows items={loc.outsourcingPoints} />
        </Split>
      </section>

      {/* Core Platform Services */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["Core platform services", `for ${loc.name}`]}
            text={`Mobile, web, and custom AI systems built for the ${loc.name} market.`}
            action={
              <div className="flex flex-wrap gap-3">
                {hub && <Button variant="ghost" href={`/${hub.code}`}>{`Services in ${hub.name}`}</Button>}
                <Button variant="ghost" href="/services">All services</Button>
              </div>
            }
          />
          <div className="mt-14">
            <CardGrid
              cols={3}
              items={services.map((s) => ({
                icon: s.icon,
                title: s.name,
                text: s.short,
                href: `/services/${s.slug}`,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Local Regulatory Compliance & Integrations */}
      <section className="sec bg-black">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              title={["Local compliance &", "security standards"]}
              text={`Architected for ${loc.country} data residency, statutory frameworks, and privacy laws.`}
            />
            <div className="mt-10 flex flex-col gap-4">
              {loc.localCompliance.map((c, i) => (
                <Reveal key={c.title} delay={i * 80}>
                  <div className="rounded-3xl border border-line bg-card p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-8 place-items-center rounded-full bg-primary/20 text-primary">
                        <Icon name="check" className="size-4" strokeWidth={2.5} />
                      </span>
                      <h3 className="subtitle !text-base">{c.title}</h3>
                    </div>
                    <p className="fs-para mt-3 text-muted">{c.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <SectionHead
              title={["Regional payment &", "local integrations"]}
              text={`Pre-built connectivity with leading payment rails, government identity APIs, and cloud regions in ${loc.name}.`}
            />
            <div className="mt-10 flex flex-col gap-4">
              {loc.localIntegrations.map((item, i) => (
                <Reveal key={item.title} delay={i * 80}>
                  <div className="rounded-3xl border border-line bg-card p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-8 place-items-center rounded-full bg-primary/20 text-primary">
                        <Icon name="layers" className="size-4" strokeWidth={2} />
                      </span>
                      <h3 className="subtitle !text-base">{item.title}</h3>
                    </div>
                    <p className="fs-para mt-3 text-muted">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Proven Case Studies */}
      {work.length > 0 && <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["Featured production", "platforms delivered"]}
            text="Platforms we have designed, built and shipped."
            action={<Button variant="ghost" href="/portfolio">All case studies</Button>}
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {work.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>}

      {/* Industries We Serve in this Region */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={[`Key industries`, `served in ${loc.name}`]}
            text={`Software for ${loc.name}'s largest industries.`}
            action={<Button variant="ghost" href="/industries">All industries</Button>}
          />
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={i * 80}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-line bg-card p-7 transition-colors duration-200 hover:border-primary"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl bg-black text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon name={ind.icon} className="size-6" strokeWidth={1.5} />
                    </span>
                    <span className="grid size-9 place-items-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-200 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <Icon name="upRight" className="size-3.5" strokeWidth={2} />
                    </span>
                  </div>
                  <h3 className="subtitle mt-5">{ind.name}</h3>
                  <p className="fs-para mt-2 font-medium text-muted">{ind.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["How we deliver across borders"]}
            text="An agile process for distributed teams, with clear milestones and weekly demos."
          />
          <div className="mt-14">
            <ProcessSteps steps={deliveryProcess} />
          </div>
        </div>
      </section>

      {/* Flexible Engagement Models */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["Engagement models", `for ${loc.name} clients`]}
            text="Choose the engagement model that fits your product stage, budget, and timeline."
          />
          <div className="mt-14">
            <CardGrid items={engagementModels} />
          </div>
        </div>
      </section>

      {/* Switch Location / Markets we serve */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["Markets we serve"]}
            text="Explore how Konsilience partners with startups and enterprises across major international tech centers."
            action={<Button variant="ghost" href="/locations">All locations</Button>}
          />
          <div className="mt-12">
            <Chips
              items={otherLocations.map((l) => ({
                label: `${l.name} (${l.country})`,
                href: `/locations/${l.slug}`,
              }))}
            />
          </div>
        </div>
      </section>

      <Compliance />
      <Testimonials />

      <CtaBand
        title={`Ready to build your next platform for ${loc.name}?`}
        text="Book a 30-minute discovery call with our senior architects. Get a detailed architectural roadmap and cost estimate within 48 hours."
        label="Schedule Discovery Call"
        href="/contact"
      />

      <Faq
        title={`${loc.name} Software & App Development FAQs`}
        items={loc.faqs}
      />
    </>
  );
}
