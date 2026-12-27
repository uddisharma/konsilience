import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DesignStudyPage from "@/components/page/DesignStudyPage";
import DevStudyPage from "@/components/page/DevStudyPage";
import ProjectPage from "@/components/page/ProjectPage";
import { projects } from "@/lib/catalog";
import { designStudies, findDesignStudy } from "@/lib/designStudies";
import { devStudies, findDevStudy } from "@/lib/devStudies";
import { ogImage } from "@/lib/images";
import { siteUrl } from "@/lib/routes";

const find = (slug: string) => projects.find((p) => p.slug === slug);

export function generateStaticParams() {
  return [...projects, ...designStudies, ...devStudies].map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const slug = (await params).slug;
  const dev = findDevStudy(slug);
  const d = findDesignStudy(slug) ?? dev;
  if (d) {
    const url = `${siteUrl}/portfolio/${d.slug}`;
    const title = d.seoTitle;
    const share = { url: `${siteUrl}/og?title=${encodeURIComponent(d.name)}&subtitle=${encodeURIComponent(dev ? `${dev.sector}, ${dev.status.toLowerCase()}` : "AI automation, design stage")}`, width: 1200, height: 630, alt: d.name };
    return {
      title,
      description: d.seoDescription,
      alternates: { canonical: url },
      openGraph: { title: `${title} | Konsilience`, description: d.seoDescription, url, images: [share] },
      twitter: { card: "summary_large_image", title: `${title} | Konsilience`, description: d.seoDescription, images: [share.url] },
    };
  }
  const p = find(slug);
  if (!p) return {};
  const url = `${siteUrl}/portfolio/${p.slug}`;
  // real screenshot cover when we have one, otherwise the generic text card from /og
  const share = ogImage(`/portfolio/${p.slug}`) ?? {
    url: `${siteUrl}/og?title=${encodeURIComponent(p.client + " Case Study")}&subtitle=${encodeURIComponent(p.category)}`,
    width: 1200,
    height: 630,
    alt: `${p.client} Case Study`,
  };
  // Short client names (e.g. "AIVA Case Study", 15 chars) make a thin title; append the category
  // for those so the title carries the extra keyword, while long client names stay as-is.
  const baseTitle = `${p.client} Case Study`;
  const pageTitle = p.seoTitle ?? (baseTitle.length < 24 ? `${baseTitle}: ${p.category}` : baseTitle);
  return {
    title: pageTitle,
    description: p.seoDescription ?? `${p.text} Built by Konsilience.`,
    keywords: [p.client, p.category, p.service, p.industry, ...p.tech, "Case Study", "Konsilience Portfolio"],
    alternates: { canonical: url },
    openGraph: {
      title: `${pageTitle} | Konsilience`,
      description: p.text,
      url,
      images: [share],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | Konsilience`,
      description: p.text,
      images: [share.url],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/portfolio/[slug]">) {
  const slug = (await params).slug;
  const study = findDesignStudy(slug);
  if (study) return <DesignStudyPage study={study} />;
  const dev = findDevStudy(slug);
  if (dev) return <DevStudyPage study={dev} />;
  const p = find(slug);
  if (!p) notFound();
  return <ProjectPage p={p} />;
}
