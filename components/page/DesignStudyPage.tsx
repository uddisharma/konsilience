import { Fragment } from "react";
import { designCases, designSummary, scene } from "@/lib/caseStudies";
import { serviceList } from "@/lib/catalog";
import type { DesignStudy } from "@/lib/designStudies";
import { Architecture, CaseBreadcrumb, CaseEnd, CaseHero, Challenge, Note, Solution, TableSection, TechStack } from "./CaseStudy";

const arrow = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Right = () => <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden {...arrow}><path d="M3 8h10M9 4l4 4-4 4" /></svg>;
const Down = () => <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden {...arrow}><path d="M8 3v10M4 9l4 4 4-4" /></svg>;
const Up = () => <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden {...arrow}><path d="M8 13V3M4 7l4-4 4 4" /></svg>;

/** The three-stage diagram from the design document: stages are rows, nodes are joined by arrows, and the one step
    where a person decides is filled with the brand blue. Rows stack on a phone. */
function Flow({ flow }: { readonly flow: DesignStudy["flow"] }) {
  return (
    <figure aria-label={flow.title} className="@container">
      <figcaption className="mb-6 text-xl font-semibold">{flow.title}</figcaption>
      {flow.stages.map((s, i) => (
        <div key={s.name}>
          <div className="grid gap-3 border-t border-line py-6">
            <p className="text-sm font-semibold text-white/65">{s.name}</p>
            <ol className="flex flex-col gap-3 @xl:flex-row @xl:items-stretch @xl:gap-0">
              {s.nodes.map((n, j) => (
                <Fragment key={n.title}>
                  <li className={`flex-1 rounded-xl px-4 py-3.5 ${n.decides ? "bg-primary text-white" : "border border-line"}`}>
                    <p className="text-[15px] font-semibold">{n.title}</p>
                    <p className={`mt-1 text-sm leading-relaxed ${n.decides ? "text-white" : "text-white/65"}`}>{n.text}</p>
                  </li>
                  {j < 2 && <span className="hidden place-items-center px-1.5 text-white/40 @xl:grid"><Right /></span>}
                </Fragment>
              ))}
            </ol>
          </div>
          {i < 2 && (
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 pb-6 text-sm text-white/65">
              {i === 1 && <span className="inline-flex items-center gap-2"><Up /> {flow.loop}</span>}
              <span className="inline-flex items-center gap-2"><Down /> {flow.forward[i]}</span>
            </div>
          )}
        </div>
      ))}
      <p className="border-t border-line pt-5 text-sm text-white/65">{flow.base}</p>
    </figure>
  );
}

const SERVICE = "AI Agents & Workflow Automation";

/** A design-stage AI automation study. It has no results yet, so that section lists what will be measured. */
export default function DesignStudyPage({ study: s }: { readonly study: DesignStudy }) {
  const item = designSummary(s);
  const service = serviceList.find((x) => x.name === SERVICE);
  const serviceHref = service && `/services/${service.slug}`;
  return (
    <>
      <CaseBreadcrumb item={item} />
      <CaseHero
        item={item}
        title={s.headline}
        glance={[
          ["Status", item.status],
          ["Who it helps", s.who],
          ["Service", SERVICE],
          ["Test plan", s.testSet],
          ["Stack", s.tech.slice(0, 4).join(", ")],
          ["Results", "Not measured yet"],
        ]}
        caption={s.scenes ? undefined : `Photo: ${s.photo.credit}, ${s.photo.license}, via Wikimedia Commons`}
        action={serviceHref ? { label: "Our AI automation service", href: serviceHref } : undefined}
      />
      <Challenge title={s.challengeTitle} intro={s.problemIntro} problems={s.problems} picture={s.scenes && scene(s.scenes.problem)} />
      <Solution title={s.solutionTitle} text="The steps, in order. A person still makes every important decision." steps={s.steps} picture={s.scenes && scene(s.scenes.fix)} example={s.example} />
      <Architecture note={s.flow.note}><Flow flow={s.flow} /></Architecture>
      <TechStack rows={[{ label: "Core technologies", items: s.tech }]} links={serviceHref ? [{ label: `Explore our ${SERVICE} services`, href: serviceHref }] : []} />
      <TableSection title={["Hard parts and", "how they are handled"]} head={["Hard part", "How the system handles it"]} rows={s.hardParts}>
        {s.hardNote && <Note>{s.hardNote}</Note>}
      </TableSection>
      <TableSection
        title={["The results"]}
        text={`Not measured yet. The system is at the design stage, so there are no results to report. This is how we will test it: ${s.proof.text.charAt(0).toLowerCase()}${s.proof.text.slice(1)}`}
        head={["What to measure", "How", "Result"]}
        rows={s.proof.rows.map(([measure, how]) => [measure, how, "Not measured yet"])}
      >
        {s.proof.extra && <Note>{s.proof.extra}</Note>}
      </TableSection>
      <CaseEnd item={item} group={designCases} ctaTitle={s.ctaTitle} />
    </>
  );
}
