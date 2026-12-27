import { projects, type Project } from "./catalog";
import { designStudies, type DesignStudy } from "./designStudies";
import { devStudies, type DevStudy } from "./devStudies";

// One summary shape for all case studies, so every hero, card and "next" link shows them the same way.

/** A picture file, or the two app screens drawn in code (components/ui/PhoneMockups.tsx). */
export type Picture =
  | { src: string; alt: string; width: number; height: number }
  | { phones: string; accent: string; dark: boolean; alt: string };

export type CaseSummary = { slug: string; name: string; status: string; sector: string; intro: string; picture: Picture };

export const scene = (s: { src: string; alt: string }): Picture => ({ ...s, width: 1152, height: 864 });

export const projectSummary = (p: Project): CaseSummary => ({
  slug: p.slug,
  name: p.client,
  status: "Live product",
  sector: p.industry,
  intro: p.text,
  picture: { phones: p.slug, accent: p.accent, dark: p.dark, alt: `Two app screens from ${p.client}` },
});

export const designSummary = (d: DesignStudy): CaseSummary => ({
  slug: d.slug,
  name: d.name,
  status: "Design stage",
  sector: d.who,
  intro: d.intro,
  picture: d.scenes ? scene(d.scenes.fix) : { src: d.photo.src, alt: d.photo.alt, width: 1600, height: 1200 },
});

export const devSummary = (d: DevStudy): CaseSummary => ({ slug: d.slug, name: d.name, status: d.status, sector: d.sector, intro: d.intro, picture: d.screens[0] });

export const projectCases = projects.map(projectSummary);
export const designCases = designStudies.map(designSummary);
export const devCases = devStudies.map(devSummary);
