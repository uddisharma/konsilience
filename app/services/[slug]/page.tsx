import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AiOverview, { AI_SERVICE_SLUG, aiFaqs } from "@/components/page/AiOverview";
import { CardGrid, Chips, CtaBand, ProcessSteps, SectionHead } from "@/components/page/Blocks";
import { RelatedInsights } from "@/components/page/BlogPosts";
import { SERVICE_GUIDES, SERVICE_POSTS } from "@/lib/guides";
import PageHero from "@/components/page/PageHero";
import ProjectCard from "@/components/page/ProjectCard";
import Faq from "@/components/sections/Faq";
import Testimonials from "@/components/sections/Testimonials";
import SiteImg from "@/components/ui/SiteImg";
import { serviceCategoryImage, serviceOgImage } from "@/lib/images";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import JsonLd from "@/components/JsonLd";
import { deliveryProcess, engagementModels, projects, serviceList, whyUs } from "@/lib/catalog";
import { siteUrl } from "@/lib/routes";
import { buildServicePageSchema } from "@/lib/schema";
import { serviceData, serviceHeroStats, serviceIntros, serviceMeta } from "@/lib/serviceData";

const find = (slug: string) => serviceList.find((s) => s.slug === slug);

// Cross-links to an adjacent page that shares the service's keyword space, with a role-clarifying
// anchor so the two read as complementary (cannibalization fix), not duplicates.
const SERVICE_CROSS_LINK: Record<string, { href: string; label: string }> = {
  "ai-agents-and-workflow-automation": { href: "/ai/agentic-ai", label: "Our agentic AI approach" },
  "rag-and-knowledge-assistants": { href: "/ai/generative-ai", label: "Our generative AI approach" },
  "ai-reliability-and-observability": { href: "/trasys", label: "See Trasys AI, our platform" },
};

