import type { ReactNode } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import "./features.css";

type Item = {
  title: string;
  text: string;
  visual: ReactNode;
  /** Makes the title a link to the feature's own page. */
  href?: string;
  /** A short line under the text, such as the use cases. */
  meta?: string;
};

/** Feature cards of a product page: rows of a wide and a narrow card, swapping sides on each row, or equal cards with `even`. */
export default function FeatureGrid({ items, even = false }: { readonly items: Item[]; readonly even?: boolean }) {
  return (
    <div className="fc-grid mt-12 sm:mt-16" data-even={even || undefined}>
      {items.map((f, i) => (
        <Reveal key={f.title} delay={(i % (even ? 3 : 2)) * 80} variant="fade" className="fc-cell">
          <article className="fc">
            {f.visual}
            <div className="fc-text">
              <h3>{f.href ? <Link href={f.href} className="underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white/70">{f.title}</Link> : f.title}</h3>
              <p>{f.text}</p>
              {f.meta && <p className="fc-meta">{f.meta}</p>}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
