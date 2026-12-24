import { recognitionImages } from "@/lib/images";
import Reveal, { LineReveal } from "../ui/Reveal";
import SiteImg from "../ui/SiteImg";

// Captions state only what is visible in each photo; add the award category or partnership scope once confirmed.
const CAPTIONS = [
  { title: "ACIC RISE Association", text: "Signing with the Atal Community Innovation Centre at Chandigarh Engineering College." },
  { title: "Times Business Awards", text: "Receiving our recognition on stage." },
];

const STAGGER_MS = 120;

export default function Recognition() {
  return (
    <section aria-labelledby="recognition-h" className="bg-black pb-[clamp(56px,5.5vw,110px)]">
      <div id="recognition-h">
        <LineReveal className="h2 wrap-sm text-center" lines={["Recognition &", "Partnerships"]} />
      </div>
      {/* Column widths follow the photos' aspect ratios, so both are the same height on desktop with nothing cropped. */}
      <div className="wrap mt-10 grid items-start gap-4 sm:mt-14 lg:grid-cols-[2fr_1.245fr]">
        {recognitionImages.map((img, i) => (
          <Reveal key={img.src} as="figure" delay={i * STAGGER_MS} className="overflow-hidden rounded-3xl border border-line bg-card">
            <SiteImg img={img} className="h-auto w-full" />
            <figcaption className="flex flex-col gap-1 p-6">
              <span className="subtitle text-white">{CAPTIONS[i].title}</span>
              <span className="fs-base font-medium text-muted">{CAPTIONS[i].text}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
