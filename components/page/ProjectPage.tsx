import JsonLd from "@/components/JsonLd";
import { designCases, projectCases, projectSummary } from "@/lib/caseStudies";
import { industryList, serviceList, type Project } from "@/lib/catalog";
import { buildCaseStudySchema } from "@/lib/schema";
import { CaseEnd, CaseHero, Challenge, Screens, Solution, TableSection, TechStack } from "./CaseStudy";

/** A delivered product, in the same format as the other case studies. */
export default function ProjectPage({ p }: { readonly p: Project }) {
  const item = projectSummary(p);
  const service = serviceList.find((s) => s.name === p.service);
  const industry = industryList.find((i) => i.name.toLowerCase() === p.industry.toLowerCase());
  const host = p.url && new URL(p.url).hostname.replace(/^www\./, "");
  return (
    <>
      <JsonLd data={buildCaseStudySchema(p)} />
      <CaseHero
        item={item}
        title={p.headline}
        glance={[
          ["Status", item.status],
          ["Industry", p.industry, industry && `/industries/${industry.slug}`],
          ["Category", p.category],
          ["Product", p.style],
          ["Platforms", p.platforms.join(", ")],
          ...(p.url && host ? [["Website", host, p.url] as const] : []),
        ]}
        action={p.url ? { label: "Visit live platform", href: p.url } : undefined}
      />
      <Challenge title={p.challengeTitle} intro={p.challenge} />
      <Solution title="What we built" text={p.about} steps={p.solution} ordered={false} />
      <Screens text={`Two screens from ${p.client}.`} items={[item.picture]} />
      <TechStack
        rows={[
          { label: "Core technologies", items: p.tech },
          { label: "Integrations and tools", items: p.tools },
          { label: "Platforms", items: p.platforms },
        ]}
        links={[
          ...(p.slug === "aiva" ? [{ label: "See the AIVA product page", href: "/aiva" }] : []),
          ...(service ? [{ label: `Explore our ${service.name} services`, href: `/services/${service.slug}` }] : []),
          ...(industry ? [{ label: `Explore ${industry.name} software & AI solutions`, href: `/industries/${industry.slug}` }] : []),
        ]}
      />
      <TableSection title={["The outcome"]} head={["Outcome", "What it covers"]} rows={p.metrics.map(([v, l]) => [v, l.charAt(0).toUpperCase() + l.slice(1)])} />
      <CaseEnd item={item} group={[...projectCases, ...designCases]} ctaTitle={`Planning a product like ${p.client}?`} />
    </>
  );
}
