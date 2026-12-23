import type { ReactNode } from "react";
import FaqList from "@/components/FaqList";
import Reveal from "@/components/ui/Reveal";

// Sections used by both Academy pages. Styles: academy.css.

export function SectionHead({ title, text, center, action }: { title: ReactNode; text?: string; center?: boolean; action?: ReactNode }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "flex flex-wrap items-end justify-between gap-6"}>
      <div className={center ? "" : "max-w-3xl"}>
        <h2 className="kc-h2 text-white">{title}</h2>
        {text && <p className={`mt-5 text-base leading-relaxed text-[var(--kc-muted)] sm:text-lg ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{text}</p>}
      </div>
      {action}
    </Reveal>
  );
}

export function AcademyFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="sec scroll-mt-24 border-t border-[var(--kc-line)]">
      <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHead title="Questions students ask." />
        </div>
        <FaqList items={items} />
      </div>
    </section>
  );
}

/** Closing call to action; the buttons go in as children. */
export function ClosingBanner({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="px-[clamp(16px,3.4vw,48px)] pb-[clamp(56px,5.5vw,110px)]">
      <Reveal variant="zoom">
        <div className="kc-cta relative overflow-hidden rounded-[32px] px-7 py-16 text-center sm:py-20">
          <div className="kc-dots pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="kc-h2 text-white">{title}</h2>
            <p className="mt-5 text-base text-white/80 sm:text-lg">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
