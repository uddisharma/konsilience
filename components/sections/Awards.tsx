import Image from "next/image";
import Marquee from "../ui/Marquee";
import { LineReveal } from "../ui/Reveal";

// Award badges from /public/images/badges, scrolling in an endless row, each with a caption.
// To add one: drop the PNG (transparent background) in that folder and add a line here.
// `title` and `by` are the caption under the badge; together they are also its alt text.
const BADGES: { file: string; title: string; by: string; width: number; height: number }[] = [
  { file: "clutch-top", title: "Top Travel Technology Company", by: "Clutch Global Awards · 2025", width: 680, height: 367 },
  { file: "deloitte-top-company", title: "Best Mobile App Development", by: "Deloitte Tech Fast 50 · UAE · 2024 & 2025", width: 662, height: 377 },
  { file: "top-developer-badge", title: "Top Mobile App Developers", by: "TopDevelopers · 2022", width: 669, height: 373 },
];
// The row is repeated so it is always wider than the screen, however few badges there are.
const REPEATS = 4;
const ROW = Array.from({ length: REPEATS }, (_, copy) => BADGES.map((b) => ({ ...b, id: `${copy}-${b.file}` }))).flat();
// Time for one full pass of the row. Higher is slower.
const SCROLL_SECONDS = 110;

export default function Awards() {
  return (
    <section className="sec bg-black">
      <LineReveal className="h2 wrap text-center" lines={["Awards & Recognition"]} />
      <div className="mt-10 sm:mt-12">
        <Marquee duration={SCROLL_SECONDS} fadeEdges>
          {ROW.map((b) => (
            // compact card: small badge on the left, what it is on the right
            <figure key={b.id} className="mr-3 flex shrink-0 items-center gap-5 rounded-2xl border border-line bg-card py-4 pr-8 pl-5 transition-colors duration-300 hover:border-[#5e5e5c] hover:bg-[#232322]">
              {/* The caption already says what the badge is, so the image itself is decorative.
                  Loaded eagerly: the files are small, and lazy loading leaves cards blank as they scroll in. */}
              <Image src={`/images/badges/${b.file}.png`} alt="" width={b.width} height={b.height} sizes="150px" loading="eager" className="h-[68px] w-auto sm:h-[76px]" />
              <figcaption className="whitespace-nowrap">
                <p className="text-[15px] leading-snug font-semibold text-white sm:text-base">{b.title}</p>
                <p className="mt-1 text-xs font-medium text-muted sm:text-sm">{b.by}</p>
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
