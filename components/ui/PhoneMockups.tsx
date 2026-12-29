import type { CSSProperties, ReactNode } from "react";

// The phone frame and the real app screens of our own products, for the portfolio, home and product cards.
// Everything is sized in `em` off a container-relative base font, so a phone scales cleanly
// from a small card to the full-width banner.

function StatusBar() {
  return (
    <div className="relative z-20 flex items-center justify-between px-[1.5em] pt-[.95em] pb-[.5em]" style={{ color: "#111" }}>
      <span className="block text-[.7em] leading-[1.25] font-bold">9:41</span>
      <span className="flex items-center gap-[.3em]">
        <svg viewBox="0 0 18 12" className="h-[.62em]" fill="currentColor" aria-hidden>
          <rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[.62em]" fill="currentColor" aria-hidden>
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.3-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.7 1.8l1.3 1.3C5.5 6.3 6.7 5.8 8 5.8Zm0 3.6c.5 0 .9.2 1.2.5L8 11.2 6.8 9.9c.3-.3.7-.5 1.2-.5Z" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-[.62em]" aria-hidden>
          <rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".45" />
          <rect x="2" y="2" width="17" height="8" rx="1.8" fill="currentColor" />
          <rect x="23.5" y="4" width="2" height="4" rx="1" fill="currentColor" opacity=".45" />
        </svg>
      </span>
    </div>
  );
}

export function Phone({ dark, children, className = "", style }: { dark: boolean; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`@container ${className}`} style={style}>
      <div
        className="relative rounded-[15cqw] p-[2.6cqw]"
        style={{
          background: "linear-gradient(145deg,#3a3a3e,#111113 45%,#2a2a2d)",
          boxShadow: "0 0 0 .4cqw #4a4a4f inset, 0 3cqw 8cqw -2cqw rgba(0,0,0,.45), 0 10cqw 20cqw -8cqw rgba(0,0,0,.5)",
        }}
      >
        {/* side buttons */}
        <span className="absolute top-[22%] -left-[.9cqw] h-[7%] w-[1.2cqw] rounded-l-full bg-[#2a2a2d]" />
        <span className="absolute top-[31%] -left-[.9cqw] h-[11%] w-[1.2cqw] rounded-l-full bg-[#2a2a2d]" />
        <span className="absolute top-[27%] -right-[.9cqw] h-[14%] w-[1.2cqw] rounded-r-full bg-[#2a2a2d]" />
        <div className="relative flex aspect-[9/19.5] flex-col overflow-hidden rounded-[12.5cqw] text-[4.3cqw]" style={{ background: dark ? "#0d0d0f" : "#fff" }}>
          {/* dynamic island */}
          <span className="absolute top-[.7em] left-1/2 z-30 h-[1.75em] w-[6.2em] -translate-x-1/2 rounded-full bg-black" />
          {children}
          {/* home indicator + glass sheen */}
          <span className="absolute bottom-[.6em] left-1/2 z-30 h-[.3em] w-[7em] -translate-x-1/2 rounded-full" style={{ background: dark ? "rgba(255,255,255,.55)" : "rgba(0,0,0,.35)" }} />
          <span className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(115deg,rgba(255,255,255,.14)_0%,transparent_28%,transparent_70%,rgba(255,255,255,.05)_100%)]" />
        </div>
      </div>
    </div>
  );
}

/** A real screen of one of our own products, 780 × 1690, with room for the status bar at its top.
    Taken from the product's own site or film; see public/images/portfolio/screens. */
const RealScreen = ({ src }: { src: string }) => (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element -- fills the phone, already an optimised WebP */}
    <img src={`/images/portfolio/screens/${src}.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
    <StatusBar />
  </>
);

/** Two screens per product in `projects` (lib/catalog.ts), by slug. */
export const phoneScreens: Record<string, { front: ReactNode; back: ReactNode }> = {
  aiva: { front: <RealScreen src="aiva-booking" />, back: <RealScreen src="aiva-summary" /> },
  "trasys-ai": { front: <RealScreen src="trasys-ai-cost" />, back: <RealScreen src="trasys-traces" /> },
};
