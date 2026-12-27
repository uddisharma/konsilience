import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Inline from "@/components/blog/Inline";
import { projects } from "@/lib/catalog";
import { regionalGuides } from "@/lib/guides";
import { siteUrl } from "@/lib/routes";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from "@/lib/og";
import { brand } from "@/lib/content";
import { CONTENT_UPDATED } from "@/site.config";
import {
  getRegionalService,
  getAllRegionalServiceParams,
  getCountryHub,
  getServicesForCountry,
  serviceHreflangLanguages,
  withOwnArabicAlternate,
} from "@/lib/regionalServiceData";
import { buildRegionalServiceSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";
import FaqList from "@/components/FaqList";
import Reveal from "@/components/ui/Reveal";

type PageProps = {
  params: Promise<{ country: string; service: string }>;
};

export async function generateStaticParams() {
  return getAllRegionalServiceParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country, service } = await params;
  const data = getRegionalService(country, service);
  if (!data) return {};

  const url = `${siteUrl}/${data.countryCode}/${data.serviceSlug}`;
  const image = `${siteUrl}/og-image.jpg`;

  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    keywords: [
      data.h1,
      `${data.serviceType === "mobile-app" ? "Mobile app development" : "Software development"} ${data.countryName}`,
      `App developers ${data.cityName || data.countryName}`,
      `Outsource software development to India from ${data.countryName}`,
      `Hire dedicated developers ${data.cityName || data.countryName}`,
      "Konsilience",
    ],
    alternates: { canonical: url, languages: withOwnArabicAlternate(data, serviceHreflangLanguages(data.serviceType, siteUrl), siteUrl) },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url,
      type: "website",
      siteName: brand.name,
      locale: "en_US",
      images: [{ url: image, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: data.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDescription,
      images: [image],
    },
  };
}

