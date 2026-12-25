import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteUrl } from "@/lib/routes";
import { brand } from "@/lib/content";
import { getRegionalService, arabicServiceHreflangLanguages } from "@/lib/regionalServiceData";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

type PageProps = {
  params: Promise<{ country: string; service: string }>;
};

export async function generateStaticParams() {
  // Only the services that have a genuine Arabic translation get this route.
  const { getAllRegionalServiceParams, getRegionalService: get } = await import("@/lib/regionalServiceData");
  return getAllRegionalServiceParams().filter((p) => get(p.country, p.service)?.arabic);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country, service } = await params;
  const data = getRegionalService(country, service);
  if (!data || !data.arabic) return {};
  const ar = data.arabic;
  const url = `${siteUrl}/${data.countryCode}/${data.serviceSlug}/ar`;
  const image = `${siteUrl}/og-image.jpg`;

  return {
    title: { absolute: ar.metaTitle },
    description: ar.metaDescription,
    alternates: { canonical: url, languages: arabicServiceHreflangLanguages(data, siteUrl) },
    openGraph: {
      title: ar.metaTitle,
      description: ar.metaDescription,
      url,
      type: "website",
      siteName: brand.name,
      locale: `ar_${data.countryCode.toUpperCase()}`,
      images: [{ url: image, width: 1200, height: 630, alt: ar.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: ar.metaTitle,
      description: ar.metaDescription,
      images: [image],
    },
  };
}

export default async function ArabicRegionalServicePage({ params }: PageProps) {
  const { country, service } = await params;
  const data = getRegionalService(country, service);
  if (!data || !data.arabic) return notFound();
  const ar = data.arabic;

  const pageUrl = `${siteUrl}/${data.countryCode}/${data.serviceSlug}/ar`;
  const enUrl = `${siteUrl}/${data.countryCode}/${data.serviceSlug}`;

  const schema: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      "name": `${ar.h1} | ${brand.name}`,
      "url": pageUrl,
      "description": ar.metaDescription,
      "inLanguage": "ar",
      "provider": { "@id": `${siteUrl}/#organization` },
      "areaServed": { "@type": "Country", "name": data.countryName },
    },
    buildBreadcrumbSchema([
      { name: "الرئيسية", item: siteUrl },
      { name: ar.h1, item: pageUrl },
    ]),
  ];
  const faqBlock = buildFaqSchema(ar.faqs);
  if (faqBlock) schema.push({ ...faqBlock, inLanguage: "ar" });

  return (
    <>
      <JsonLd data={schema} />

      {/* Arabic (RTL) content. The root <html> stays lang="en" site-wide (single root layout);
          this wrapper carries the real lang/dir attributes for this subtree — the correct
          fallback per seo-hreflang guidance when a full separate root layout isn't in scope. */}
      <div lang="ar" dir="rtl" className="text-right">
        <Section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-primary/5 via-black to-black pt-36 pb-20 md:pt-44 md:pb-28">
          <Container className="relative">
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-white">الرئيسية</Link>
              <span>›</span>
              <Link href={`/${data.countryCode}`} className="hover:text-white">{data.countryName}</Link>
              <span>›</span>
              <span className="text-white">{ar.h1}</span>
            </nav>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-xs font-semibold tracking-wide">
              <span className="size-1.5 rounded-full bg-primary" />
              {ar.eyebrow}
            </span>
            <h1 className="h1 max-w-4xl">{ar.h1}</h1>
            <p className="fs-base mt-6 max-w-2xl leading-relaxed font-medium text-white/80">{ar.tagline}</p>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ar.heroStats.map(([v, l]) => (
                <div key={l} className="rounded-2xl border border-line bg-card p-5">
                  <p className="text-xl font-bold text-primary">{v}</p>
                  <p className="mt-1 text-xs text-white/60">{l}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link href="/contact" className="inline-flex items-center gap-2.5 rounded-xl bg-primary px-8 py-4 font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90">
                تواصل معنا
              </Link>
            </div>
          </Container>
        </Section>

        <Section className="border-b border-line bg-surface/20">
          <Container>
            <h2 className="h2 mb-10">{ar.whyChooseUsTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {ar.whyChooseUsPoints.map((p) => (
                <div key={p.title} className="rounded-3xl border border-line bg-card p-8">
                  <h3 className="mb-3 text-lg font-bold text-white">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-white/70">{p.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section className="border-b border-line bg-black">
          <Container>
            <h2 className="h2 mb-10">{ar.deliverablesTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {ar.deliverables.map((d) => (
                <div key={d.title} className="rounded-3xl border border-line bg-card p-8">
                  <h3 className="mb-3 text-lg font-bold text-white">{d.title}</h3>
                  <p className="text-sm leading-relaxed text-white/70">{d.desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section className="border-b border-line bg-surface/20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                {ar.complianceBadge}
              </span>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {ar.complianceList.map((c) => (
                <div key={c.title} className="rounded-3xl border border-line bg-card p-8">
                  <h3 className="mb-3 text-lg font-bold text-white">{c.title}</h3>
                  <p className="text-sm leading-relaxed text-white/70">{c.desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section className="border-b border-line bg-black">
          <Container>
            <h2 className="h2 mb-10">الأسئلة الشائعة</h2>
            <div className="space-y-4">
              {ar.faqs.map((f) => (
                <details key={f.q} className="rounded-2xl border border-line bg-card p-6">
                  <summary className="cursor-pointer text-lg font-bold text-white">{f.q}</summary>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-10 text-sm text-white/50">
              <Link href={enUrl} className="u-link text-primary">English version / النسخة الإنجليزية</Link>
            </p>
          </Container>
        </Section>
      </div>
    </>
  );
}
