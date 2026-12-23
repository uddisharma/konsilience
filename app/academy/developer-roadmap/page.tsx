import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { ogImage } from "@/lib/images";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema, buildCourseSchema, buildFaqSchema } from "@/lib/schema";
import { AcademyFaq, ClosingBanner, SectionHead } from "../Sections";
import ToolStrip, { type ToolRow } from "../ToolStrip";
import Roadmap, { PlanButton } from "./Roadmap";
import WeekCard from "./WeekCard";
import { faqs, included, months, plans, teaching } from "./data";
import "../academy.css";

const path = "/academy/developer-roadmap";
// With the " | Konsilience" ending from the layout this is 59 characters, short enough not to be cut off in results.
const title = "AI-Native Developer Roadmap: 3 & 6-Month Plan";
// Names the MERN stack that Weeks 5–12 teach, so the snippet matches what students search for. Not shown on the page.
const description =
  "Week-by-week roadmap: 3 months of full-stack MERN (MongoDB, Express, React, Node.js) with DSA, then optional system design, AWS and AI. Live online.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}${path}` },
  // No " | Konsilience" here: share previews already show the site name.
  openGraph: { url: `${siteUrl}${path}`, title, description, images: [ogImage("/academy")!] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("/academy")!.url] },
};

// The tools this course teaches, taken from the weeks in data.ts: change them together.
const TOOL_ROWS: ToolRow[] = [
  {
    label: "First 3 months",
    tools: [
      { name: "HTML", logo: "html" },
      { name: "CSS", logo: "css" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "React", logo: "react" },
      { name: "Redux", logo: "redux" },
      { name: "Next.js", logo: "nextjs" },
      { name: "Node.js", logo: "nodejs" },
      { name: "Express", logo: "express" },
      { name: "MongoDB", logo: "mongodb" },
      { name: "Redis", logo: "redis" },
      { name: "Git", logo: "git" },
      { name: "Postman", logo: "postman" },
      { name: "Socket.IO", logo: "socketio" },
      { name: "Stripe", logo: "stripe" },
    ],
  },
  {
    label: "Added in the 6-month program",
    tools: [
      { name: "Linux", logo: "linux" },
      { name: "Docker", logo: "docker" },
      { name: "MySQL", logo: "mysql" },
      { name: "Prisma", logo: "prisma" },
      { name: "System Design", icon: "layers" },
      { name: "Microservices", icon: "grid" },
      { name: "Nginx", logo: "nginx" },
      { name: "AWS", logo: "aws" },
      { name: "CI/CD", icon: "rocket" },
      { name: "Kubernetes", logo: "kubernetes" },
      { name: "LLMs", icon: "spark" },
      { name: "RAG", icon: "search" },
      { name: "LangGraph", logo: "langgraph" },
      { name: "AI Agents", icon: "agent" },
      { name: "MCP", logo: "mcp" },
    ],
  },
];

