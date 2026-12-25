import type { Metadata } from "next";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import CalendlyInline from "@/components/CalendlyInline";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal, { LineReveal } from "@/components/ui/Reveal";
import { PhoneArt } from "@/components/ui/Artwork";
import { brand } from "@/lib/content";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from "@/lib/og";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/site.config";
// AIVA reuses the Trasys product-page styling (scoped under .kt).
import "../trasys/trasys.css";

const a = siteConfig.aiva;
// The layout's title template adds "| Konsilience", so it is left off here.
const RENDERED_TITLE = "Multilingual AI Voice Agent for Calls | AIVA | Konsilience";

export const metadata: Metadata = {
  title: "Multilingual AI Voice Agent for Calls | AIVA",
  description:
    "AIVA is a multilingual AI voice agent that answers calls 24/7, books appointments, takes orders and hands over to staff. Try the live demo.",
  keywords: ["multilingual AI voice agent", "AIVA", "AI voice agent", "AI phone agent", "AI call answering", "Konsilience"],
  alternates: { canonical: `${siteUrl}/aiva` },
  openGraph: {
    title: RENDERED_TITLE,
    description:
      "A multilingual AI voice agent that answers your business calls 24/7, books appointments, takes orders and hands over to staff when a person is needed.",
    url: `${siteUrl}/aiva`,
    images: [{ url: `${siteUrl}/og-image.jpg`, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: RENDERED_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: RENDERED_TITLE,
    images: [`${siteUrl}/og-image.jpg`],
  },
};

// Facts shown in the strip under the hero: [value, label].
const heroFacts: [string, string][] = [
  ["24/7", "Answers every call"],
  [`${a.languages.length} languages`, "Detected during the call"],
  ["Phone & SMS", "Confirmations and reminders"],
  ["Dashboard", "Summaries and analytics"],
];

// Why we built it: [short tag, title, text].
const reasons: { tag: string; title: string; text: string }[] = [
  { tag: "busy", title: "A busy front desk", text: "Phones ring while staff are serving the people already in the room, so calls go unanswered and bookings are lost." },
  { tag: "after hours", title: "Calls after closing", text: "Customers call in the evening and at weekends, long after the front desk has gone home for the day." },
  { tag: "languages", title: "Callers in other languages", text: "Some callers are more comfortable in another language, and not everyone on the team can switch to it." },
  { tag: "no record", title: "No record of the call", text: "Once the phone is down, there is nothing to look back on: no notes, no summary, no way to follow up." },
];

// What AIVA does on a call. The first FEATURED_COUNT get a wide card.
const FEATURED_COUNT = 2;
const features = [
  { icon: "calendar", title: "Books, reschedules and waitlists", text: "AIVA checks availability and books the appointment, moves it when plans change, or adds the caller to a waitlist. Every booking is confirmed by SMS, and reminders go out before the visit." },
  { icon: "cart", title: "Takes pickup and delivery orders", text: "For restaurants and shops, AIVA takes the order over the phone, confirming each item as it goes so the ticket that reaches your kitchen or counter is the one the caller actually asked for." },
  { icon: "globe", title: "Speaks the caller's language", text: `English, Hindi, Spanish, French, German, Italian, Portuguese and Japanese, with AIVA switching mid-call when the caller does.` },
  { icon: "book", title: "Answers your questions", text: "AIVA answers from your own knowledge base: hours, directions, services, prices and anything else you give it." },
  { icon: "users", title: "Hands over to staff", text: "When a person is the right answer, AIVA transfers the caller to your team, or logs a callback request with the details." },
  { icon: "chart", title: "Summarises every call", text: "A written summary, the caller's sentiment and an analytics dashboard, so nothing said on the phone is lost." },
];

const steps = [
  { title: "The caller rings your number", text: "AIVA answers straight away, at any hour, with a greeting in your business's name." },
  { title: "It understands the request", text: "AIVA listens, detects the caller's language and works out what they need." },
  { title: "It completes the task", text: "Booking, rescheduling, an order or a question answered, all in the one call." },
  { title: "It hands over or logs it", text: "A transfer to staff when needed, and a summary of the call left on your dashboard." },
];

// One short example per business type.
const examples = [
  { icon: "heart", title: "Clinics", text: "Books and reschedules patient appointments, runs a waitlist for cancellations and sends SMS reminders, so the front desk can stay with the patient in the room." },
  { icon: "spark", title: "Salons", text: "Takes bookings for the right service and stylist, offers the next free slot and confirms by text, even when every chair is full and the phone keeps ringing." },
  { icon: "food", title: "Restaurants", text: "Takes pickup and delivery orders item by item, answers questions about the menu and hours, and books tables without pulling anyone off the floor." },
  { icon: "plane", title: "Hotels", text: "Answers booking and availability questions around the clock, handles common front-desk requests and passes anything unusual to a member of staff." },
];

// The example conversation is clearly labelled as a sample (not a transcript of a real call).
const sampleTurns: { who: string; lang?: string; text: string }[] = [
  { who: "Caller", text: "Hi, do you have any openings this Friday?" },
  { who: "AIVA", text: "We do. There's 10:30 in the morning or 2:15 in the afternoon on Friday. Which suits you better?" },
  { who: "Caller", lang: "in Spanish", text: "Las dos y cuarto, por favor." },
  { who: "AIVA", lang: "in Spanish", text: "Perfecto. Le reservo el viernes a las 2:15 y le envío la confirmación por SMS." },
];

const faqs = [
  { q: `What is ${a.name}?`, a: `${a.name} by ${brand.name} is a multilingual AI voice agent that answers your business phone line. It greets callers, understands what they need, books appointments, takes orders, answers questions and hands over to your team when a person is needed.` },
  { q: "Which languages can it speak?", a: `${a.languages.length}: ${a.languages.join(", ")}. It detects the caller's language during the call and switches to it, even partway through.` },
  { q: "Can we keep our existing phone number?", a: "Yes. AIVA runs on Twilio, and you can forward your current number to it or port the number over, so callers keep dialling the number they already know." },
  { q: "How is it set up?", a: "We connect your phone number, load your knowledge base (hours, services, prices and FAQs) and set up booking or ordering. Our team handles the setup with you on a short call." },
  { q: "What happens when a call needs a person?", a: "AIVA transfers the caller to your staff when someone is available, or logs a callback request with the caller's details and a summary of what they needed, so nothing falls through." },
  { q: "Can we try it before we buy?", a: `Yes. You can call the live demo and hear AIVA answer, book and switch languages for yourself.` },
];

export default function AivaPage() {
  // Breadcrumb only: the SoftwareApplication for AIVA already lives in the global schema, and this
  // page carries no FAQPage markup.
  const schema: Record<string, unknown>[] = [
    buildBreadcrumbSchema([
      { name: "Home", item: siteUrl },
      { name: a.name, item: `${siteUrl}/aiva` },
    ]),
  ];

  return (
    <div className="kt">
      <JsonLd data={schema} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pt-36 sm:pt-40 lg:pt-44">
        <div className="kt-grid pointer-events-none absolute inset-0" />
        <div className="kt-glow pointer-events-none -top-40 right-[2%] size-[600px] bg-primary/40" />
        <div className="kt-glow pointer-events-none bottom-[-25%] left-[-12%] size-[480px] bg-primary/15" style={{ animationDelay: "-5s" }} />

        <div className="wrap relative z-10">
          <nav aria-label="Breadcrumb" className="anim-hero mb-8 flex items-center gap-2 text-xs text-white/50 sm:text-sm">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <Icon name="chevron" className="size-3 -rotate-90 text-white/30" />
            <span className="font-medium text-white">{a.name}</span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_.8fr] lg:gap-10 xl:gap-20">
            <div>
              <p className="kt-eyebrow anim-hero">{a.name} by {brand.name} · AI voice agent</p>
              <LineReveal
                as="h1"
                className="kt-title kt-hero-title mt-6 text-white"
                lines={["A multilingual", "AI voice agent for", <span key="l3" className="kt-grad">your business calls</span>]}
              />
              <p className="anim-hero mt-7 max-w-xl text-base leading-relaxed font-medium text-white/70 sm:text-lg" style={{ animationDelay: "250ms" }}>
                {a.name} answers every call, around the clock, in the caller&rsquo;s own language. It books appointments, takes orders, answers questions and hands over to your team when a person is needed.
              </p>
              <div className="anim-hero mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "380ms" }}>
                <Button href={a.demoUrl}>Try the demo</Button>
                <BookCallButton variant="outline" placement="aiva_hero" url={siteConfig.booking.calendlyIntroUrl}>
                  Book a call
                </BookCallButton>
              </div>
              <p className="kt-mono anim-hero mt-8 text-xs text-white/45" style={{ animationDelay: "480ms" }}>
                {a.languages.join(" · ")}
              </p>
            </div>

            <div className="anim-hero relative mx-auto w-full max-w-[420px]" style={{ animationDelay: "300ms" }}>
              <div className="group">
                <PhoneArt slug="aiva" accent="#6d4bb3" />
              </div>
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-[24px] border border-[var(--kt-line)] bg-white/[.03] sm:mt-20 lg:grid-cols-4">
            {heroFacts.map(([value, label], i) => (
              <Reveal key={label} delay={i * 80} variant="fade" className={`border-[var(--kt-line)] p-6 sm:p-8 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i ? "lg:border-l" : ""}`}>
                <dt className="kt-title text-2xl text-white sm:text-3xl">{value}</dt>
                <dd className="mt-2 text-sm font-medium text-white/55">{label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="h-[clamp(56px,5.5vw,110px)]" />
      </section>

      {/* ---------- Why we built it ---------- */}
      <section className="sec border-t border-[var(--kt-line)]">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="kt-eyebrow">Why we built it</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={["The calls a front", "desk can't always", "get to"]} />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-white/65">Every missed call is a booking, an order or a question that went somewhere else. AIVA is there for the calls your team can&rsquo;t always reach.</p>
          </div>
          <ol className="border-t border-[var(--kt-line)]">
            {reasons.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 80} variant="fade" className="kt-problem flex gap-5 border-b border-[var(--kt-line)] py-7 sm:gap-8">
                <span className="kt-mono pt-1.5 text-xs font-semibold text-white/35">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="kt-h3 text-white">{item.title}</h3>
                    <span className="kt-mono flex items-center gap-2 rounded-full border border-white/12 px-3 py-1 text-[11px] text-white/60">
                      <span className="kt-dot bg-[var(--kt-warn)]" />
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- What it does on a call ---------- */}
      <section id="features" className="sec scroll-mt-24 border-t border-[var(--kt-line)]">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="kt-eyebrow">What it does on a call</p>
              <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={["More than a", <span key="l2">voicemail that <span className="kt-grad">takes a message</span></span>]} />
            </div>
            <p className="max-w-sm text-base leading-relaxed text-white/65">
              AIVA finishes the job on the call: booking, ordering, answering and, when it should, handing over to a person. It&rsquo;s one of our{" "}
              <Link href="/ai/conversational-ai" className="text-[var(--kt-sky)] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
                conversational AI
              </Link>{" "}
              builds.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-12">
            {features.map((f, i) => {
              const wide = i < FEATURED_COUNT;
              return (
                <Reveal key={f.title} delay={(i % 4) * 80} variant="zoom" className={wide ? "lg:col-span-6" : "lg:col-span-3"}>
                  <article className="kt-card flex h-full flex-col gap-8 p-7">
                    <div className="flex items-start justify-between">
                      <span className="kt-card-icon grid size-12 place-items-center rounded-xl bg-white/[.07] text-[var(--kt-sky)]">
                        <Icon name={f.icon} className="size-5" />
                      </span>
                      <span className="kt-mono text-xs font-semibold text-white/30">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="mt-auto">
                      <h3 className="kt-h3 text-white">{f.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-white/60">{f.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- How a call works ---------- */}
      <section className="sec border-t border-[var(--kt-line)]">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kt-eyebrow">How a call works</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={["From ring", "to resolved"]} />
          </div>
          <ol className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90}>
                <div className="kt-step flex h-full flex-col gap-10 p-7">
                  <div className="flex items-start justify-between">
                    <span className="kt-step-num">{i + 1}</span>
                    {i < steps.length - 1 && <Icon name="arrow" className="mt-2 hidden size-5 text-white/30 lg:block" strokeWidth={2} />}
                  </div>
                  <div>
                    <h3 className="kt-h3 text-white">{step.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/60">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          {/* One example conversation, clearly labelled as a sample. */}
          <Reveal variant="fade" className="mx-auto mt-10 max-w-2xl sm:mt-12">
            <div className="kt-panel p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between text-white/55">
                <span className="kt-mono flex items-center gap-2 text-xs">
                  <Icon name="phone" className="size-4" /> Sample call
                </span>
                <span className="kt-mono rounded-full border border-white/15 px-3 py-1 text-[11px]">Sample conversation</span>
              </div>
              <ul className="flex flex-col gap-3">
                {sampleTurns.map((turn, i) => {
                  const mine = turn.who === "AIVA";
                  return (
                    <li key={i} className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
                      <span className="kt-mono mb-1 text-[11px] text-white/40">
                        {turn.who}{turn.lang ? ` · ${turn.lang}` : ""}
                      </span>
                      <span
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${mine ? "bg-[var(--kt-blue)] text-white" : "border border-white/12 bg-white/[.04] text-white/80"}`}
                      >
                        {turn.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Business examples ---------- */}
      <section className="sec border-t border-[var(--kt-line)]">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kt-eyebrow">Who it&rsquo;s for</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={["Built for businesses", "that run on calls"]} />
          </div>
          <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {examples.map((ex, i) => (
              <Reveal key={ex.title} delay={i * 80} variant="zoom">
                <article className="kt-card flex h-full flex-col gap-6 p-7">
                  <span className="kt-card-icon grid size-12 place-items-center rounded-xl bg-white/[.07] text-[var(--kt-sky)]">
                    <Icon name={ex.icon} className="size-5" />
                  </span>
                  <div className="mt-auto">
                    <h3 className="kt-h3 text-white">{ex.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/60">{ex.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-[15px] text-white/60">
            Want the engineering side?{" "}
            <Link href="/portfolio/aiva" className="text-[var(--kt-sky)] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
              See how we built it
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ---------- Handover ---------- */}
      <section className="sec border-t border-[var(--kt-line)]">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="kt-eyebrow">A person when it matters</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={["It knows when", "to hand over"]} />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65">
              AIVA is there to help, not to trap callers in a menu. When a request is beyond what it should handle, or the caller simply asks for a person, it hands the call over to your team.
            </p>
          </div>
          <Reveal variant="fade" className="kt-panel p-6 sm:p-8">
            <ul className="flex flex-col gap-5">
              {[
                ["users", "Transfer to staff", "When someone is available, AIVA puts the caller through to the right person on your team."],
                ["clock", "Logged callback", "When no one is free, it takes the caller's details and logs a callback request so your team can ring back."],
                ["doc", "Summary left behind", "Either way, a written summary of the call waits on your dashboard, so whoever follows up has the full picture."],
              ].map(([icon, title, text]) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[.07] text-[var(--kt-sky)]">
                    <Icon name={icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">{title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-white/60">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- Demo & booking ---------- */}
      <section id="demo" className="sec scroll-mt-24 border-t border-[var(--kt-line)]">
        <div className="wrap">
          <div className="kt-panel grid gap-10 p-6 sm:p-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-14 lg:p-14">
            <div>
              <p className="kt-eyebrow">Hear it for yourself</p>
              <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={["Try the demo,", "then book a call"]} />
              <p className="mt-6 max-w-sm text-base leading-relaxed text-white/65">
                Call the live demo and hear {a.name} answer, book and switch languages. Then book a call with the team that builds it, or{" "}
                <Link href="/contact" className="text-[var(--kt-sky)] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
                  talk to our team
                </Link>.
              </p>
              <div className="mt-8">
                <Button href={a.demoUrl}>Try the live demo</Button>
              </div>
              <ul className="mt-8 flex flex-col gap-3.5 text-[15px] font-medium text-white/80">
                {["Hear a real booking, start to finish", "Ask it something in another language", "See how setup would work for your business"].map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--kt-blue)] text-white">
                      <Icon name="check" className="size-3" strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <CalendlyInline url={siteConfig.booking.calendlyIntroUrl} />
          </div>
        </div>
      </section>

      {/* ---------- FAQ (no FAQPage markup) ---------- */}
      <section className="sec border-t border-[var(--kt-line)]">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="kt-eyebrow">FAQ</p>
            <LineReveal className="kt-title kt-h2 mt-5 text-white" lines={[`${a.name},`, "explained"]} />
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="px-[clamp(16px,3.4vw,48px)] pb-[clamp(56px,5.5vw,110px)]">
        <Reveal variant="zoom">
          <div className="kt-cta px-7 py-14 text-white sm:px-14 sm:py-20 lg:px-20">
            <div className="kt-cta-grid pointer-events-none absolute inset-0" />
            <div className="relative max-w-3xl">
              <LineReveal className="kt-title kt-h2" lines={["Answer every call", `with ${a.name}`]} />
              <p className="mt-6 max-w-xl text-base leading-relaxed font-medium text-white/80 sm:text-lg">In every language, around the clock.</p>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Button variant="white" href={a.demoUrl}>Try the demo</Button>
                <BookCallButton variant="ghost" placement="aiva_cta" url={siteConfig.booking.calendlyIntroUrl}>
                  Book a call
                </BookCallButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
