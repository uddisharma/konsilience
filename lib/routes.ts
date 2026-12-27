import { designStudies } from "./designStudies";
import { devStudies } from "./devStudies";
import { aiSolutions, industryList, jobs, posts, projects, serviceList } from "./catalog";
import { brand } from "./content";
import { DELIVERY_APP_NAME, RIDE_APP_NAME } from "./products";
import { countryHubs, regionalServicesList } from "./regionalServiceData";

import { siteConfig } from "@/site.config";

export const siteUrl = siteConfig.siteUrl;

type Route = { label: string; href: string; updated?: string };

// Every public page, grouped. Feeds both /sitemap (HTML) and /sitemap.xml.
export const routeGroups: { title: string; links: Route[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/about/team" },
      { label: "How We Work", href: "/how-we-work" },
      { label: "Careers", href: "/careers" },
      { label: "Compliance", href: "/compliance" },
      { label: "Security", href: "/security" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Academy",
    links: [
      { label: "Konsilience Academy", href: "/academy" },
      { label: "Developer Roadmap", href: "/academy/developer-roadmap" },
    ],
  },
  { title: "Services", links: [{ label: "All Services", href: "/services" }, { label: "Digital Marketing & Growth", href: "/digital" }, ...serviceList.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))] },
  { title: "Products", links: [{ label: "All Products", href: "/products" }, { label: `${RIDE_APP_NAME} (Ride-Hailing App)`, href: "/ride-hailing", updated: "2026-12-27" }, { label: `${DELIVERY_APP_NAME} (Delivery App)`, href: "/delivery", updated: "2026-12-27" }, { label: "App Like Uber: How to Launch Your Own", href: "/app-like-uber", updated: "2026-12-27" }, { label: "App Like Talabat: How to Launch Your Own", href: "/app-like-talabat", updated: "2026-12-27" }] },
  { title: "AI", links: [{ label: brand.product.name, href: "/trasys" }, { label: siteConfig.aiva.name, href: "/aiva" }, ...aiSolutions.map((a) => ({ label: a.name, href: `/ai/${a.slug}` }))] },
  { title: "Industries", links: [{ label: "All Industries", href: "/industries" }, ...industryList.map((i) => ({ label: i.name, href: `/industries/${i.slug}` }))] },
  {
    // Per-country overviews moved into the /<code> hubs (regional consolidation, 2026-12-24); the
    // /locations/<slug> pages now 301 to those hubs, so only the /locations index is linked here.
    title: "Markets we serve",
    links: [
      { label: "All Locations", href: "/locations" },
      ...Object.values(countryHubs).map((c) => ({ label: c.name, href: `/${c.code}` })),
    ],
  },
  {
    title: "Regional Hubs & Services",
    links: [
      ...Object.values(countryHubs).map((c) => ({
        label: `${c.name} Digital Engineering Hub`,
        href: `/${c.code}`,
      })),
      ...regionalServicesList.map((r) => ({
        label: `${r.h1}`,
        href: `/${r.countryCode}/${r.serviceSlug}`,
      })),
      ...regionalServicesList
        .filter((r) => r.arabic)
        .map((r) => ({
          label: `${r.arabic!.h1} (AR)`,
          href: `/${r.countryCode}/${r.serviceSlug}/ar`,
        })),
    ],
  },
  { title: "Portfolio", links: [{ label: "All Case Studies", href: "/portfolio" }, ...projects.map((p) => ({ label: p.client, href: `/portfolio/${p.slug}` })), ...[...devStudies, ...designStudies].map((d) => ({ label: d.name, href: `/portfolio/${d.slug}` }))] },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/blog" },
      ...posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}`, updated: p.date })),
    ],
  },
  { title: "Open Roles", links: jobs.map((j) => ({ label: j.title, href: `/careers/${j.slug}` })) },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];
