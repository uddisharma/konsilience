// All site copy lives here so the brand and content can be swapped in one place.
import type { StatVisualName } from "@/components/ui/StatVisual";
import { products } from "./products";
import { officeAddressLines, siteConfig, telHref } from "@/site.config";

// Contact details, links and IDs come from site.config.ts; only copy lives here.
export const brand = {
  name: siteConfig.company.name,
  // Our own product
  product: {
    name: siteConfig.trasys.name,
    url: siteConfig.trasys.siteUrl,
    short: "AI observability platform",
    tagline: "See every signal your AI stack produces: traces, token spend, loops and incidents in one place.",
  },
  tagline: "An AI-first product studio. A small senior team building SaaS platforms, apps and AI systems.",
  teamSince: siteConfig.company.teamSince, // team formed + first project; not the incorporation year
  phone: siteConfig.contact.inPhone, // display format
  phoneHref: telHref(siteConfig.contact.inPhone).slice("tel:".length), // used in tel: links
  usPhone: siteConfig.contact.usPhone,
  usPhoneHref: telHref(siteConfig.contact.usPhone).slice("tel:".length),
  email: siteConfig.contact.salesEmail,
};

import { designStudies } from "./designStudies";
import { devStudies } from "./devStudies";
import { industryList, projects, serviceCategories, serviceList, slugify, type Project } from "./catalog";

// Project count shown across the site: the real number of case studies in the catalog (no inflated claim).
const CLAIMED_PROJECT_COUNT = projects.length;

export const facts = {
  platforms: `${CLAIMED_PROJECT_COUNT}+`,
  projectsDone: `${CLAIMED_PROJECT_COUNT}+`,
  industries: new Set(projects.map((p) => p.industry)).size,
  technologies: new Set(projects.flatMap((p) => p.tech)).size,
};

export type NavLink = { label: string; href: string; text?: string; note?: string }; // text: one-line description; note: small suffix after the label
export type NavGroup = { title: string; icon?: string; text?: string; href?: string; links: NavLink[] };
export type NavItem = {
  label: string;
  href: string;
  groups: NavGroup[];
  featured?: { title: string; text: string; href: string };
  tabs?: boolean; // desktop layout: groups listed on the left, the chosen group's links on the right (Services, Portfolio)
  maxLinks?: number; // with tabs: links shown per group on desktop; the mobile menu lists them all (Portfolio)
  wideOnly?: boolean; // header shows it only on screens wider than a 12-inch laptop (About)
  products?: boolean; // desktop layout: one card per product (Products)
  activeOn?: string[]; // pages that light up this item even though they sit outside its href (Products)
  plain?: boolean; // a plain link with no mega menu (Academy); groups stay empty
  afterDivisions?: boolean; // desktop bar: shown after the Konsilience Digital button (Insights)
};

// Which service category a case study belongs to, by matching its `service` to serviceList.
const categoryOf = (p: Project) => serviceList.find((s) => s.name === p.service)?.category ?? p.category;

// The Portfolio menu: AI work in its own tab, everything else we built under Development. These products are filed as
// SaaS or apps but have AI features (see their case studies), so here they sit with the AI work, with a line saying why.
const AI_FEATURE_TEXT: Record<string, string> = {
};
const aiProjects = projects.filter((p) => categoryOf(p) === "AI & Automation" || p.slug in AI_FEATURE_TEXT)
  .sort((a, b) => Number(a.slug in AI_FEATURE_TEXT) - Number(b.slug in AI_FEATURE_TEXT)); // AI products first
const devProjects = projects.filter((p) => !aiProjects.includes(p));
const projectLink = (p: Project): NavLink => ({ label: p.client, href: `/portfolio/${p.slug}`, text: AI_FEATURE_TEXT[p.slug] ?? p.category });
// One-line versions of the service descriptions, short enough for the Portfolio menu.
const MARKETING_MENU_TEXT: Record<string, string> = {
  "Website & SEO Audit": "Find what holds your website back",
  "SEO & Local SEO": "Rank where your customers search",
  "Performance Marketing": "Paid search and social campaigns",
  "Content & Social Media": "Articles and posts that build trust",
  "AI Marketing Automation": "Capture and follow up with leads",
};

