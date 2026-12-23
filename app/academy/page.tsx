import type { Metadata } from "next";
import Link from "next/link";
import { siClaude, siDocker, siExpress, siGit, siGithub, siJavascript, siMongodb, siMysql, siNodedotjs, siPostman, siReact, siTypescript } from "simple-icons";
import JsonLd from "@/components/JsonLd";
import { AcademyFaq, ClosingBanner, SectionHead } from "./Sections";
import StudentCard from "./StudentCard";
import TornText from "./TornText";
import TrainingForm from "@/components/TrainingForm";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { ogImage } from "@/lib/images";
import { batches } from "@/lib/training";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema, buildCourseSchema, buildFaqSchema } from "@/lib/schema";
import "./academy.css";

const title = "Academy: Live Full-Stack & AI Developer Training";
const description =
  "Live online developer batches taught by Konsilience engineers. Weekly projects, GitHub code reviews, DSA practice, mock interviews and a deployed capstone.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/academy` },
  openGraph: { url: `${siteUrl}/academy`, title, description, images: [ogImage("/academy")!] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("/academy")!.url] },
};

const why = [
  { icon: "briefcase", title: "Taught by working engineers", text: "Your mentor spends the rest of the week building AI agents and web apps for our clients, so the examples come from real projects." },
  { icon: "rocket", title: "Ship, don't just watch", text: "Every batch ends with a deployed project on a real URL that you can show in any interview." },
  { icon: "users", title: "Small live batches", text: "Live sessions, code reviews on your pull requests and doubt-clearing with the same mentor all the way through." },
  { icon: "target", title: "Built for hiring", text: "Portfolio reviews, mock system-design interviews and a GitHub that proves you can build with AI." },
];

// How every batch is taught.
const steps = [
  { icon: "book", title: "Learn", text: "Live sessions with a mentor on the ideas behind each topic, with worked examples and open discussion." },
  { icon: "code", title: "Build", text: "Every week ends with practical work: assignments, coding exercises and a project that grows with you." },
  { icon: "eye", title: "Review", text: "Push your work to GitHub. A mentor reviews your code and evaluates your project so you know what to improve." },
  { icon: "rocket", title: "Ship", text: "Deploy it, document it and explain your decisions, then take that project into mock interviews." },
];


// The hook under the hero: habits students recognise, struck out, against what the batch gives them.
// Every line on the right repeats something the page already promises; keep it that way.
const quit = ["Watching 40-hour playlists on 2x speed", "Copying code you can't explain", "A GitHub with nothing on it", "Freezing in your first real interview"];
const instead = ["Building something every single week", "A mentor reviewing your pull requests", "A project live on a real URL", "Mock interviews before the real one"];

// What every batch includes.
const included = ["Week-by-week curriculum", "Live mentor-led sessions", "Practical work every week", "GitHub submissions", "Problem-solving practice", "Code reviews", "Project evaluations", "Mock interviews"];

// What you finish with.
const outcomes = [
  { icon: "rocket", title: "A deployed capstone", text: "A production-style project on a live URL, which you present and defend in front of mentors." },
  { icon: "code", title: "A GitHub portfolio", text: "Every week's work submitted on GitHub, reviewed and improved, so your profile shows how you build." },
  { icon: "target", title: "Regular problem-solving", text: "A few DSA problems every week, starting with arrays and strings, so interviews don't catch you cold." },
  { icon: "doc", title: "Technical assessments", text: "Short tests during the batch and a final one at the end. Your mentor goes through the results with you." },
  { icon: "briefcase", title: "Interview preparation", text: "Resume and portfolio reviews, project presentations and mock technical interviews." },
  { icon: "award", title: "A certificate", text: "A Konsilience certificate for the batch, linked to the project you shipped." },
];

const faqs = [
  { q: "Do I need to know coding already?", a: "Not for the AI-Native Developer batch, which starts from the basics. Each new batch says what it expects before you apply." },
  { q: "Is it online or offline?", a: "Online. Every batch runs as live online classes with your mentor, so you can join from anywhere." },
  { q: "What does it cost?", a: "Fees depend on the batch and its length. Send the form and our team will call you with the fee, dates and any student discount." },
  { q: "Will I get a certificate?", a: "Yes, a Konsilience certificate for each batch you complete, linked to the project you shipped." },
  { q: "Will I build projects?", a: "Yes. Every week has practical work or a deliverable. You build up from small exercises to complete applications and finish with a deployed capstone that you present live." },
  { q: "Does the training include interview preparation?", a: "Yes. Problem-solving practice, technical assessments, project presentations, resume and portfolio reviews and mock interviews run through every batch." },
  { q: "Which batch should I join?", a: "If you are starting out, join the AI-Native Developer batch. New batches such as DevOps and AI/ML are on the way: pick one in the form and we will tell you when it opens. Not sure? Our team will help you decide on the call." },
];

