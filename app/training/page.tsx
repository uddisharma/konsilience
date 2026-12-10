import type { Metadata } from "next";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import TrainingForm from "@/components/TrainingForm";
import { CardGrid, ProcessSteps, SectionHead } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal, { LineReveal } from "@/components/ui/Reveal";
import SiteImg from "@/components/ui/SiteImg";
import { image, ogImage } from "@/lib/images";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { outdatedSkills, tracks } from "@/lib/training";

const title = "AI Training for Students & Developers";
const description =
  "Learn the skills AI can't replace: production-ready AI agents, LLM engineering & RAG, MCP integrations, AI evals and AI security. Taught live by engineers who ship AI for clients.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/training` },
  openGraph: { url: `${siteUrl}/training`, title, description, images: [ogImage("/training")!] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("/training")!.url] },
};

const why = [
  { icon: "briefcase", title: "Taught by working engineers", text: "Your mentors build AI agents and LLM apps for paying clients every week, not slides from three years ago." },
  { icon: "rocket", title: "Ship, don't just watch", text: "Every track ends with a deployed project on a real URL that you can show in any interview." },
  { icon: "users", title: "Small live batches", text: "Live sessions, code reviews on your pull requests and doubt-clearing with the same mentor all the way through." },
  { icon: "target", title: "Built for hiring", text: "Portfolio reviews, mock system-design interviews and a GitHub that proves you can build with AI." },
];

const steps = [
  { title: "Learn the core", text: "Live sessions on how LLMs, tools and agents actually work under the hood." },
  { title: "Build with AI", text: "Weekly builds using AI pair-programmers, with a mentor reviewing your code." },
  { title: "Ship to production", text: "Deploy a capstone with evals, monitoring and cost limits, like a real client project." },
  { title: "Get job-ready", text: "Portfolio review, mock interviews and a certificate backed by your shipped work." },
];

const faqs = [
  { q: "Do I need to know coding already?", a: "Not for the AI-Native Full-Stack track, which starts from the basics. The other tracks expect you to be comfortable with JavaScript or Python." },
  { q: "Why don't you teach React or HTML on their own?", a: "AI tools now write that code well. We still use React, Next.js and Python, but as tools inside bigger skills: designing systems, building agents and judging AI output. Those are the skills companies still hire people for." },
  { q: "Is it online or offline?", a: "Both. Batches run live online, and in person at our Mohali office. You choose in the form." },
  { q: "What does it cost?", a: "Fees depend on the track and batch. Send the form and our team will call you with the fee, dates and any student discount." },
  { q: "Will I get a certificate?", a: "Yes, a Konsilience certificate for each track you complete, linked to the project you shipped." },
];

