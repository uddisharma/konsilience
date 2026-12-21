import { batches } from "@/lib/training";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";

// Homepage band for the Academy. Sits below services and case studies, never above them:
// the homepage sells to clients first, the Academy is proof of how deep the team goes.
const POINTS = [
  { icon: "users", title: "Mentors from our team", text: "Engineers who work on client projects." },
  { icon: "code", title: "Weekly code reviews", text: "Every project reviewed on GitHub." },
  { icon: "rocket", title: "A deployed capstone", text: "A live project to show in interviews." },
  { icon: "calendar", title: "3 or 6 months", text: "Live online batches with a mentor." },
];

export default function AcademyBand() {
  const open = batches.find((b) => b.status === "open");
  return (
    <section className="sec bg-black">
      <Reveal variant="zoom" className="wrap">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-[linear-gradient(120deg,#0d0d0d_35%,rgb(var(--brand-deep-rgb))_80%,rgb(var(--brand-mid-rgb)))]">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:p-16">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-5">
                <p className="text-xs font-semibold tracking-[.2em] text-white/60 uppercase">Konsilience Academy</p>
                <h2 className="h3 font-semibold">
                  Learn to code from the team
                  <span className="block text-white/60">that builds our client products.</span>
                </h2>
                <p className="fs-base max-w-lg font-medium text-white/85">
                  Konsilience Academy runs live online batches for students and developers. You get weekly projects, code
                  reviews on GitHub and a deployed capstone at the end.{open ? ` The ${open.name} batch is taking applications.` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/academy" variant="white">Explore the Academy</Button>
                <Button href="/academy/developer-roadmap" variant="outline">See the developer roadmap</Button>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p.title} className="flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/[.06] p-6 backdrop-blur-xl">
                  <span className="grid size-11 place-items-center rounded-xl bg-white text-primary">
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold">{p.title}</span>
                    <span className="mt-1 block text-sm text-white/70">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