// Tools in the current developer batch, with their brand marks (simple-icons, CC0). Dark marks are drawn white so they show on the navy page.
type Tool = { name: string; path: string; hex: string };
const mark = (name: string, si: { path: string; hex: string }): Tool => {
  const n = parseInt(si.hex, 16);
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return { name, path: si.path, hex: lum < 120 ? "#ffffff" : `#${si.hex}` };
};
const STACK: Tool[] = [
  mark("JavaScript", siJavascript), mark("TypeScript", siTypescript), mark("React", siReact), mark("Node.js", siNodedotjs), mark("Express", siExpress),
  mark("MongoDB", siMongodb), mark("MySQL", siMysql), mark("Postman", siPostman), mark("Git", siGit), mark("GitHub", siGithub), mark("Docker", siDocker), mark("Claude", siClaude),
];

const open = batches.filter((b) => b.status === "open");
const soon = batches.filter((b) => b.status === "soon");

export default function TrainingPage() {
  return (
    <div className="kc">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", item: siteUrl },
            { name: "Academy", item: `${siteUrl}/academy` },
          ]),
          ...open.flatMap((b) =>
            b.options.map((o) =>
              buildCourseSchema({ name: o.name, description: o.text, url: `${siteUrl}${b.roadmap ?? "/academy"}`, weeks: o.months * 4 }),
            ),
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
            <span className="text-white">Academy</span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
            <div className="min-w-0">
              <h1 className="anim-hero h1 text-white" style={{ animationDelay: "120ms" }}>
                Your one stop for <br />a <TornText text="career in tech." />
              </h1>
              <p className="anim-hero mt-6 max-w-xl text-base leading-relaxed text-[var(--kc-muted)] sm:text-lg" style={{ animationDelay: "240ms" }}>
                Stop jumping between ten courses. Live classes, real projects, code reviews, DSA, resume help and mock interviews are all here, with one mentor from start to finish.
              </p>
              <div className="anim-hero mt-9 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
                <Button href="#apply">Reserve your seat</Button>
                <Button href="#tracks" variant="outline">Explore batches</Button>
              </div>
              <ul className="anim-hero kc-facts" style={{ animationDelay: "480ms" }}>
                <li>{open.length === 1 ? "1 batch open now" : `${open.length} batches open now`}</li>
                {soon.length > 0 && <li>{soon.length} more coming soon</li>}
                <li>Live classes with a mentor</li>
                <li>Fully online</li>
              </ul>
            </div>
            <div className="anim-hero min-w-0" style={{ animationDelay: "300ms" }}>
              <StudentCard batch={open[0]?.name ?? "Developer"} length={open[0]?.duration ?? "3 or 6 months"} mode="Live online" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Tools ---------- */}
      <section className="border-y border-[var(--kc-line)] bg-[var(--kc-panel)]/40 py-10">
        <div className="wrap">
          <ul className="flex flex-wrap justify-center gap-2.5" aria-label="Tools you'll use in the developer batch">
            {STACK.map((x) => (
              <li key={x.name} className="kc-tech">
                <svg viewBox="0 0 24 24" className="size-5" style={{ fill: x.hex }} aria-hidden>
                  <path d={x.path} />
                </svg>
                {x.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Hook: tutorials vs this batch ---------- */}
      <section className="sec">
        <div className="wrap">
          <SectionHead center title={<>Tutorials teach you to watch.<br />We teach you to ship.</>} />
          <Reveal className="kc-vs mt-14">
            <div className="kc-vs-col">
              <p className="kc-vs-label">Tutorial hell</p>
              <ul>
                {quit.map((x, i) => (
                  <li key={x} className="kc-vs-quit" style={{ ["--i" as string]: i }}>
                    <span className="sr-only">Leave behind: </span>
                    <span className="kc-vs-strike">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <span className="kc-vs-arrow" aria-hidden>
              <Icon name="arrow" className="size-6" strokeWidth={2.4} />
            </span>
            <div className="kc-vs-col kc-vs-win">
              <p className="kc-vs-label">This batch</p>
              <ul>
                {instead.map((x) => (
                  <li key={x}>
                    <Icon name="check" className="size-4 shrink-0 text-[#7ee2a8]" strokeWidth={3} />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Tracks ---------- */}
      <section id="tracks" className="sec scroll-mt-24 border-t border-[var(--kc-line)]">
        <div className="wrap">
          <SectionHead title="Pick your batch." text="Each batch is a live, mentor-led program with its own roadmap. Join one that is open now, or get notified when the next one launches." action={<Button href="#apply">Apply now</Button>} />

          {open.map((b) => (
            <Reveal key={b.slug} className="mt-12">
              <div className="kc-panel p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div className="max-w-2xl">
                    <p className="flex flex-wrap items-center gap-3 text-sm text-[var(--kc-muted)]">
                      <span className="kc-open">Admissions open</span> {b.duration}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">{b.name}</h3>
                    <p className="mt-3 text-base leading-relaxed text-[var(--kc-muted)]">{b.text}</p>
                  </div>
                  {b.roadmap && (
                    <Link href={b.roadmap} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[var(--kc-blue-l)]">
                      See the weekly roadmap <Icon name="arrow" className="size-4" strokeWidth={2} />
                    </Link>
                  )}
                </div>
                <div className={`mt-8 grid gap-5 ${b.options.length > 1 ? "lg:grid-cols-2" : ""}`}>
                  {b.options.map((o, i) => (
                    <article key={o.slug} className={`kc-ticket ${i === 0 ? "kc-ticket-main" : ""}`}>
                      <div className="flex flex-col gap-5 p-7 sm:p-8">
                        <h4 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{o.name}</h4>
                        <p className="text-[15px] leading-relaxed text-[var(--kc-muted)]">{o.text}</p>
                        <div className="mt-auto">
                          <a href="#apply" data-track={o.slug} className={`swap-btn ${i === 0 ? "primary" : "outline"}`}>Apply for {o.months} months</a>
                        </div>
                      </div>
                      <div className="kc-stub" aria-hidden>
                        <span className="kc-stub-n">{o.months}</span>
                        <span>months</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          {soon.length > 0 && (
            <>
              <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="kc-h3 text-white">Next in line</h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[var(--kc-muted)]">These cards aren&apos;t printed yet. Ask to be told first, and we&apos;ll call you before the batch opens.</p>
                </div>
              </div>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {soon.map((b, i) => (
                  <Reveal key={b.slug} delay={i * 90} className="h-full">
                    <article className="kc-pending h-full" style={{ ["--tone" as string]: i % 2 ? "var(--kc-adv)" : "var(--kc-ai)", ["--tilt" as string]: i % 2 ? "1deg" : "-1deg" }}>
                      <div className="kc-pending-band">
                        <span>Konsilience</span>
                        <span className="kc-pending-tag">Not printed yet</span>
                      </div>
                      <div className="kc-pending-body">
                        <div className="kc-pending-photo" aria-hidden>
                          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{b.name}</h4>
                          <p className="mt-2 text-[15px] leading-relaxed text-[var(--kc-muted)]">{b.text}</p>
                        </div>
                      </div>
                      <div className="kc-pending-foot">
                        <span className="kc-pending-lines" aria-hidden><i /><i /></span>
                        <a href="#apply" data-track={b.options[0].slug} className="kc-notify">Notify me when it opens</a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </>
          )}

          <Reveal className="mt-5">
            <div className="kc-panel flex flex-wrap items-center gap-x-6 gap-y-3 px-6 py-5">
              <span className="text-[15px] font-bold text-white">Every batch includes</span>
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

      {/* ---------- How it works ---------- */}
      <section id="method" className="sec scroll-mt-24 border-t border-[var(--kc-line)]">
        <div className="wrap">
          <SectionHead center title="Learn. Build. Review. Ship." text="The same hands-on model runs through every week: do the work, get real feedback, and finish with something you can show." />
          <ol className="kc-flow mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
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

      {/* ---------- What you finish with ---------- */}
      <section id="outcomes" className="sec scroll-mt-24 border-t border-[var(--kc-line)]">
        <div className="wrap">
          <SectionHead title="Proof you can do the job." text="Whichever batch you join, you leave with the same things employers look for." />
          <Reveal className="mt-12">
            <div className="kc-sheet">
              <div className="kc-sheet-head">
                <span>Konsilience</span>
                <span>End-of-batch record</span>
              </div>
              <ul className="kc-sheet-list">
                {outcomes.map((o) => (
                  <li key={o.title}>
                    <span className="kc-tick" aria-hidden>
                      <Icon name="check" className="size-3.5" strokeWidth={3.2} />
                    </span>
                    <div>
                      <h3>{o.title}</h3>
                      <p>{o.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <span className="kc-stamp" aria-hidden>Interview-ready</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Why Konsilience ---------- */}
      <section className="sec border-t border-[var(--kc-line)]">
        <div className="wrap">
          <SectionHead title="An AI company that trains." text="Not a course platform: the people teaching you ship AI for clients every week." />
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 90} className="kc-why">
                <h3 className="text-lg font-bold text-white">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--kc-muted)]">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Enrolment form ---------- */}
      <section id="apply" className="kc-apply sec scroll-mt-24 border-t border-[var(--kc-line)]">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <h2 className="kc-h2 text-white">Reserve your seat in the next batch.</h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-base leading-relaxed text-[var(--kc-muted)] sm:text-lg">Tell us where you are and what you want to build. Our training team calls you within a few days with batch dates, fees and the right option for you.</p>
            </Reveal>
            <Reveal delay={220}>
              <ul className="flex flex-col gap-3">
                {["Small batches, seats are limited", "Student discounts available", "No payment to apply"].map((l) => (
                  <li key={l} className="flex items-center gap-2.5 text-[15px] text-[#cdd7f0]">
                    <Icon name="check" className="size-4 shrink-0 text-[#7ee2a8]" strokeWidth={3} />
                    {l}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <TrainingForm />
          </Reveal>
        </div>
      </section>

      <AcademyFaq items={faqs} />

      <ClosingBanner title="Start building today." text="Join an open batch, or tell us which one you are waiting for.">
        <Button href="#apply" variant="white">Reserve your seat</Button>
        <Button href="/academy/developer-roadmap" variant="outline">See the developer roadmap</Button>
      </ClosingBanner>
    </div>
  );
}