export function generateStaticParams() {
  return serviceList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  const url = `${siteUrl}/services/${s.slug}`;
  const meta = serviceMeta[s.slug];
  const title = meta?.title ?? `${s.name} Services`;
  const description = meta?.description ?? `${s.short} Delivered by the senior team at Konsilience.`;
  return {
    title,
    description,
    keywords: [s.name, `${s.name} Services`, s.category, ...s.offerings, ...s.tech],
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Konsilience`,
      description,
      url,
      images: [serviceOgImage(s.category)],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Konsilience`,
      description,
      images: [serviceOgImage(s.category).url],
    },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = find((await params).slug);
  if (!s) notFound();

  const details = serviceData[s.slug];
  const related = serviceList.filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 3);
  // Projects that actually show this service come first, in full. Any remaining slots are filled with other
  // projects as compact portfolio pointers, so one set of three does not repeat in full on every page.
  const matched = projects.filter((p) => p.service === s.name);
  const work = [...matched, ...projects.filter((p) => p.service !== s.name)].slice(0, 3);
  const matchedSlugs = new Set(matched.map((p) => p.slug));
  const baseFaqs = details?.faqs ?? [
    { q: `What is included in a ${s.name} engagement?`, a: `It covers ${s.offerings.join(", ")}. We agree the exact scope with you before work starts, then build with ${s.tech.slice(0, 3).join(", ")} and the rest of your stack.` },
    { q: `How long does a ${s.name} engagement take?`, a: `It depends on scope. After a short discovery call we turn your ${s.name} goals into a plan with milestones and dates, and report progress every week.` },
    { q: `Who owns the ${s.name} work you deliver?`, a: `You do. The source, configurations, reports and documentation produced during your ${s.name} engagement are yours, assigned on delivery.` },
    { q: `Can you work alongside our in-house team on ${s.name}?`, a: `Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the ${s.name} work with documentation your team can run with.` },
  ];
  // The former /ai page's questions join this service's own (they also go into its FAQ schema).
  const faqs = s.slug === AI_SERVICE_SLUG ? [...baseFaqs, ...aiFaqs] : baseFaqs;

  const heroStats = details?.heroStats ?? serviceHeroStats[s.slug] ?? [
    ["Senior", "Specialists only"],
    ["100%", "Yours to keep"],
    ["Weekly", "Progress updates"],
    ["24h", "Response time"],
  ];

  const schema = buildServicePageSchema(s, faqs, details?.offeringsDescriptions);

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: s.name }]}
        eyebrow={s.category}
        title={[s.name, <span key="s" className="text-primary">services</span>]}
        text={serviceIntros[s.slug] ?? `${s.short} Our senior-led engineering teams cover strategy, UX design and cloud architecture.`}
        actions={
          <>
            <Button>Get a free quote</Button>
            <Button variant="outline" href="/portfolio">View case studies</Button>
          </>
        }
        aside={<SiteImg img={serviceCategoryImage(s.category)} priority className="hidden aspect-[4/3] w-full rounded-3xl border border-line object-cover lg:block" />}
        stats={heroStats}
      />

      <section id="offerings" className="sec scroll-mt-28 bg-black">
        <div className="wrap">
          <SectionHead
            title={["What's included"]}
            text={s.short}
            action={SERVICE_CROSS_LINK[s.slug] ? <Button variant="ghost" href={SERVICE_CROSS_LINK[s.slug].href}>{SERVICE_CROSS_LINK[s.slug].label}</Button> : undefined}
          />
          <div className="mt-14">
            <CardGrid
              items={s.offerings.map((o) => ({
                title: o,
                text: details?.offeringsDescriptions?.[o] ?? s.offeringText[o],
              }))}
            />
          </div>
        </div>
      </section>

      {details?.receive && (
        <section className="sec bg-black">
          <div className="wrap">
            <SectionHead title={["Who it suits, and", "what you receive"]} text={details.whoItSuits} />
            <div className="mt-14">
              <CardGrid cols={2} items={details.receive} />
            </div>
          </div>
        </section>
      )}

      {s.slug === AI_SERVICE_SLUG && <AiOverview />}

      {SERVICE_GUIDES[s.slug] && (
        <section className="sec bg-black">
          <div className="wrap">
            <SectionHead title={["Guides to launching", "your own app"]} text="How ride-hailing and food delivery apps work, shown on our own apps." />
            <div className="mt-14">
              <CardGrid cols={2} items={SERVICE_GUIDES[s.slug]} />
            </div>
          </div>
        </section>
      )}

      {SERVICE_POSTS[s.slug] && <RelatedInsights slugs={SERVICE_POSTS[s.slug]} className="bg-black" />}

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Why choose Konsilience"]} text="What makes our teams different." />
          <div className="mt-14">
            <CardGrid cols={4} items={whyUs} />
          </div>
        </div>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Our process"]} />
          <div className="mt-14">
            <ProcessSteps steps={deliveryProcess} />
          </div>
        </div>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Tools & technologies"]} />
          <div className="mt-12">
            <Chips items={s.tech} />
          </div>
        </div>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={[matched.length ? "Related work" : "From our portfolio"]} action={<Button variant="ghost" href="/portfolio">All case studies</Button>} />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {work.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard p={p} compact={!matchedSlugs.has(p.slug)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Engagement models"]} />
          <div className="mt-14">
            <CardGrid items={engagementModels} />
          </div>
        </div>
      </section>

      <Testimonials />

      {related.length > 0 && (
        <section className="sec bg-black">
          <div className="wrap">
            <SectionHead title={["Related services"]} />
            <div className="mt-14">
              <CardGrid items={related.map((r) => ({ icon: r.icon, title: r.name, text: r.short, href: `/services/${r.slug}` }))} />
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Ready to start your ${s.name} project?`} text={`Whether it's ${s.offerings[0]} or the full scope, tell us the goal and we'll send a detailed estimate within 48 hours.`} label="Get a Free Quote" />
      <Faq items={faqs} title={`${s.name} FAQs`} />
    </>
  );
}
