import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import Link from "next/link";
import { CardGrid, CtaBand, NumberedRows, SectionHead, Split } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import SiteImg from "@/components/ui/SiteImg";
import { image, ogImage } from "@/lib/images";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { jobs } from "@/lib/catalog";
import { brand, facts, office } from "@/lib/content";
import { siteUrl } from "@/lib/routes";

const TITLE = "Careers | Software, AI & DevOps Jobs";
const DESCRIPTION = "Join Konsilience and build software with a small senior team. See our open roles and how to apply.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/careers` },
  openGraph: { url: `${siteUrl}/careers`, images: [ogImage("/careers")!] },
  twitter: { card: "summary_large_image", title: `${TITLE} | Konsilience`, description: DESCRIPTION, images: [ogImage("/careers")!.url] },
};

const benefits = [
  { icon: "heart", title: "Health & wellbeing", text: "Health cover for you and your family, plus wellness allowances." },
  { icon: "book", title: "Learning budget", text: "Annual budget for courses, certifications and conferences." },
  { icon: "home", title: "Flexible work", text: "Remote, hybrid or in-office: choose what works for you." },
  { icon: "rocket", title: "Career growth", text: "Clear career paths, mentorship and internal mobility across practices." },
  { icon: "spark", title: "AI-first tooling", text: "The latest AI tools and hardware to do your best work." },
  { icon: "users", title: "Great people", text: "Hack days, and offsites." },
];

const hiring = [
  { title: "Apply", text: "Send your CV and a short note. We read every application." },
  { title: "Intro call", text: "A 30-minute chat with our talent team about you and the role." },
  { title: "Skills round", text: "A practical, respectful exercise that reflects real work." },
  { title: "Team interview", text: "Meet the people you'll work with every day." },
  { title: "Offer", text: "Decision within a week, with transparent compensation." },
];

export default function CareersPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Careers", path: "/careers" }]} />
      <PageHero
        crumbs={[{ label: "Careers" }]}
        eyebrow="We're hiring"
        title={["Build what's next", <span key="w" className="text-primary">with us</span>]}
        text={`Join a small, senior, AI-first team building SaaS platforms, apps and AI systems from ${office.city}.`}
        actions={<Button href="#openings">View open roles</Button>}
        aside={<SiteImg img={image("careers")} priority className="hidden aspect-[4/3] w-full rounded-3xl border border-line object-cover lg:block" />}
        stats={[[facts.projectsDone, "Projects done"], [String(facts.industries), "Industries served"], ["AI-first", "Tooling"], ["HQ", `${office.city}, ${office.region}`]]}
      />

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Why Konsilience"]} text="Benefits designed around how you actually live and work." />
          <div className="mt-14">
            <CardGrid items={benefits} />
          </div>
        </div>
      </section>

      <section id="openings" className="sec scroll-mt-24 bg-black">
        <div className="wrap">
          <SectionHead title={["Open positions"]} text={`${jobs.length} roles open right now.`} />
          <div className="mt-12 border-t border-line">
            {jobs.map((j, i) => (
              <Reveal key={j.slug} delay={i * 60} variant="fade">
                <Link href={`/careers/${j.slug}`} className="group grid items-center gap-4 border-b border-line py-7 md:grid-cols-[1.4fr_1fr_1fr_auto]">
                  <div>
                    <h3 className="subtitle transition-colors group-hover:text-primary">{j.title}</h3>
                    <p className="text-sm text-muted">{j.team}</p>
                  </div>
                  <span className="flex items-center gap-2 text-sm text-white/80"><Icon name="pin" className="size-4" /> {j.location}</span>
                  <span className="flex items-center gap-2 text-sm text-white/80"><Icon name="briefcase" className="size-4" /> {j.type} · {j.exp}</span>
                  <span className="grid size-11 place-items-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary">
                    <Icon name="upRight" className="size-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black pb-4">
        <div className="wrap">
          <Link href="/academy" className="group flex flex-col gap-4 rounded-3xl border border-line p-8 transition-colors hover:border-primary sm:flex-row sm:items-center sm:justify-between">
            <span>
              <span className="subtitle block">Still learning? Start at our Academy.</span>
              <span className="mt-1 block text-sm text-muted">Learners who do well in a Konsilience Academy batch are first in line for our internships and junior roles.</span>
            </span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary">
              <Icon name="upRight" className="size-4" />
            </span>
          </Link>
        </div>
      </section>

      <section className="sec bg-black">
        <Split title={["Our hiring", "process"]} text="Fast, fair and transparent. Most processes finish within two weeks.">
          <NumberedRows items={hiring} />
        </Split>
      </section>

      <CtaBand title="Don't see the right role?" text="Send us your CV anyway. We're always meeting great people." label="Send Your CV" href={`mailto:${brand.email}?subject=Job%20application`} />
    </>
  );
}
