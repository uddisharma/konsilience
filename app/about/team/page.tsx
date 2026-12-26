import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { CtaBand, NumberedRows, SectionHead, Split } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import { RoleCard } from "@/components/page/People";
import Button from "@/components/ui/Button";
import { team, teamSize } from "@/lib/catalog";
import { brand, facts, office } from "@/lib/content";
import { pageOpenGraph } from "@/lib/og";
import { siteUrl } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Our Team | Senior Engineers & AI Specialists",
  description: `Meet the senior engineers, designers and AI specialists behind ${brand.name}, the team building SaaS platforms, mobile apps and AI agents for clients.`,
  alternates: { canonical: `${siteUrl}/about/team` },
  openGraph: pageOpenGraph({ path: "/about/team", title: `Our Team | Senior Engineers & AI Specialists | ${brand.name}`, description: `Meet the senior engineers, designers and AI specialists behind ${brand.name}, the team building SaaS platforms, mobile apps and AI agents for clients.` }),
};

const why = [
  { title: "You talk to the builders", text: "No account managers in the middle. The engineers and designers on your project join your calls." },
  { title: "Senior by default", text: "A small team means everyone is hands-on and experienced. There are no juniors learning on your budget." },
  { title: "AI in every workflow", text: "We use AI coding, testing and research tools daily, so a lean team ships like a bigger one." },
  { title: "One team, every discipline", text: "Strategy, design, engineering, AI and QA sit together, so nothing gets lost in handoffs." },
];

export default function TeamPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "About Us", path: "/about" }, { name: "Our Team", path: "/about/team" }]} />
      <PageHero
        crumbs={[{ label: "About", href: "/about" }, { label: "Our Team" }]}
        eyebrow="Our people"
        title={["Small team.", <span key="b" className="text-primary">Big output.</span>]}
        text={`${brand.name} is an AI-first team of ${teamSize} engineers, designers and product people based in ${office.city}, ${office.region}.`}
        actions={<Button href="/careers">Join the team</Button>}
        stats={[[String(brand.teamSince), "Team since"], [facts.projectsDone, "Projects done"], [String(facts.industries), "Industries served"], [String(teamSize), "Team members"]]}
      />
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Who builds", "your product"]} text="Every project gets a dedicated squad drawn from these roles." />
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((t, i) => (
              <RoleCard key={t.role} {...t} i={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="sec bg-black">
        <Split title={["Why a small", "team works"]}>
          <NumberedRows items={why} />
        </Split>
      </section>
      <CtaBand title="Want to build with us?" text="We're growing carefully and always happy to meet talented people." label="See Open Roles" href="/careers" />
    </>
  );
}
