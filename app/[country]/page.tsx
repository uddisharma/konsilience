import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteUrl } from "@/lib/routes";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from "@/lib/og";
import { brand } from "@/lib/content";
import { CONTENT_UPDATED } from "@/site.config";
import {
  getCountryHub,
  getAllCountryCodes,
  getServicesForCountry,
  hubHreflangLanguages,
} from "@/lib/regionalServiceData";
import { locationsList } from "@/lib/locationData";
import { buildCountryHubSchema } from "@/lib/schema";
import FaqList from "@/components/FaqList";

// Country hub code -> the matching location entry's slug. The hub page now renders that entry's rich
// sections, so the former location overview pages 301 here (see next.config) without losing content.
const HUB_LOCATION_SLUG: Record<string, string> = {
  ae: "uae",
  us: "usa",
  uk: "uk",
  ca: "canada",
  au: "australia",
  de: "germany",
  sa: "saudi-arabia",
};
import JsonLd from "@/components/JsonLd";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";

type PageProps = {
  params: Promise<{ country: string }>;
};

export async function generateStaticParams() {
  return getAllCountryCodes().map((code) => ({ country: code }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country } = await params;
  const hub = getCountryHub(country);
  if (!hub) return {};

  const url = `${siteUrl}/${hub.code}`;
  const image = `${siteUrl}/og-image.jpg`;

  return {
    title: { absolute: hub.metaTitle },
    description: hub.metaDescription,
    keywords: [
      `Software development company ${hub.name}`,
      `Mobile app development ${hub.primaryCity}`,
      `Outsource software development to India from ${hub.name}`,
      `Hire software developers ${hub.name}`,
      "Konsilience",
    ],
    alternates: { canonical: url, languages: hubHreflangLanguages(siteUrl) },
    openGraph: {
      title: hub.metaTitle,
      description: hub.metaDescription,
      url,
      type: "website",
      siteName: brand.name,
      locale: "en_US",
      images: [{ url: image, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: hub.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: hub.metaTitle,
      description: hub.metaDescription,
      images: [image],
    },
  };
}

type DetailItem = { title: string; text: string };

// Titled card grids for a location entry's detail lists. Empty lists are skipped.
function DetailGroups({ groups }: { readonly groups: readonly (readonly [string, readonly DetailItem[]])[] }) {
  return groups.map(([heading, items]) =>
    items.length ? (
      <div key={heading} className="mb-14 last:mb-0">
        <h3 className="text-sm text-white/60 font-mono mb-6">{heading}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {items.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 50}>
              <div className="p-7 rounded-2xl border border-line bg-surface/40 h-full">
                <h4 className="text-base font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-sm text-white/65 leading-relaxed">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    ) : null,
  );
}

export default async function CountryHubPage({ params }: PageProps) {
  const { country } = await params;
  const hub = getCountryHub(country);
  if (!hub) notFound();

  const services = getServicesForCountry(hub.code);
  const schemas = buildCountryHubSchema(hub);
  // Rich country content merged in from the former /locations/<slug> page.
  const loc = locationsList.find((l) => l.slug === HUB_LOCATION_SLUG[hub.code]);
  // /ae also absorbed the old Dubai page, so show its text and FAQs as a Dubai section too.
  const dubai = hub.code === "ae" ? locationsList.find((l) => l.slug === "dubai") : undefined;
  // FAQs carried over from the former location page(s); duplicate questions merged (case-insensitive).
  const faqs = [...(loc?.faqs ?? []), ...(dubai?.faqs ?? [])].filter(
    (f, i, arr) => arr.findIndex((x) => x.q.trim().toLowerCase() === f.q.trim().toLowerCase()) === i,
  );

  return (
    <>
      <JsonLd data={schemas} />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28 border-b border-line bg-black">

        <Container className="relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Country Flag & Eyebrow */}
            <Reveal variant="fade">
              <div className="inline-flex items-center gap-2.5 text-sm text-white/70 mb-8">
                <span className="text-xl">{hub.flag}</span>
                <span>{hub.name} regional technology hub</span>
                <span className="text-white/60 font-mono">{hub.primaryCity}</span>
              </div>
            </Reveal>

            {/* Headline — movement-only entrance (no opacity gate) so the LCP text paints immediately */}
            <h1 className="anim-hero-text text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 leading-[1.15]">
              {hub.heroHeadline}
            </h1>

            {/* Subhead — LCP element on hub pages; keep it out of opacity:0 Reveal */}
            <p className="anim-hero-text text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-6 leading-relaxed" style={{ animationDelay: "80ms" }}>
              {hub.heroSubheadline}
            </p>

            {/* Byline: written/maintained-by + last-updated, for human trust and AI-citation signals */}
            <p className="anim-hero-text text-xs text-white/45 mb-10" style={{ animationDelay: "100ms" }}>
              Written by the {brand.name} Engineering team · Last updated {CONTENT_UPDATED}
            </p>

            {/* CTA */}
            <Reveal delay={180}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary/90 active:scale-[0.98] transition-colors"
                >
                  <span>Book a consultation for {hub.name}</span>
                  <Icon name="arrow" className="w-4 h-4" />
                </Link>
                <Link
                  href="/locations"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/15 bg-white/5 text-white/80 font-medium text-base hover:bg-white/10 hover:text-white transition-colors"
                >
                  <span>View all global locations</span>
                </Link>
              </div>
            </Reveal>

            {/* Hub Highlights Bar */}
            <Reveal delay={240}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-2xl border border-line bg-surface/50 text-left">
                <div className="p-3">
                  <div className="text-sm font-mono text-white/60 mb-1">
                    Timezone alignment
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {hub.timezoneNote}
                  </div>
                </div>
                <div className="p-3 border-t md:border-t-0 md:border-l border-line">
                  <div className="text-sm font-mono text-white/60 mb-1">
                    Offshore economics
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {hub.costAdvantage}
                  </div>
                </div>
                <div className="p-3 border-t md:border-t-0 md:border-l border-line">
                  <div className="text-sm font-mono text-white/60 mb-1">
                    Compliance
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {hub.complianceNote}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Available Services in this Country */}
      <Section className="border-b border-line bg-black">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-sm text-white/60 font-mono">
              Services for your region
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mt-2">
              Engineering services available in {hub.name}
            </h2>
            <p className="text-sm md:text-base text-white/60 mt-3">
              Pick a service to see its rates, local compliance standards, and deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <Reveal key={svc.serviceSlug} delay={idx * 60}>
                <div className="relative">
                  {svc.arabic && (
                    <Link
                      href={`/${svc.countryCode}/${svc.serviceSlug}/ar`}
                      className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 rounded-full border-2 border-primary bg-primary px-3 py-1 text-xs font-semibold text-white shadow-lg hover:bg-primary/80"
                      title="اقرأ هذه الصفحة بالعربية"
                    >
                      <Icon name="globe" className="size-3" />
                      AR
                    </Link>
                  )}
                  <Link
                    href={`/${svc.countryCode}/${svc.serviceSlug}`}
                    className="p-8 rounded-2xl border border-line bg-surface/30 hover:border-primary/50 hover:bg-surface/70 transition-colors group flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-line text-xs font-mono text-primary mb-5">
                        <span>{svc.serviceType.toUpperCase()}</span>
                      </div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors mb-3">
                      {svc.h1}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed mb-6">
                      {svc.tagline}
                    </p>
                  </div>

                  <div>
                    <div className="p-4 rounded-xl bg-black/40 border border-line mb-6 flex items-center justify-between text-xs">
                      <span className="text-white/50">Offshore rate:</span>
                      <span className="text-white font-semibold font-mono">
                        {svc.rateComparison.konsilienceRate}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-line text-sm font-semibold text-primary group-hover:text-white transition-colors">
                      <span>View full service details</span>
                      <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Regional Ecosystem & Integration Highlights */}
      <Section className="border-b border-line bg-surface/10">
        <Container>
          <div className="max-w-3xl mx-auto mb-14 text-center">
            <span className="text-sm text-white/60 font-mono">
              Local knowledge
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mt-2">
              Why global enterprises choose Konsilience for {hub.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {hub.regionalHighlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 60}>
                <div className="p-8 rounded-2xl border border-line bg-surface/40 hover:border-primary/40 transition-colors h-full">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-semibold text-sm mb-5">
                    <Icon name="check" className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Country-specific context for hubs with no legacy /locations entry (optional, long-form) */}
      {hub.regionalContext && (
        <Section className="border-b border-line bg-black">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-6">
                {hub.regionalContext.title}
              </h2>
              <div className="space-y-4 text-sm md:text-base text-white/70 leading-relaxed">
                {hub.regionalContext.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* FAQs for hubs with no legacy /locations entry */}
      {hub.faqs && hub.faqs.length > 0 && (
        <Section className="border-b border-line bg-black">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-8">Frequently asked questions</h2>
              <FaqList items={hub.faqs} />
            </div>
          </Container>
        </Section>
      )}

      {/* Rich country content (merged from the former /locations/<slug> page) */}
      {loc && (
        <Section className="border-b border-line bg-black">
          <Container>
            <div className="max-w-3xl mx-auto mb-14">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">{loc.whyOutsourceTitle}</h2>
              <p className="mt-5 text-base text-white/70 leading-relaxed">{loc.whyOutsourceText}</p>
            </div>
            <DetailGroups
              groups={[
                ["Why teams here outsource to Konsilience", loc.outsourcingPoints],
                ["Local compliance we build to", loc.localCompliance],
                ["Local integrations we ship", loc.localIntegrations],
              ]}
            />
          </Container>
        </Section>
      )}

      {/* Dubai section — /ae also absorbed the former Dubai overview page */}
      {dubai && (
        <Section className="border-b border-line bg-black">
          <Container>
            <div className="max-w-3xl mx-auto mb-14">
              <span className="text-sm text-white/60 font-mono">Dubai</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mt-2">{dubai.whyOutsourceTitle}</h2>
              <p className="mt-5 text-base text-white/70 leading-relaxed">{dubai.whyOutsourceText}</p>
            </div>
            <DetailGroups
              groups={[
                ["Why Dubai teams outsource to Konsilience", dubai.outsourcingPoints],
                ["Dubai compliance we build to", dubai.localCompliance],
                ["Dubai integrations we ship", dubai.localIntegrations],
              ]}
            />
          </Container>
        </Section>
      )}

      {/* FAQs carried over from the former location page(s) */}
      {faqs.length > 0 && (
        <Section className="border-b border-line bg-black">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-8">Frequently asked questions</h2>
              <FaqList items={faqs} />
            </div>
          </Container>
        </Section>
      )}

      {/* Bottom Conversion CTA */}
      <Section className="relative overflow-hidden border-t border-line bg-surface/40 py-20 md:py-28 text-center">
        <Container className="relative">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block font-mono text-sm text-white/60 mb-6">
              Accelerate delivery
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight mb-6 leading-tight">
              Ready to build for {hub.name}?
            </h2>
            <p className="text-base md:text-lg text-white/70 max-w-xl mx-auto mb-10 leading-relaxed">
              Book a confidential discovery session with our senior solutions team for your {hub.name} project, covering {hub.primaryCity} delivery, local compliance and timezone overlap. You get a detailed architectural roadmap within 48 hours.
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
                href="/locations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/20 bg-white/5 text-white/80 font-medium text-base hover:bg-white/10 transition-colors"
              >
                <span>Browse all locations</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
