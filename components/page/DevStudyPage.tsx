import { devCases, devSummary } from "@/lib/caseStudies";
import { serviceList } from "@/lib/catalog";
import type { DevStudy } from "@/lib/devStudies";
import { Architecture, CaseBreadcrumb, CaseEnd, CaseHero, Challenge, Note, Screens, Section, Solution, Steps, TableSection, TechStack } from "./CaseStudy";
import { SectionHead } from "./Blocks";

const SERVICE = "Web & Mobile Apps";

/** A development case study that is in progress or planned. The goals section shows estimates or targets, never results. */
export default function DevStudyPage({ study: s }: { readonly study: DevStudy }) {
  const item = devSummary(s);
  const service = serviceList.find((x) => x.name === SERVICE);
  const serviceHref = service && `/services/${service.slug}`;
  return (
    <>
      <CaseBreadcrumb item={item} />
      <CaseHero item={item} title={s.headline} glance={[["Status", s.status], ...s.glance]} action={serviceHref ? { label: "Our app development service", href: serviceHref } : undefined} />
      <Challenge title={s.challengeTitle} intro={s.problemIntro} problems={s.problems} />
      <Solution title={s.solutionTitle} text="How it works, step by step." steps={s.steps} example={s.example} />

      <TableSection title={[s.partsTitle]} head={["Part", "Who uses it", "What it does"]} rows={s.parts}>
        {s.partsNote && <Note>{s.partsNote}</Note>}
      </TableSection>
      {s.joining && (
        <Section>
          <SectionHead title={[s.joining.title]} />
          <div className="mt-12"><Steps items={s.joining.steps} /></div>
        </Section>
      )}
      {s.extras?.map((e) => (
        <TableSection key={e.title} title={[e.title]} text={e.text} head={e.head} rows={e.rows}>
          {e.note && <Note>{e.note}</Note>}
        </TableSection>
      ))}

      <Screens text={s.screensText} items={s.screens} />
      <Architecture text={s.architecture.text} note={s.architecture.note} picture={s.architecture} />
      <TechStack
        rows={s.tech.map(([label, tech, job]) => ({ label, items: tech.split(", "), job }))}
        note={s.techNote}
        links={[...(serviceHref ? [{ label: `Explore our ${SERVICE} services`, href: serviceHref }] : []), ...(s.related ?? [])]}
      />
      <TableSection title={["Hard parts and", "how they are handled"]} head={["Hard part", "How the system handles it"]} rows={s.hardParts} />
      <TableSection title={[s.goals.title]} text={s.goals.text} head={s.goals.head} rows={s.goals.rows}>
        {s.goals.delivery && <Note><strong className="font-semibold text-white">Delivery estimate:</strong> {s.goals.delivery}</Note>}
        {!s.plan && s.note && <Note>{s.note}</Note>}
      </TableSection>
      {s.plan && (
        <Section>
          <SectionHead title={["Delivery plan"]} />
          <div className="mt-12"><Steps items={s.plan} /></div>
          {s.note && <Note>{s.note}</Note>}
        </Section>
      )}
      <CaseEnd item={item} group={devCases} ctaTitle={s.ctaTitle} />
    </>
  );
}
