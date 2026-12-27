import type { Metadata } from "next";
import AcademyBand from "@/components/sections/AcademyBand";
import AiSection from "@/components/sections/AiSection";
import FindUs from "@/components/sections/FindUs";
import CaseStudies from "@/components/sections/CaseStudies";
import Clients from "@/components/sections/Clients";
import Compliance from "@/components/sections/Compliance";
import Faq from "@/components/sections/Faq";
import GrowthCta from "@/components/sections/GrowthCta";
import Hero from "@/components/sections/Hero";
import Industries from "@/components/sections/Industries";
import Partners from "@/components/sections/Partners";
import Services from "@/components/sections/Services";
import Stats from "@/components/sections/Stats";
import StrategyCta from "@/components/sections/StrategyCta";
import Testimonials from "@/components/sections/Testimonials";
import ContactModal from "@/components/ContactModal";
import { LatestInsights } from "@/components/page/BlogPosts";
import JsonLd from "@/components/JsonLd";
import { industryList } from "@/lib/catalog";
import { industryImage } from "@/lib/images";
import { siteUrl } from "@/lib/routes";
import { hubHreflangLanguages } from "@/lib/regionalServiceData";
import { getTrasysSchema } from "@/lib/schema";

// Set here, not in the root layout, so other routes don't inherit the homepage canonical.
// languages mirrors each hub's own hreflang block (which already points its x-default back here),
// so the homepage <-> /ae, /us, /sa, etc. reciprocal links are complete in both directions.
// Refreshed every 5 minutes, like /blog, so new posts reach the "Latest insights" section.
export const revalidate = 300;

export const metadata: Metadata = { alternates: { canonical: siteUrl, languages: hubHreflangLanguages(siteUrl) } };

export default function Home() {
  return (
    <>
      {/* The AI section features Trasys AI, so its SoftwareApplication goes on this page only (not site-wide). */}
      <JsonLd data={[getTrasysSchema()]} />
      <Hero />
      <Services />
      <CaseStudies />
      <AcademyBand />
      <GrowthCta />
      <Stats />
      <FindUs />
      <AiSection />
      <Testimonials />
      <Clients />
      <Compliance />
      <StrategyCta />
      <Partners />
      <Industries images={Object.fromEntries(industryList.map((i) => [i.slug, industryImage(i.slug)]))} />
      <LatestInsights />
      <Faq />
      <ContactModal />
    </>
  );
}