export const nav: NavItem[] = [
  // Our four products, from lib/products.ts.
  {
    label: "Products",
    href: "/products",
    products: true,
    activeOn: ["/trasys", "/aiva", "/ride-hailing", "/delivery", "/app-like-uber", "/app-like-talabat"],
    groups: [{ title: "Our products", links: products.map((p) => ({ label: p.name, href: p.href })) }],
  },
  {
    label: "Services",
    href: "/services",
    groups: serviceCategories.map((c) => ({
      title: c.name,
      icon: c.icon,
      text: c.text,
      href: `/services#${slugify(c.name)}`,
      links: serviceList.filter((s) => s.category === c.name).map((s) => ({ label: s.name, href: `/services/${s.slug}`, text: s.short, note: s.note })),
    })),
    tabs: true,
  },
  {
    label: "Portfolio",
    href: "/portfolio",
    groups: [
      {
        title: "Development",
        icon: "code",
        text: "SaaS platforms, web and mobile apps.",
        href: "/portfolio",
        // The six development case studies, in progress or planned (their text says which). They do not count as projects done.
        links: [...devProjects.map(projectLink), ...devStudies.map((d) => ({ label: d.name, href: `/portfolio/${d.slug}`, text: d.does }))],
      },
      {
        title: "AI Automation & Integrations",
        icon: "agent",
        text: "AI agents and tools in real products.",
        href: "/portfolio",
        // The AI automation designs (lib/designStudies.ts). They are designs, not delivered projects, so they live outside `projects`
        // and out of the "projects done" count. The delivered AI projects stay on /portfolio.
        links: designStudies.map((d) => ({ label: d.name, href: `/portfolio/${d.slug}`, text: d.does })),
      },
      // No marketing case studies in the catalog yet, so this tab lists the services themselves.
      {
        title: "Digital Marketing",
        icon: "chart",
        text: "Get found and win more customers.",
        href: "/digital",
        links: [
          ...serviceList.filter((s) => s.category === "Digital Marketing").map((s) => ({ label: s.name, href: `/services/${s.slug}`, text: MARKETING_MENU_TEXT[s.name] ?? s.short })),
          { label: "Free SEO Audit", href: "/free-seo-audit", text: "A free review of your website" },
        ],
      },
    ],
    featured: { title: `${CLAIMED_PROJECT_COUNT}+ projects done`, text: "SaaS products, apps and AI tools our team has designed and built.", href: "/portfolio" },
    tabs: true,
    maxLinks: 8,
  },
  {
    label: "About",
    href: "/about",
    wideOnly: true,
    groups: [
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Our Team", href: "/about/team" },
          { label: "How We Work", href: "/how-we-work" },
          { label: "Careers", href: "/careers" },
        ],
      },
      {
        title: "Trust",
        links: [
          { label: "Portfolio", href: "/portfolio" },
          { label: "Compliance", href: "/compliance" },
          { label: "Security", href: "/security" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        title: "Markets we serve",
        links: [
          { label: "All markets", href: "/locations" },
          { label: "Dubai, UAE", href: "/ae" },
          { label: "Canada", href: "/ca" },
          { label: "USA", href: "/us" },
          { label: "United Kingdom", href: "/uk" },
        ],
      },
    ],
    featured: { title: "Markets we serve", text: "Senior offshore engineering pods delivering across Dubai, North America, UK and Europe.", href: "/locations" },
  },
  // Our training arm: a plain top-level link after About, kept apart from the client menus.
  { label: "Academy", href: "/academy", groups: [], plain: true },
  // The blog, under the name most studios use for it.
  { label: "Insights", href: "/blog", groups: [], plain: true, afterDivisions: true },
];

// Dedicated header button for the Digital practice, shown last, after the nav links. AI is no longer a header
// button: it is the AI Solutions service page, reached from the Services menu (2026-12-27).
export const navDivisions = [
  { name: "Digital", href: "/digital", shine: true }, // animated highlight sweep on the label
];

// Capability chips in the hero marquee.
export const heroTags = [
  ["AI agents", "RAG · Copilots · Automation", "agent"],
  ["SaaS", "Multi-tenant platforms", "layers"],
  ["Mobile", "iOS · Android · Flutter", "mobile"],
  ["Web", "Next.js · React · Node", "code"],
  ["Cloud", "AWS · Azure · GCP", "cloud"],
  ["MVP", "Idea to launch in weeks", "rocket"],
  ["Design", "UX · UI · Prototypes", "pen"],
];