export default function TrainingPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", item: siteUrl },
            { name: "Training", item: `${siteUrl}/training` },
          ]),
          buildFaqSchema(faqs)!,
        ]}
      />

      <PageHero
        crumbs={[{ label: "Training" }]}
        eyebrow="Konsilience Academy"
        title={["Learn the Skills", <span key="w" className="text-primary">AI Can&apos;t Replace</span>]}
        text="Coding tutorials teach what AI already does for free. We train students and developers to build, ship and run production AI systems, the work companies are hiring for right now."
        actions={
          <>
            <Button href="#apply">Reserve Your Seat</Button>
            <Button href="#tracks" variant="ghost">Explore Tracks</Button>
          </>
        }
        aside={<SiteImg img={image("training-hero")} priority sizes="(min-width: 1024px) 45vw, 100vw" className="hidden aspect-[4/3] w-full rounded-3xl border border-line object-cover lg:block" />}
        stats={[[String(tracks.length), "AI-era tracks"], ["Live", "Mentor-led batches"], ["1", "Shipped project per track"], ["Hybrid", "Online + Mohali"]]}
      />

      {/* The shift: what we stopped teaching vs what we teach */}
      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Stop Learning", "What AI Already Does"]} text="AI writes the boilerplate now. The value moved up the stack, so our syllabus did too." />
          <div className="mt-14 grid gap-3 lg:grid-cols-2">
            <Reveal variant="left" className="h-full">
              <div className="h-full rounded-3xl border border-line bg-card p-7 sm:p-9">
                <p className="text-xs font-semibold tracking-[.2em] text-[#ff6b6e] uppercase">What most courses still teach</p>
                <ul className="mt-6 flex flex-col">
                  {outdatedSkills.map((s) => (
                    <li key={s.skill} className="flex items-center justify-between gap-4 border-b border-line py-4 last:border-b-0">
                      <span className="flex items-center gap-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#ff4246]/15 text-[#ff6b6e]">
                          <Icon name="close" className="size-3.5" strokeWidth={3} />
                        </span>
                        <span className="subtitle relative text-white/50">
                          {s.skill}
                          <span aria-hidden className="absolute top-1/2 -left-1 h-[2px] w-[calc(100%+8px)] -rotate-2 rounded bg-[#ff4246]" />
                        </span>
                      </span>
                      <span className="hidden text-right text-sm text-muted sm:block">{s.why}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal variant="right" delay={120} className="h-full">
              <div className="relative h-full overflow-hidden rounded-3xl border border-primary/60 bg-card p-7 sm:p-9">
                <div className="absolute -top-32 -right-32 size-72 rounded-full bg-primary/30 blur-3xl" />
                <p className="relative text-xs font-semibold tracking-[.2em] text-primary uppercase">What we teach instead</p>
                <ul className="relative mt-6 flex flex-col">
                  {tracks.map((t) => (
                    <li key={t.slug} className="flex items-center justify-between gap-4 border-b border-line py-4 last:border-b-0">
                      <span className="flex items-center gap-3">
                        <span className="check-dot shrink-0">
                          <Icon name="check" className="size-3 text-white" strokeWidth={3} />
                        </span>
                        <span className="subtitle">{t.title}</span>
                      </span>
                      <span className="hidden shrink-0 text-sm text-muted sm:block">{t.weeks} weeks</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section id="tracks" className="sec scroll-mt-24 bg-black">
        <div className="wrap">
          <SectionHead title={["Our Training", "Tracks"]} text="Each track is a live, mentor-led batch that ends with a production project you deploy yourself." action={<Button href="#apply">Apply Now</Button>} />
          <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {tracks.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 90} className="h-full">
                <article className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary sm:p-8">
                  <div className="absolute -top-24 -right-24 size-48 rounded-full bg-primary/0 blur-3xl transition-colors duration-700 group-hover:bg-primary/40" />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl bg-black text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-white">
                      <Icon name={t.icon} className="size-7" strokeWidth={1.5} />
                    </span>
                    <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-muted">{t.tag}</span>
                  </div>
                  <div className="relative flex flex-col gap-3">
                    <h3 className="subtitle">{t.title}</h3>
                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-white/70">
                      <span className="flex items-center gap-1.5"><Icon name="clock" className="size-3.5" /> {t.weeks} weeks</span>
                      <span className="flex items-center gap-1.5"><Icon name="chart" className="size-3.5" /> {t.level}</span>
                    </div>
                    <p className="fs-para font-medium text-muted">{t.text}</p>
                  </div>
                  <ul className="relative flex flex-col gap-2.5">
                    {t.modules.map((m) => (
                      <li key={m} className="flex items-start gap-3 text-sm font-medium text-white/85">
                        <span className="check-dot mt-0.5 shrink-0">
                          <Icon name="check" className="size-3 text-white" strokeWidth={3} />
                        </span>
                        {m}
                      </li>
                    ))}
                  </ul>
                  <div className="relative mt-auto flex flex-col gap-5 pt-2">
                    <div className="flex flex-wrap gap-2">
                      {t.stack.map((s) => (
                        <span key={s} className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white/70">{s}</span>
                      ))}
                    </div>
                    <a href="#apply" data-track={t.slug} className="flex items-center justify-between border-t border-line pt-5 text-sm font-semibold transition-colors hover:text-primary">
                      Apply for this track
                      <span className="grid size-9 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                        <Icon name="upRight" className="size-4" strokeWidth={2} />
                      </span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["How the", "Training Works"]} text="From your first prompt to a deployed AI product in one batch." />
          <div className="mt-14">
            <Reveal variant="zoom">
              <SiteImg img={image("training-capstone")} sizes="(min-width: 1280px) 1200px, 100vw" className="aspect-[16/9] w-full rounded-3xl border border-line object-cover" />
            </Reveal>
            <div className="mt-10">
              <ProcessSteps steps={steps} />
            </div>
          </div>
        </div>
      </section>

      <section className="sec bg-black">
        <div className="wrap">
          <SectionHead title={["Why Learn", "With Konsilience"]} text="An AI engineering company that trains, not a course platform." />
          <div className="mt-14 grid gap-3 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <Reveal variant="left" className="lg:sticky lg:top-32">
              <SiteImg img={image("training-review")} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[16/9] w-full rounded-3xl border border-line object-cover" />
            </Reveal>
            <CardGrid items={why} cols={2} />
          </div>
        </div>
      </section>

      {/* Enrolment form */}
      <section id="apply" className="sec scroll-mt-24 bg-black">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
            <LineReveal className="h2" lines={["Reserve Your Seat", <span key="n" className="text-primary">in the Next Batch</span>]} />
            <Reveal delay={150}>
              <p className="fs-base font-medium text-muted">Tell us where you are and what you want to build. Our training team calls you within a few days with batch dates, fees and the right track for you.</p>
            </Reveal>
            <Reveal delay={220}>
              <ul className="flex flex-col gap-3">
                {["Small batches, seats are limited", "Student discounts available", "No payment to apply"].map((l) => (
                  <li key={l} className="fs-para flex items-center gap-3 font-medium text-white/85">
                    <span className="check-dot">
                      <Icon name="check" className="size-3 text-white" strokeWidth={3} />
                    </span>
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

      <section className="sec bg-black">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <LineReveal className="h2" lines={["Questions", "Students Ask"]} />
          <FaqList items={faqs} />
        </div>
      </section>
    </>
  );
}
