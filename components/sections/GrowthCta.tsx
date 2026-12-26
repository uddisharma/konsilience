import { facts } from "@/lib/content";
import Button from "../ui/Button";
import AdVideo from "../ui/AdVideo";
import Reveal from "../ui/Reveal";

export default function GrowthCta() {
  return (
    <section className="sec bg-black">
      <Reveal variant="zoom" className="wrap">
        <div className="relative overflow-hidden rounded-3xl bg-primary">
          <div className="relative grid items-center lg:grid-cols-[1.25fr_1fr]">
            <div className="flex flex-col gap-12 p-8 sm:p-12 lg:p-16">
              <div className="flex flex-col gap-6">
                <p className="h3 font-normal">
                  From <b className="font-semibold">helpdesks</b> and <b className="font-semibold">legal suites</b>
                  <br />
                  to <b className="font-semibold">field-service</b> and <b className="font-semibold">telehealth</b> apps,
                  <br />
                  we&apos;ve built it before.
                </p>
                <p className="fs-base max-w-xl font-medium text-white">
                  <b className="font-semibold text-white">{facts.projectsDone} projects done</b> across support, legal, HR, real estate, healthcare and construction, built to
                  scale from day one.
                </p>
              </div>
              <div>
                <Button variant="white">Plan your product with us</Button>
              </div>
            </div>
            <div className="relative flex justify-center px-8 pb-8 sm:px-12 sm:pb-12 lg:p-12 lg:pl-0">
              <AdVideo
                src="/konsilience-studio-ad-4x5-v1.mp4"
                poster="/konsilience-studio-ad-poster.jpg"
                label={`${facts.projectsDone} projects built by Konsilience across web, mobile and AI`}
                className="max-w-[420px] rounded-2xl border border-white/15"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
