import type { CSSProperties } from "react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import Icon from "./ui/Icon";
import ProductLogo from "./ui/ProductLogo";

// Faint grid over a light brand-blue tint, the same on every card.
const CARD_BACKGROUND = "linear-gradient(rgba(0,0,0,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.045) 1px,transparent 1px),linear-gradient(rgb(var(--brand-rgb) / .04),rgb(var(--brand-rgb) / .14))";

/** Card in the header's Products menu: icon, name, one line and the link to its page. Same blue hover on every card, as on the site's other cards. */
export default function ProductCard({ product: p, index }: { readonly product: Product; readonly index: number }) {
  return (
    <Link
      href={p.href}
      className="anim-fade-up group relative flex flex-col overflow-hidden rounded-3xl border border-black/[.08] p-5 transition-[translate,border-color] duration-500 hover:-translate-y-1 hover:border-primary xl:p-6"
      style={{ animationDelay: `${index * 60}ms`, backgroundImage: CARD_BACKGROUND, backgroundSize: "48px 48px,48px 48px,auto" } as CSSProperties}
    >
      <ProductLogo product={p} className="size-12 rounded-2xl" />
      <span className="mt-6 text-lg font-semibold text-[#111] transition-colors group-hover:text-primary">{p.name}</span>
      <span className="mt-1.5 text-sm leading-relaxed text-black/65">{p.line}</span>
      <span className="mt-auto flex items-center gap-2 pt-6 text-[15px] font-semibold">
        <Icon name="upRight" className="size-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        <span className="text-[#111] transition-colors group-hover:text-primary">Learn more</span>
      </span>
    </Link>
  );
}