// Home page service cards: one per main service, linking to each of its services. Titles are split over two lines.
const HOME_SERVICE_TITLES: Record<string, [string, string]> = {
  "AI & Automation": ["AI &", "Automation"],
  "Cloud & DevOps": ["Cloud &", "DevOps"],
  Security: ["Security &", "Compliance"],
  "Product Engineering": ["Product", "Engineering"],
  "Digital Marketing": ["Digital", "Marketing"],
};
export const services = serviceCategories.map((c) => ({
  icon: c.icon,
  title: HOME_SERVICE_TITLES[c.name],
  text: c.text,
  links: serviceList.filter((x) => x.category === c.name).map((x): [string, string] => [x.name, `/services/${x.slug}`]),
}));

// Portfolio cards on the home page come from the project catalog.
export const caseStudies = projects;

export const stats: { value: number; suffix: string; label: string[]; text: string; visual: StatVisualName }[] = [
  { value: CLAIMED_PROJECT_COUNT, suffix: "+", label: ["Projects", "done"], text: "SaaS products, web applications, mobile apps and AI systems built for clients globally", visual: "devices" },
  { value: facts.industries, suffix: "", label: ["Industries", "served"], text: "from customer support and legal to construction, travel and beauty", visual: "industries" },
  { value: facts.technologies, suffix: "+", label: ["Technologies", "in production"], text: "modern web, mobile, cloud and AI tools used across our builds", visual: "network" },
  { value: new Date().getFullYear() - brand.teamSince, suffix: "+", label: ["Years", "building"], text: `our team has shipped products since ${brand.teamSince}, from first MVP to multi-tenant SaaS`, visual: "timeline" },
];

// Trasys AI feature pillars shown on the home page.
export const aiPillars = [
  { icon: "eye", title: "LLM Observability", items: ["LLM call tracing", "Token cost tracking", "Runaway loop detection"] },
  { icon: "chart", title: "Ops Intelligence", items: ["Distributed tracing", "Log pattern clustering", "Slack alerts & on-call routing"] },
];

// Real client quotes only. The testimonial sections stay hidden while this list is empty.
export const testimonials: { quote: string; name: string; role: string }[] = [];

// Client video reviews on the home page. Real recordings only, used with the client's permission.
// The section stays hidden while this list is empty.
// Put the files in /public/videos/reviews/ (MP4, ideally under 15 MB each) with a poster frame (JPG).
export type VideoReview = {
  video: string; // e.g. "/videos/reviews/jane-doe.mp4"
  poster: string; // still frame shown before play, e.g. "/videos/reviews/jane-doe.jpg"
  name?: string; // shown on the card when given
  role?: string; // job title and company, e.g. "CTO, Acme"
  quote?: string; // one line said in the video, shown above the name
};
export const videoReviews: VideoReview[] = [
  // TODO: add this client's name and role (not known when the video was added).
  { video: "/videos/reviews/tourist-testimonial.mp4", poster: "/videos/reviews/tourist-testimonial.jpg" },
];

export const compliance = [
  { title: "Data Privacy & Protection", items: ["GDPR", "CCPA", "HIPAA"] },
  { title: "Security & Risk Management", items: ["ISO/IEC 27001", "PCI DSS", "NIST"] },
  { title: "AI & Technology-Specific Regulations", items: ["EU AI Act", "AI Ethics Frameworks", "ISO/IEC 42001", "Blockchain Compliance", "IoT Security"] },
  { title: "Industry-Specific Standards", items: ["SOX", "FTC Safeguards Rule", "ISO 9001", "ISO 22301"] },
  { title: "Global & Regulatory Frameworks", items: ["ISO 22301", "ISO 27001", "GDPR", "ISO 14001"] },
  { title: "Compliance for Cloud & SaaS", items: ["CSA Cloud Controls Matrix", "SOC 2"] },
];

export const industries = industryList;

