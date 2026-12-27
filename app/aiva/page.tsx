import type { Metadata } from "next";
import Link from "next/link";
import BookCallButton from "@/components/BookCallButton";
import CalendlyInline from "@/components/CalendlyInline";
import FaqList from "@/components/FaqList";
import AivaScene from "@/components/features/AivaScenes";
import FeatureGrid from "@/components/features/FeatureGrid";
import JsonLd from "@/components/JsonLd";
import AdVideo from "@/components/ui/AdVideo";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal, { LineReveal } from "@/components/ui/Reveal";
import { brand } from "@/lib/content";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from "@/lib/og";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema, getAivaSchema } from "@/lib/schema";
import { siteConfig } from "@/site.config";
// AIVA reuses the Trasys product-page styling (scoped under .kt).
import "../trasys/trasys.css";
import "./aiva.css";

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

// Which features get an animated card, by title, and the scene for each (components/features/AivaScenes.tsx). The rest are a plain list.
const FEATURED: [string, string][] = [
  ["Books, reschedules and waitlists", "aiva-booking"],
  ["Takes pickup and delivery orders", "aiva-order"],
  ["Speaks the caller's language", "aiva-language"],
  ["Summarises every call", "aiva-summary"],
];
const FEATURE_SCENES = FEATURED.map(([, key]) => key);
const features = [
  { icon: "calendar", title: "Books, reschedules and waitlists", text: "AIVA checks live availability, offers the free slots and books the visit. It moves or cancels bookings, texts the waitlist when a slot opens, and sends an SMS confirmation and a next-day reminder." },
  { icon: "cart", title: "Takes pickup and delivery orders", text: "AIVA takes the full order over the phone, for pickup or delivery. It confirms each item with the caller and gives the total, so your kitchen gets the order the caller actually asked for." },
  { icon: "globe", title: "Speaks the caller's language", text: `English, Hindi, Spanish, French, German, Italian, Portuguese and Japanese, with AIVA switching mid-call when the caller does.` },
  { icon: "book", title: "Answers FAQs", text: "Replies come from your own knowledge base. AIVA never invents prices or policies." },
  { icon: "heart", title: "Remembers callers", text: "It recognises returning numbers, greets callers by name and knows their history." },
  { icon: "users", title: "Hands over to staff", text: "When a person is needed, AIVA transfers the caller to your team, or logs a callback as a task for them." },
  { icon: "doc", title: "Summarises every call", text: "A summary, the caller's sentiment, follow-ups for your team and any upsell opportunities it spotted." },
  { icon: "chart", title: "Shows your call analytics", text: "Automation rate, sentiment, intents, languages and peak hours, with AI reports on trends and risks." },
  { icon: "spark", title: "Drafts its own setup", text: "Describe your business in plain English and AIVA generates its services, FAQs and menu." },
  { icon: "pen", title: "Learns as you edit", text: "Change a service or an FAQ and AIVA uses it on the very next call." },
];

const featured = FEATURED.map(([title]) => features.find((f) => f.title === title)!);
const more = features.filter((f) => !FEATURED.some(([title]) => title === f.title));

// The four steps of a call, drawn as a timeline. The tag is the short log label for each step.
const steps = [
  { tag: "ring", title: "The caller rings your number", text: "AIVA answers straight away, at any hour, with a greeting in your business's name." },
  { tag: "listen", title: "It understands the request", text: "AIVA listens, detects the caller's language and works out what they need." },
  { tag: "act", title: "It completes the task", text: "Booking, rescheduling, an order or a question answered, all in the one call." },
  { tag: "close", title: "It hands over or logs it", text: "A transfer to staff when needed, and a summary of the call left on your dashboard." },
];