// What each plan teaches, for the Course structured data only (not shown on the page). Taken from the weeks in data.ts: change them together.
const TEACHES_3 = ["MERN stack", "Full-stack web development", "JavaScript", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs", "Data structures and algorithms"];
const TEACHES_6 = ["System design", "Docker", "SQL and MySQL", "Microservices", "AWS", "CI/CD", "Generative AI", "AI agents"];

export default function DeveloperRoadmapPage() {
  return (
    <div className="kc">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", item: siteUrl },
            { name: "Academy", item: `${siteUrl}/academy` },
            { name: "Developer Roadmap", item: `${siteUrl}${path}` },
          ]),
          ...plans.map((p) =>
            buildCourseSchema({
              name: p.name,
              description: p.text,
              url: `${siteUrl}${path}`,
              weeks: Number(p.duration) * 4,
              syllabus: months.slice(0, Number(p.duration)).map((m) => `Month ${m.n}: ${m.title}`),
              teaches: p.duration === "3" ? TEACHES_3 : [...TEACHES_3, ...TEACHES_6],
            }),
          ),
          buildFaqSchema(faqs)!,
        ]}
      />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
        <div className="kc-aurora pointer-events-none absolute inset-0" />
        <div className="kc-dots pointer-events-none absolute inset-0" />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="anim-hero mb-10 flex items-center gap-2 text-sm text-[var(--kc-muted)]">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/academy" className="hover:text-white">Academy</Link>
            <span>/</span>
            <span className="text-white">Developer roadmap</span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
            <div className="min-w-0">
              {/* The small first line says what the page is, for search; the big line stays the hook. */}
              <h1 className="anim-hero h1 text-white" style={{ animationDelay: "120ms" }}>
                <span className="mb-4 block text-sm font-semibold tracking-normal text-[var(--kc-muted)] sm:text-base">AI-Native Developer Roadmap · Week by week</span>
                Your one plan to <br />become a developer.
              </h1>
              <p className="anim-hero mt-6 max-w-xl text-base leading-relaxed text-[var(--kc-muted)] sm:text-lg" style={{ animationDelay: "240ms" }}>
                Follow one plan instead of ten playlists. JavaScript, full-stack apps, DSA and interview prep in 3 months. Stay for 6 and add system design, DevOps, cloud and AI.
              </p>
              <div className="anim-hero mt-9 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
                <Button href="#program">Explore the program</Button>
                <Button href="#roadmap" variant="outline">View weekly roadmap</Button>
              </div>
              <ul className="anim-hero kc-facts" style={{ animationDelay: "480ms" }}>
                <li>Weeks 1–12: full-stack foundation</li>
                <li>Weeks 13–24: advanced and AI</li>
                <li>DSA from Week 4</li>
                <li>Live online classes</li>
              </ul>
            </div>
            <div className="anim-hero min-w-0" style={{ animationDelay: "300ms" }}>
              <WeekCard />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Tools ---------- */}
      <ToolStrip rows={TOOL_ROWS} label="Tools and skills in this course" />

      {/* ---------- Program: the two options as admission tickets ---------- */}
      <section id="program" className="sec scroll-mt-24">
        <div className="wrap">
          <SectionHead title="Choose how far you want to go." text="Both options begin with the same first 12 weeks. The 6-month option continues from Week 13 without repeating the foundation." action={<Button href="/academy#apply">Reserve your seat</Button>} />

          <Reveal className="mt-12">
            <div className="kc-panel p-5 sm:p-8">
              <div className="grid gap-5 lg:grid-cols-2">
                {plans.map((p, i) => (
                  <article key={p.duration} className={`kc-ticket ${i === 0 ? "kc-ticket-main" : ""}`}>
                    <div className="flex flex-col gap-6 p-7 sm:p-8">
                      <div>
                        <p className="kc-ticket-tag">{p.tag}</p>
                        <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">{p.name}</h3>
                        <p className="mt-3 text-lg font-semibold text-white">{p.title}</p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--kc-muted)]">{p.text}</p>
                      </div>
                      <ul className="kc-ticket-points">
                        {p.points.map((pt) => (
                          <li key={pt}>
                            <Icon name="check" className="mt-1 size-4 shrink-0" strokeWidth={3} />
                            {pt}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto">
                        <PlanButton duration={p.duration} variant={i === 0 ? "white" : "outline"}>
                          {p.cta}
                        </PlanButton>
                      </div>
                    </div>
                    <div className="kc-stub" aria-hidden>
                      <span className="kc-stub-n">{p.duration}</span>
                      <span>months</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-5">
            <div className="kc-panel flex flex-wrap items-center gap-x-6 gap-y-3 px-6 py-5">
              <span className="text-[15px] font-bold text-white">Both programs include</span>
              {included.map((x) => (
                <span key={x} className="flex items-center gap-2 text-[15px] text-[#cdd7f0]">
                  <Icon name="check" className="size-3.5 text-[#7ee2a8]" strokeWidth={3} />
                  {x}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Weekly roadmap: each month printed as a syllabus sheet ---------- */}
      <section id="roadmap" className="sec scroll-mt-24 border-t border-[var(--kc-line)]">
        <div className="wrap">
          <SectionHead title="One path. Two completion milestones." text="Explore the complete week-by-week curriculum. The 3-month option ends at Week 12; the 6-month option continues through Week 24." />
          <div className="mt-12">
            <Roadmap />
          </div>
        </div>
      </section>

      {/* ---------- How we teach ---------- */}
      <section id="method" className="sec scroll-mt-24 border-t border-[var(--kc-line)]">
        <div className="wrap">
          <SectionHead center title="Learn. Build. Review. Ship." text="A practical, engineering-focused learning model built around doing the work, receiving feedback and improving through projects." />
          <ol className="kc-flow mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            {teaching.map((s, i) => (
              <Reveal key={s.title} as="li" delay={i * 110} className="flex gap-5 md:flex-col">
                <span className="kc-node">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--kc-muted)]">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <AcademyFaq items={faqs} />

      {/* Student enquiries go to the Academy form, not /contact (the client project form). */}
      <ClosingBanner title="Start Week 1 with a mentor." text="Reserve your seat in the next batch, or see everything a batch includes first.">
        <Button href="/academy#apply" variant="white">Reserve your seat</Button>
        <Button href="/academy" variant="outline">Explore the Academy</Button>
      </ClosingBanner>
    </div>
  );
}
