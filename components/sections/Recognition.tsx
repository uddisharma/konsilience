import { recognitionImages } from "@/lib/images";
import Reveal, { LineReveal } from "../ui/Reveal";
import SiteImg from "../ui/SiteImg";

// The caption states only what is visible in the photo; add the partnership scope once confirmed.
const CAPTIONS = [
  { title: "ACIC RISE Association", text: "Signing with the Atal Community Innovation Centre at Chandigarh Engineering College." },
];

export default function Recognition() {
  return (
    <section aria-labelledby="recognition-h" className="bg-black pb-[clamp(56px,5.5vw,110px)]">
      <div id="recognition-h">
        <LineReveal className="h2 wrap-sm text-center" lines={["Partnerships"]} />
      </div>
      <div className="wrap-sm mt-10 sm:mt-14">
        {recognitionImages.map((img, i) => (
          <Reveal key={img.src} as="figure" className="overflow-hidden rounded-3xl border border-line bg-card">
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
