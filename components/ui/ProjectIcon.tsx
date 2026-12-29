import { MARKS } from "./ProductLogo";

/** The official logo of one of our products. Decorative: the product's name always stands next to it. */
export default function ProjectIcon({ slug, className = "size-6" }: { readonly slug: string; readonly className?: string }) {
  const mark = MARKS[slug];
  if (!mark) return null;
  return (
    <span className={`grid place-items-center rounded-[26%] text-white ring-1 ring-white/20 ${className}`} style={{ background: mark.tile }} aria-hidden>
      <svg viewBox={mark.viewBox} fill="currentColor" stroke={mark.round ? "currentColor" : undefined} strokeWidth={mark.round} strokeLinejoin="round" className="size-[60%]"><path d={mark.path} /></svg>
    </span>
  );
}