// Who it answers for, what it handles, and the languages it speaks.
const audience: [string, readonly string[]][] = [
  ["Answers for", ["Clinics", "Salons", "Restaurants", "Hotels"]],
  ["Handles", ["Appointments", "Rescheduling", "Waitlists", "Pickup orders", "Delivery orders", "SMS reminders", "Staff handover"]],
  ["Speaks", a.languages],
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
  // Breadcrumb plus the AIVA SoftwareApplication (no longer in the global schema); no FAQPage markup here.
  const schema: Record<string, unknown>[] = [
    buildBreadcrumbSchema([
      { name: "Home", item: siteUrl },
      { name: a.name, item: `${siteUrl}/aiva` },
    ]),
    getAivaSchema(),
  ];

  return (
    <div className="kt aiva">
      <JsonLd data={schema} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pt-36 sm:pt-40 lg:pt-44">
        <div className="wrap relative z-10">
          <nav aria-label="Breadcrumb" className="anim-hero mb-12 flex items-center gap-2 text-sm text-[var(--av-t3)]">
            <Link href="/" className="transition-colors hover:text-[var(--av-t1)]">Home</Link>
            <Icon name="chevron" className="size-3 -rotate-90" />
            <span className="text-[var(--av-t1)]">{a.name}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16 xl:gap-24">
            <div>
              <p className="av-eyebrow anim-hero">{a.name} by {brand.name}, an AI voice agent</p>
              <LineReveal
                as="h1"
                className="av-h1 mt-6 text-[var(--av-t1)]"
                lines={["A multilingual", "AI voice agent for", "your business calls"]}
              />
              <p className="av-lead anim-hero mt-8 max-w-xl" style={{ animationDelay: "250ms" }}>
                {a.name} answers every call, around the clock, in the caller&rsquo;s own language. It books appointments, takes orders, answers questions and hands over to your team when a person is needed.
              </p>
              <div className="anim-hero mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "380ms" }}>
                <Button href={a.demoUrl}>Try the demo</Button>
                <BookCallButton variant="outline" placement="aiva_hero" url={siteConfig.booking.calendlyIntroUrl}>
                  Book a call
                </BookCallButton>
              </div>
              <p className="av-meta anim-hero mt-8" style={{ animationDelay: "480ms" }}>
                {a.languages.join(", ")}
              </p>
            </div>

            <figure className="anim-hero mx-auto w-full max-w-[420px]" style={{ animationDelay: "300ms" }}>
              <div className="av-player">
                <AdVideo
                  src="/aiva-voice-agent-demo-4x5-v2.mp4"
                  poster="/aiva-voice-agent-demo-poster.jpg"
                  loop={false}
                  label={`${a.name} demo: a sample call that books an appointment, switches to Spanish, takes a pickup order and ends in a call summary`}
                />
              </div>
              <figcaption className="av-meta mt-4 flex items-center gap-2">
                <span className="av-dot bg-[var(--kt-ok)]" />
                Sample call: a booking, then an order
              </figcaption>
            </figure>
          </div>

          <dl className="av-facts mt-20 grid grid-cols-2 border-t border-[var(--av-line)] sm:mt-24 lg:grid-cols-4">
            {heroFacts.map(([value, label], i) => (
              <Reveal key={label} delay={i * 80} variant="fade" className={`py-6 sm:py-8 ${i % 2 ? "pl-6" : ""} ${i ? "lg:border-l lg:pl-8" : ""} ${i > 1 ? "border-t border-[var(--av-line)] lg:border-t-0" : ""}`}>
                <dt className="av-num text-2xl font-medium text-[var(--av-t1)]">{value}</dt>
                <dd className="av-p mt-2">{label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="h-[clamp(56px,5.5vw,110px)]" />
      </section>

      {/* ---------- Why we built it ---------- */}
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="av-eyebrow">Why we built it</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["The calls a front", "desk can't always", "get to"]} />
            <p className="av-p mt-6 max-w-sm !text-base">Every missed call is a booking, an order or a question that went somewhere else. AIVA is there for the calls your team can&rsquo;t always reach.</p>
          </div>
          <ol className="border-t border-[var(--av-line)]">
            {reasons.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 80} variant="fade" className="av-reason flex gap-6 py-8 sm:gap-8">
                <span className="av-meta av-num pt-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="av-h3 text-[var(--av-t1)]">{item.title}</h3>
                    <span className="av-meta">{item.tag}</span>
                  </div>
                  <p className="av-p mt-3 max-w-xl">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- What it does on a call ---------- */}
      <section id="features" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="av-eyebrow">What it does on a call</p>
              <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["More than a", "voicemail that takes a message"]} />
            </div>
            <p className="av-p max-w-sm !text-base">
              AIVA finishes the job on the call: booking, ordering, answering and, when it should, handing over to a person. It&rsquo;s one of our{" "}
              <Link href="/ai/conversational-ai" className="av-link">conversational AI</Link>{" "}
              builds.
            </p>
          </div>

          <FeatureGrid items={featured.map((f, i) => ({ title: f.title, text: f.text, visual: <AivaScene id={FEATURE_SCENES[i]} /> }))} />

          <ul className="mt-12 grid border-t border-[var(--av-line)] md:grid-cols-2 md:gap-x-16">
            {more.map((f) => (
              <Reveal as="li" key={f.title} variant="fade" className="av-feat flex gap-4 py-6">
                <Icon name={f.icon} className="mt-0.5 size-5 shrink-0 text-[var(--av-t3)]" strokeWidth={1.5} />
                <div>
                  <h3 className="av-h3 text-[var(--av-t1)]">{f.title}</h3>
                  <p className="av-p mt-2">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- How a call works ---------- */}
      <section className="sec av-sec">
        <div className="wrap">
          <p className="av-eyebrow">How a call works</p>
          <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["From ring", "to resolved"]} />
          <ol className="av-tl mt-12 grid sm:mt-16 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} variant="fade">
                <span className="av-meta av-num">{String(i + 1).padStart(2, "0")} {step.tag}</span>
                <h3 className="av-h3 mt-4 text-[var(--av-t1)]">{step.title}</h3>
                <p className="av-p mt-3">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Who it is for, and in which languages ---------- */}
      <section id="businesses" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="av-eyebrow">Who it&rsquo;s for</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["Built for businesses", "that run on calls"]} />
            <p className="av-p mt-6 !text-base">
              From the front desk of a clinic to the phone line of a restaurant, in {a.languages.length} languages. Want the engineering side?{" "}
              <Link href="/portfolio/aiva" className="av-link">See how we built it</Link>.
            </p>
          </div>
          <dl className="av-audience mt-12">
            {audience.map(([label, items]) => (
              <div key={label} className="grid gap-3 py-6 sm:grid-cols-[176px_1fr] sm:gap-8">
                <dt className="av-meta pt-1">{label}</dt>
                <dd className="flex flex-wrap gap-x-8 gap-y-2 text-lg text-[var(--av-t1)]">
                  {items.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Demo & booking ---------- */}
      <section id="demo" className="sec av-sec scroll-mt-24">
        <div className="wrap">
          <div className="av-panel grid gap-10 p-6 sm:p-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16 lg:p-12">
            <div>
              <p className="av-eyebrow">Hear it for yourself</p>
              <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={["Try the demo,", "then book a call"]} />
              <p className="av-p mt-6 max-w-sm !text-base">
                Call the live demo and hear {a.name} answer, book and switch languages. Then book a call with the team that builds it, or{" "}
                <Link href="/contact" className="av-link">talk to our team</Link>.
              </p>
              <div className="mt-8">
                <Button href={a.demoUrl}>Try the live demo</Button>
              </div>
              <ul className="mt-8 flex flex-col gap-3 text-base text-[var(--av-t1)]">
                {["Hear a real booking, start to finish", "Ask it something in another language", "See how setup would work for your business"].map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <Icon name="check" className="size-4 shrink-0 text-[var(--kt-sky)]" strokeWidth={1.5} />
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
      <section className="sec av-sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="av-eyebrow">FAQ</p>
            <LineReveal className="av-h2 mt-5 text-[var(--av-t1)]" lines={[`${a.name},`, "explained"]} />
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="px-[clamp(16px,3.4vw,48px)] pb-[clamp(56px,5.5vw,110px)]">
        <Reveal variant="fade">
          <div className="av-cta px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-20">
            <div className="max-w-3xl">
              <LineReveal className="av-h2" lines={["Answer every call", `with ${a.name}`]} />
              <p className="mt-6 max-w-xl text-lg text-white/85">In every language, around the clock.</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button variant="white" href={a.demoUrl}>Try the demo</Button>
                <BookCallButton variant="ghost" placement="aiva_cta" url={siteConfig.booking.calendlyIntroUrl}>
                  Book a call
                </BookCallButton>
                <Link href="/products" className="text-base text-white underline decoration-1 underline-offset-4">
                  See all our products
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