export const faqs = [
  { q: "What types of digital product engineering services do you offer?", a: "We cover the full lifecycle: strategy and discovery, UX/UI design, mobile and web engineering, AI/ML, cloud, QA and long-term product support." },
  { q: "How do you modernize legacy systems through AI-led engineering?", a: "We audit the current architecture, define a phased migration path and use AI-assisted code analysis to refactor safely while the business keeps running." },
  { q: "How can existing digital products be scaled effectively?", a: "By profiling bottlenecks, moving to cloud-native architecture, adding observability and introducing automated testing and CI/CD." },
  { q: "Who are your technology partners?", a: "We build on leading cloud, data and AI platforms, including AWS, Google Cloud, Azure, Databricks and Snowflake." },
  { q: "How are security, quality and compliance ensured during development?", a: "Secure SDLC, threat modelling, automated testing, code reviews and compliance mapping (GDPR, HIPAA, SOC 2 and more) from day one." },
  { q: "How long does an MVP take?", a: "Most MVPs launch in 8 to 14 weeks depending on scope. We share a detailed, fixed estimate after a free discovery call." },
  { q: "Why work with a small team?", a: "You work directly with the senior engineers and designers who build your product. No account managers, no handoffs, faster decisions." },
  { q: "Can we hire dedicated developers or augment our team?", a: "Yes. We offer dedicated teams and staff augmentation with flexible engagement models." },
  { q: "Are SLAs and 24/7 post-launch support available?", a: "Yes. We offer tiered SLAs with round-the-clock monitoring, incident response and continuous improvement." },
];

export const footer = {
  columns: [
    { title: "Services", links: [{ label: "AI Agents & Automation", href: "/services/ai-agents-and-workflow-automation" }, { label: "Cloud Migration", href: "/services/cloud-migration" }, { label: "Penetration Testing", href: "/services/penetration-testing" }, { label: "SaaS & MVP Development", href: "/services/saas-and-mvp-development" }, { label: "SEO & Local SEO", href: "/services/seo-and-local-seo" }, { label: "Our Products", href: "/products" }, { label: "Trasys AI", href: "/trasys" }, { label: "AIVA (AI Voice Agent)", href: siteConfig.aiva.siteUrl }, { label: "App like Uber", href: "/app-like-uber" }, { label: "App like Talabat", href: "/app-like-talabat" }] },
    { title: "Industries", links: [{ label: "Travel & Hospitality", href: "/industries/travel" }, { label: "Aviation", href: "/industries/aviation" }, { label: "Healthcare", href: "/industries/healthcare" }, { label: "Finance", href: "/industries/finance" }, { label: "Logistics", href: "/industries/logistics" }, { label: "All 18 Industries →", href: "/industries" }] },
    { title: "Markets we serve", links: [{ label: "Dubai / UAE (App Dev)", href: "/ae/mobile-app-development-company-dubai" }, { label: "Canada (Software Dev)", href: "/ca/software-development-company-canada" }, { label: "USA (Enterprise Dev)", href: "/us/software-development-company-usa" }, { label: "UK / London (Mobile Apps)", href: "/uk/mobile-app-development-company-london" }, { label: "Australia (Tech Studio)", href: "/au/mobile-app-development-company-australia" }, { label: "All Global Locations →", href: "/locations" }] },
    { title: "Company", links: [{ label: "About Us", href: "/about" }, { label: "Careers", href: "/careers" }, { label: "Portfolio", href: "/portfolio" }, { label: "Our Team", href: "/about/team" }, { label: "How We Work", href: "/how-we-work" }, { label: "Contact", href: "/contact" }] },
    { title: "Academy", links: [{ label: "Konsilience Academy", href: "/academy" }, { label: "Developer Roadmap", href: "/academy/developer-roadmap" }, { label: "Batches", href: "/academy#tracks" }, { label: "How It Works", href: "/academy#method" }, { label: "Reserve a Seat", href: "/academy#apply" }] },
    // Guides, whitepapers and press releases are noindexed placeholders; link them here once they have real content.
    { title: "Resources", links: [{ label: "Insights", href: "/blog" }, { label: "Developer Roadmap", href: "/academy/developer-roadmap" }, { label: "FAQ", href: "/faq" }] },
  ],
};

// Single office.
const o = siteConfig.office;
export const office = {
  label: o.label,
  city: o.city,
  region: o.region,
  country: o.country,
  code: o.countryCode,
  address: officeAddressLines.join("\n"),
  hours: o.hours,
  mapQuery: `${o.street}, ${o.city}, ${o.region} ${o.postalCode}`,
};
