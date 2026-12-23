import { siteConfig } from "@/site.config";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";

// Where buyers can check us on third-party sites. Plain profile links only: no ratings, stars or
// award badges until there are real reviews to show. Replaced the old awards row (P0 brief, task 1).
const PROFILES = [
  { name: "Clutch", href: siteConfig.directories.clutch },
  { name: "GoodFirms", href: siteConfig.directories.goodfirms },
  { name: "LinkedIn", href: siteConfig.social.linkedin },
].filter((p) => p.href && !p.href.startsWith("{{")); // skip profiles whose URL is not filled in yet

export default function FindUs() {
  return (
    <section aria-labelledby="find-us-h" className="bg-black py-14 sm:py-16">
      <Reveal className="wrap flex flex-col items-center gap-6 text-center">
        <h2 id="find-us-h" className="text-sm font-semibold text-muted sm:text-base">Find us on</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {PROFILES.map((p) => (
            <li key={p.name}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-[#5e5e5c] hover:bg-[#232322]"
              >
                {p.name}
                <Icon name="upRight" className="size-4 text-muted" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