export default async function RegionalServicePage({ params }: PageProps) {
  const { country, service } = await params;
  const data = getRegionalService(country, service);
  if (!data) notFound();
  // Only case studies that still exist: the ones for products that are not ours were removed.
  const shownCases = data.caseStudies.filter((cs) => projects.some((p) => p.slug === cs.slug));
  const guides = regionalGuides(country, service);

  const countryHub = getCountryHub(country);
  const otherServices = getServicesForCountry(country).filter(
    (s) => s.serviceSlug !== data.serviceSlug
  );
  const schemas = buildRegionalServiceSchema(data);

  return (
    <>
      <JsonLd data={schemas} />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28 border-b border-line bg-black">

        <Container className="relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Country Flag & Eyebrow Badge */}
            <Reveal variant="fade">
              <div className="inline-flex items-center gap-2.5 text-sm text-white/70 mb-8">
                <span className="text-base">{countryHub?.flag || "🌐"}</span>
                <span>{data.eyebrow}</span>
                <span className="text-white/60 font-mono">{data.complianceBadge}</span>
              </div>
            </Reveal>

            {/* Arabic version switcher — real, crawlable link (not just hreflang metadata), so the
                Arabic page is reachable from this page and not an orphan. */}
            {data.arabic && (
              <div className="mb-6">
                <Link
                  href={`/${data.countryCode}/${data.serviceSlug}/ar`}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-primary/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary hover:text-white"
                >
                  <Icon name="globe" className="size-4" />
                  <span>اقرأ هذه الصفحة بالعربية</span>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">AR</span>
                </Link>
              </div>
            )}

            {/* Main Page H1 */}
            <Reveal delay={60}>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 leading-[1.15]">
                {data.h1}
              </h1>
            </Reveal>

            {/* Tagline / Subhead */}
            <Reveal delay={120}>
              <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-6 leading-relaxed">
                {data.tagline}
              </p>
            </Reveal>

            {/* Byline: written/maintained-by + last-updated, for human trust and AI-citation signals */}
            <Reveal delay={150}>
              <p className="text-xs text-white/45 mb-10">
                Written by the {brand.name} Engineering team · Last updated {CONTENT_UPDATED}
              </p>
            </Reveal>

            {/* CTA Buttons */}
            <Reveal delay={180}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary/90 active:scale-[0.98] transition-colors"
                >
                  <span>Book a regional discovery call</span>
                  <Icon name="arrow" className="w-4 h-4" />
                </Link>
                <Link
                  href={`/${data.countryCode}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/15 bg-white/5 text-white/80 font-medium text-base hover:bg-white/10 hover:text-white transition-colors"
                >
                  <span>Explore {data.countryName} Hub</span>
                  <Icon name="external-link" className="w-4 h-4 text-white/40" />
                </Link>
              </div>
            </Reveal>

            {/* Hero Key Stats */}
            <Reveal delay={240}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl border border-line bg-surface/50">
                {data.heroStats.map(([stat, label]) => (
                  <div key={label} className="text-center p-3">
                    <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-1">
                      {stat}
                    </div>
                    <div className="text-xs sm:text-sm text-white/60 font-medium">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Cost & Delivery Comparison vs Local Agencies */}
      <Section className="border-b border-line bg-black">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-sm text-white/60 font-mono">
                Transparent economics
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mt-2">
                Offshore advantage vs local {data.cityName || data.countryName} agencies
              </h2>
              <p className="text-sm md:text-base text-white/60 mt-3 max-w-xl mx-auto">
                Direct access to senior engineers without boutique agency markups or local recruitment overhead.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {/* Local Agency Card */}
              <div className="p-8 rounded-2xl border border-line bg-surface/30 flex flex-col justify-between">
                <div>
                  <div className="text-sm font-mono text-white/50 mb-2">
                    Boutique local agency
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    {data.cityName || data.countryName} local studio
                  </h3>
                  <div className="text-3xl font-semibold text-white/80 mb-2">
                    {data.rateComparison.localAgencyRate}
                  </div>
                  <p className="text-xs text-white/50 mb-6">
                    High physical office overhead, account manager layers, and frequent junior subcontracting.
                  </p>
                </div>
                <ul className="space-y-3 text-xs text-white/60 pt-4 border-t border-line">
                  {(data.rateComparison.localAgencyCons ?? [
                    "High minimum project commitments",
                    "Subcontracted offshore execution",
                    "Slow 3-6 month delivery cycles",
                  ]).map((con) => (
                    <li key={con} className="flex items-center gap-2">
                      <Icon name="x" className="w-4 h-4 text-red-400" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Konsilience Offshore Card (Highlighted) */}
              <div className="p-8 rounded-2xl border-2 border-primary bg-primary/10 relative flex flex-col justify-between shadow-2xl shadow-primary/20 scale-[1.02]">
                <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-primary text-white text-xs font-medium shadow">
                  Lower cost
                </div>
                <div>
                  <div className="text-sm font-mono text-white/70 mb-2">
                    Konsilience offshore model
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Dedicated senior engineers
                  </h3>
                  <div className="text-3xl font-semibold text-white mb-2">
                    {data.rateComparison.konsilienceRate}
                  </div>
                  <p className="text-xs text-white/70 mb-6">
                    Senior full-stack architects (8+ yrs exp) working on your timezone with zero middleman markup.
                  </p>
                </div>
                <ul className="space-y-3 text-xs text-white/80 pt-4 border-t border-primary/30">
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="w-4 h-4 text-primary" />
                    <span>{data.rateComparison.turnaround}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="w-4 h-4 text-primary" />
                    <span>Direct Slack sync & daily standups</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="w-4 h-4 text-primary" />
                    <span>IP &amp; source code ownership, assigned to you</span>
                  </li>
                </ul>
              </div>

              {/* Timezone & Delivery Card */}
              <div className="p-8 rounded-2xl border border-line bg-surface/30 flex flex-col justify-between">
                <div>
                  <div className="text-sm font-mono text-white/50 mb-2">
                    Timezone & collaboration
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Shared working hours
                  </h3>
                  <div className="text-3xl font-semibold text-white/80 mb-2">
                    {countryHub?.timezoneNote.split("•")[0] || "Live Sync"}
                  </div>
                  <p className="text-xs text-white/50 mb-6">
                    {countryHub?.timezoneNote || "Guaranteed daily overlapping working hours with your core product team."}
                  </p>
                </div>
                <ul className="space-y-3 text-xs text-white/60 pt-4 border-t border-line">
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="w-4 h-4 text-primary" />
                    <span>Daily video standups & sprint reviews</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="w-4 h-4 text-primary" />
                    <span>Direct Jira & GitHub pull requests</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="w-4 h-4 text-primary" />
                    <span>English-fluent senior tech leads</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Country-specific context (optional, long-form) */}
      {data.regionalContext && (
        <Section className="border-b border-line bg-black">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-6">
                {data.regionalContext.title}
              </h2>
              <div className="space-y-4 text-sm md:text-base text-white/70 leading-relaxed">
                {data.regionalContext.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Deep-dive sections (vertical pages: fintech, healthcare) */}
      {data.deepDive && data.deepDive.length > 0 && (
        <Section className="border-b border-line bg-surface/10">
          <Container>
            <div className="max-w-3xl mx-auto space-y-12">
              {data.deepDive.map((sec, i) => (
                <div key={i}>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-5">{sec.heading}</h2>
                  <div className="space-y-4 text-sm md:text-base text-white/70 leading-relaxed">
                    {sec.body.map((para, j) => (
                      <p key={j}>{para}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Why Choose Us */}
      <Section className="border-b border-line bg-surface/20">
        <Container>
          <div className="max-w-3xl mb-12">
            <span className="text-sm text-white/60 font-mono">
              Strategic advantages
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mt-2">
              {data.whyChooseUsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.whyChooseUsPoints.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 60}>
                <div className="p-8 rounded-2xl border border-line bg-surface/40 hover:border-primary/40 transition-colors h-full">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-semibold text-sm mb-5">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed">
                    <Inline text={item.text} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Core Deliverables */}
      <Section className="border-b border-line bg-black">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm text-white/60 font-mono">
              Scope of engineering
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mt-2">
              {data.deliverablesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.deliverables.map((d, idx) => (
              <Reveal key={d.title} delay={idx * 50}>
                <div className="p-8 rounded-2xl border border-line bg-surface/30 hover:border-white/20 transition-colors group h-full">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-6">
                    <Icon name={d.icon || "code"} className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-primary transition-colors">
                    {d.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {d.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Local Integrations & Compliance */}
      <Section className="border-b border-line bg-surface/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Local Integrations */}
            <div>
              <span className="text-sm text-white/60 font-mono">
                Local integrations
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2 mb-6">
                Native {data.cityName || data.countryName} tech & payment integrations
              </h2>
              <div className="space-y-4">
                {data.localIntegrations.map((integ) => (
                  <div
                    key={integ.title}
                    className="p-5 rounded-xl border border-line bg-surface/40 flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                      <Icon name="check" className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">
                        {integ.title}
                      </h4>
                      <p className="text-xs text-white/60 leading-relaxed">
                        {integ.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Compliance & Standards */}
            <div>
              <span className="text-sm text-white/60 font-mono">
                Compliance
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2 mb-6">
                Security & data privacy standards
              </h2>
              <div className="space-y-4">
                {data.complianceList.map((comp) => (
                  <div
                    key={comp.title}
                    className="p-5 rounded-xl border border-line bg-surface/40 flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shrink-0 mt-0.5">
                      <Icon name="shield-check" className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">
                        {comp.title}
                      </h4>
                      <p className="text-xs text-white/60 leading-relaxed">
                        {comp.desc || comp.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack Chips */}
              <div className="mt-8 pt-8 border-t border-line">
                <div className="text-sm font-mono text-white/50 mb-3">
                  Core technologies deployed
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg border border-line bg-surface/50 text-white/70 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Guides to launching an app like Uber or Talabat */}
      {guides.length > 0 && (
        <Section className="border-b border-line bg-black">
          <Container>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">Guides to launching your own app</h2>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {guides.map((g) => (
                <Link key={g.href} href={g.href} className="group p-8 rounded-2xl border border-line bg-surface/30 hover:border-primary/40 transition-colors">
                  <h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors">{g.title}</h3>
                  <p className="mt-3 text-sm text-white/65 leading-relaxed">{g.text}</p>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Case Studies / Track Record */}
      {shownCases.length > 0 && (
        <Section className="border-b border-line bg-black">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-sm text-white/60 font-mono">
                  How we work
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mt-2">
                  Representative builds
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="mt-4 md:mt-0 text-sm text-primary hover:text-white transition-colors inline-flex items-center gap-1.5 font-medium"
              >
                <span>View full enterprise portfolio</span>
                <Icon name="arrow" className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {shownCases.map((cs) => (
                <div
                  key={cs.slug}
                  className="p-8 rounded-2xl border border-line bg-surface/30 hover:border-primary/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-sm text-white/60 font-mono mb-2">
                      {cs.client}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {cs.title}
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed mb-6">
                      {cs.outcome}
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {cs.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-white/5 border border-line text-[11px] text-white/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/portfolio/${cs.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-white transition-colors"
                    >
                      <span>Read case study</span>
                      <Icon name="arrow" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Other Services in This Country */}
      {otherServices.length > 0 && (
        <Section className="border-b border-line bg-surface/20">
          <Container>
            <div className="max-w-2xl mb-10">
              <span className="text-sm text-white/60 font-mono">
                More in {data.countryName}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2">
                Explore additional digital services for {data.countryName}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {otherServices.map((svc) => (
                <Link
                  key={svc.serviceSlug}
                  href={`/${svc.countryCode}/${svc.serviceSlug}`}
                  className="p-6 rounded-2xl border border-line bg-surface/40 hover:border-primary/50 hover:bg-surface/80 transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <div className="text-sm font-mono text-white/60 mb-2">
                      {svc.serviceType}
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-primary transition-colors mb-2">
                      {svc.h1}
                    </h3>
                    <p className="text-xs text-white/50 line-clamp-3">
                      {svc.tagline}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs font-medium text-white/60 group-hover:text-white">
                    <span>Learn more</span>
                    <Icon name="arrow" className="w-3.5 h-3.5 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Localized FAQ Section */}
      <Section className="border-b border-line bg-black">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-sm text-white/60 font-mono">
                Got questions?
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mt-2">
                Frequently asked questions ({data.cityName || data.countryName})
              </h2>
            </div>

            <FaqList items={data.faqs} />
          </div>
        </Container>
      </Section>

      {/* Bottom Conversion CTA */}
      <Section className="relative overflow-hidden border-t border-line bg-surface/40 py-20 md:py-28 text-center">
        <Container className="relative">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block font-mono text-sm text-white/60 mb-6">
              Ready to accelerate your roadmap?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight mb-6 leading-tight">
              Let&apos;s build your next digital platform for {data.cityName || data.countryName}
            </h2>
            <p className="text-base md:text-lg text-white/70 max-w-xl mx-auto mb-10 leading-relaxed">
              Schedule a confidential technical discovery call with our senior engineering architects. Receive an accurate scope estimate within 48 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary/90 transition-colors"
              >
                <span>Schedule discovery call</span>
                <Icon name="arrow" className="w-4 h-4" />
              </Link>
              <Link
                href={`/${data.countryCode}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/20 bg-white/5 text-white/80 font-medium text-base hover:bg-white/10 transition-colors"
              >
                <span>Back to {data.countryName} Overview</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
