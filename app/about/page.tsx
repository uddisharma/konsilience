import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { CardGrid, CtaBand, NumberedRows, SectionHead, Split } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import { RoleCard } from "@/components/page/People";
import Clients from "@/components/sections/Clients";
import Recognition from "@/components/sections/Recognition";
import Stats from "@/components/sections/Stats";
import SiteImg from "@/components/ui/SiteImg";
import { image, ogImage } from "@/lib/images";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { team, teamSize } from "@/lib/catalog";
import { brand, facts, office } from "@/lib/content";
import { siteUrl } from "@/lib/routes";

const TITLE = "About Us | AI-First Engineering Studio";
const DESCRIPTION = `${brand.name} is an AI-first product studio from ${office.city}: a senior team building SaaS platforms, apps and AI systems.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: { url: `${siteUrl}/about`, images: [ogImage("/about")!] },
  twitter: { card: "summary_large_image", title: `${TITLE} | Konsilience`, description: DESCRIPTION, images: [ogImage("/about")!.url] },
};

const values = [
  { title: "Many disciplines, one outcome", text: "Consilience means knowledge converging. Strategy, design, engineering and AI work as one team on one goal." },
  { title: "Engineering over theatre", text: "We ship working software early and often. Demos over decks, measurable results over promises." },
  { title: "Radical transparency", text: "Open roadmaps, honest estimates and weekly demos. You always know where your product stands." },
  { title: "Security by default", text: "Privacy, compliance and security are designed in from day one." },
  { title: "Small team, senior talent", text: "You work directly with the people who build your product. No layers, no handoffs, no juniors learning on your budget." },
];

// Journey. Only the first year (team formed, first project) is confirmed; the middle steps are ordered, not dated.
// Delay between timeline cards as they animate in.
const TIMELINE_STAGGER_MS = 90;

const timeline = [
  { year: String(brand.teamSince), title: "Team formed, first project shipped", text: "Started with one goal: build products the right way." },
  { year: "Step 2", title: "First platform shipped", text: "Delivered our first SaaS build end to end, from discovery to launch." },
  { year: "Step 3", title: `${brand.product.name} launched`, text: "Our own AI observability platform for teams running LLMs in production." },
  { year: String(new Date().getFullYear()), title: `${facts.projectsDone} projects done`, text: `Support, legal, HR, real estate, healthcare and more, across ${facts.industries} industries.` },
  { year: "Next", title: "What's next", text: "Growing the team carefully and taking on new clients." },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "About Us", path: "/about" }]} />
      <PageHero
        crumbs={[{ label: "About Us" }]}
        eyebrow="About Konsilience"
        title={["A young studio", "with a proven", <span key="p" className="text-primary">portfolio</span>]}
        text={`${brand.name} is an AI-first product studio in ${office.city}, ${office.region}. Our senior team brings strategy, design, engineering and AI together to build products that last.`}
        actions={
          <>
            <Button>Work with us</Button>
            <Button variant="outline" href="/careers">Join our team</Button>
          </>
        }
        stats={[[String(brand.teamSince), "Team since"], [facts.projectsDone, "Projects done"], [String(facts.industries), "Industries served"], [String(facts.technologies) + "+", "Technologies"]]}
      />

      <section className="sec bg-black">
        <Split title={["Our story"]} text="Why we started, and the idea behind our name.">
          <div className="flex flex-col gap-8">
            <Reveal>
              <p className="subtitle !font-normal text-white/85">
                <b className="font-bold text-white">Consilience</b> is the principle that knowledge from different fields converges to explain
                the world better. We built {brand.name} around that idea: digital products come out better when strategy, human-centred
                design, rigorous engineering and applied AI people work on one team.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="fs-base font-medium text-muted">
                We started in {brand.teamSince} and have grown into a team of {teamSize} engineers, designers and AI specialists that has shipped {facts.projectsDone} projects across{" "}
                {facts.industries} industries. We work with startups and growing businesses that want senior talent, AI-first delivery and
                direct access to the people building their product.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <SiteImg img={image("about")} className="aspect-[16/9] w-full rounded-3xl border border-line object-cover" />
            </Reveal>
          </div>
        </Split>
      </section>

      <section className="sec bg-black pt-0">
        <div className="wrap">
          <CardGrid
            cols={2}
            items={[
              { icon: "target", title: "Our mission", text: "To help founders and growing teams build secure software, with strategy, design, engineering and AI in one team." },
              { icon: "globe", title: "Our vision", text: "To become the AI-first product partner that founders call first, known for quality, speed and honesty." },
            ]}
          />
        </div>
      </section>

      <section className="sec bg-black">
        <Split title={["What we", "stand for"]} text="The principles that guide how we hire, build and partner.">
          <NumberedRows items={values} />
        </Split>
      </section>

      <section className="sec overflow-hidden bg-black">
        <div className="wrap">
          <SectionHead title={["Our history"]} text="Early days, and we're just getting started." />
        </div>
        <div className="wrap mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * TIMELINE_STAGGER_MS}>
              <div className="group relative h-full rounded-3xl border border-line bg-card p-6 transition-colors hover:border-primary">
                <p className="font-condensed text-5xl font-medium text-primary">{t.year}</p>
                <p className="subtitle mt-6">{t.title}</p>
                <p className="fs-para mt-2 font-medium text-muted">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Stats />
      <Recognition />

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead
            title={["Who builds", "your product"]}
            text="A dedicated senior team with every discipline you need to ship."
            action={<Button variant="ghost" href="/about/team">View full team</Button>}
          />
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((t, i) => (
              <RoleCard key={t.role} {...t} i={i} />
            ))}
          </div>
        </div>
      </section>

      <Clients />
      <CtaBand title="Let's build something that lasts." text="Tell us about your idea. A senior engineer will get back to you within one business day." />
    </>
  );
}
