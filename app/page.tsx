import AiSection from "@/components/sections/AiSection";
import Awards from "@/components/sections/Awards";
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
import VideoReviews from "@/components/sections/VideoReviews";
import ContactModal from "@/components/ContactModal";
import { industryList } from "@/lib/catalog";
import { industryImage } from "@/lib/images";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <CaseStudies />
      <GrowthCta />
      <Stats />
      <Awards />
      <AiSection />
      <Testimonials />
      <VideoReviews />
      <Clients />
      <Compliance />
      <StrategyCta />
      <Partners />
      <Industries images={Object.fromEntries(industryList.map((i) => [i.slug, industryImage(i.slug)]))} />
      <Faq />
      <ContactModal />
    </>
  );
}
