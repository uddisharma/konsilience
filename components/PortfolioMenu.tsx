import Link from "next/link";
import type { NavItem } from "@/lib/content";

// Longer groups stop here on desktop, so the menu fits a laptop screen; the link below each column leads to the rest.
const MAX_LINKS = 3;

/** Portfolio in the header: one column per practice, each a plain list of names and one-line descriptions.
    The columns share their rows, so the lists line up even when a heading text wraps. */
export default function PortfolioMenu({ item }: { readonly item: NavItem }) {
  return (
    <div className="grid flex-1 grid-cols-3 grid-rows-[auto_1fr_auto] gap-x-8 xl:gap-x-12">
      {item.groups.map((g) => (
        <div key={g.title} className="row-span-3 grid min-w-0 grid-rows-subgrid">
          <div>
            <p className="text-xl font-semibold tracking-[-.015em]">{g.title}</p>
            {g.text && <p className="mt-1.5 text-sm leading-relaxed text-black/60">{g.text}</p>}
          </div>
          <ul className="mt-4 mb-4 space-y-1">
            {g.links.slice(0, MAX_LINKS).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group block rounded-xl px-4 py-2.5 transition-colors hover:bg-black/[.04]">
                  <span className="block text-[15px] font-semibold text-[#111] transition-colors group-hover:text-primary">{l.label}</span>
                  {l.text && <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-black/60">{l.text}</span>}
                </Link>
              </li>
            ))}
          </ul>
          {g.href && (
            <Link href={g.href} className="w-fit px-4 text-sm font-semibold text-primary underline-offset-4 hover:underline">
              {g.cta ?? "View all"} →
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}
