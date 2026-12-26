export type RegionalService = {
  countryCode: string;
  countryName: string;
  cityName?: string;
  region: string;
  serviceType: "mobile-app" | "software" | "web" | "ai" | "dedicated-developers" | "digital-marketing" | "seo" | "ppc" | "fintech-app" | "healthcare-app" | "voice-ai" | "delivery-app";
  serviceSlug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  tagline: string;
  currency: string;
  currencySymbol: string;
  heroStats: [string, string][];
  rateComparison: {
    localAgencyRate: string;
    konsilienceRate: string;
    savingsPct: string;
    turnaround: string;
    // Optional per-country override for the "Boutique Local Agency" cons list.
    // Falls back to a generic default so the other service pages render unchanged.
    localAgencyCons?: string[];
  };
  whyChooseUsTitle: string;
  whyChooseUsPoints: { title: string; text: string }[];
  deliverablesTitle: string;
  deliverables: { title: string; desc: string; icon: string }[];
  complianceBadge: string;
  complianceList: { title: string; text?: string; desc?: string }[];
  localIntegrations: { title: string; text: string }[];
  techStack: string[];
  caseStudies: {
    slug: string;
    title: string;
    client: string;
    outcome: string;
    tags: string[];
  }[];
  faqs: { q: string; a: string }[];
  // Optional long-form, country-specific prose rendered as an extra section. Used to add
  // genuine local substance (employment law, data regulation, timezone) to otherwise
  // template-heavy pages. Qualitative by design — no unverified figures.
  regionalContext?: { title: string; paragraphs: string[] };
  // Optional deep-dive sections for high-value vertical pages (fintech, healthcare) that need
  // article-level, regulator-specific depth. Each renders as its own H2 section. Facts here must
  // be verified; capability claims must be true for Konsilience (no overclaiming).
  deepDive?: { heading: string; body: string[] }[];
  // Optional genuine Arabic version of this page (written natively, not machine-translated).
  // Must stay factually identical to the English fields above (same rates, compliance items,
  // FAQs) per hreflang content-parity guidance; only language and phrasing differ. Rendered at
  // /{countryCode}/{serviceSlug}/ar, which also drives the ar-{REGION_CODE} hreflang entry.
  arabic?: {
    h1: string;
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    tagline: string;
    heroStats: [string, string][];
    whyChooseUsTitle: string;
    whyChooseUsPoints: { title: string; text: string }[];
    deliverablesTitle: string;
    deliverables: { title: string; desc: string }[];
    complianceBadge: string;
    complianceList: { title: string; desc: string }[];
    faqs: { q: string; a: string }[];
  };
};

export type CountryHub = {
  code: string;
  name: string;
  primaryCity: string;
  flag: string;
  currency: string;
  heroHeadline: string;
  heroSubheadline: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  timezoneNote: string;
  costAdvantage: string;
  complianceNote: string;
  services: {
    slug: string;
    title: string;
    desc: string;
    searchQuery: string;
  }[];
  regionalHighlights: { title: string; desc: string }[];
  // Optional, for hubs with no matching entry in lib/locationData.ts's legacy locationsList:
  // genuine market/compliance prose and FAQs so the hub page isn't just a thin services grid.
  // Facts only — same rule as RegionalService.regionalContext.
  regionalContext?: { title: string; paragraphs: string[] };
  faqs?: { q: string; a: string }[];
};

export const countryHubs: Record<string, CountryHub> = {
  ae: {
    code: "ae",
    name: "United Arab Emirates",
    primaryCity: "Dubai",
    flag: "🇦🇪",
    currency: "AED",
    heroHeadline: "Custom Software Development Company in Dubai, UAE",
    heroSubheadline: "Built for UAE startups, government initiatives, and GCC enterprises. A 90-minute timezone difference, UAE PASS integration, Arabic RTL support, and offshore rates.",
    metaTitle: "Custom Software Development Company Dubai, UAE | Konsilience",
    metaDescription: "Custom software development company for Dubai & UAE enterprises. UAE PASS, Telr, and offshore engineering built to Dubai PDPL.",
    tagline: "Senior engineers in India, building for Dubai's D33 agenda.",
    timezoneNote: "GST (UTC+4) • 90-minute timezone difference with our IST engineering center",
    costAdvantage: "major cost savings compared to boutique Dubai & Abu Dhabi tech agencies",
    complianceNote: "Full compliance with UAE PDPL, Dubai Smart City protocols, and CBUAE fintech guidelines",
    services: [
      {
        slug: "mobile-app-development-company-dubai",
        title: "Mobile app development company Dubai",
        desc: "Native iOS, Android & Flutter apps built for Dubai's consumer and enterprise markets.",
        searchQuery: "Mobile App Development Company Dubai",
      },
      {
        slug: "software-development-company-dubai",
        title: "Custom software development Dubai",
        desc: "Enterprise SaaS, ERP workflows, and cloud-native backends built to scale.",
        searchQuery: "Software Development Company in Dubai",
      },
      {
        slug: "web-development-company-dubai",
        title: "Enterprise web development Dubai",
        desc: "Web apps, Next.js storefronts, and multi-tenant portals.",
        searchQuery: "Web Development Company Dubai",
      },
      {
        slug: "ai-development-company-dubai",
        title: "AI & machine learning solutions Dubai",
        desc: "Agentic AI workflows, LLM copilots, and automation built for UAE enterprises.",
        searchQuery: "AI Development Company Dubai UAE",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for UAE",
        desc: "Pre-vetted senior software engineers working on your timezone with transparent monthly billing.",
        searchQuery: "Hire Dedicated Developers Dubai UAE",
      },
      {
        slug: "digital-marketing-agency-dubai",
        title: "Digital marketing & performance agency Dubai",
        desc: "Full-funnel digital marketing, Arabic & English PPC, programmatic SEO, and high-ROAS social ads for UAE brands.",
        searchQuery: "Digital Marketing Agency Dubai UAE",
      },
      {
        slug: "seo-agency-dubai",
        title: "Enterprise SEO & search growth Dubai",
        desc: "Arabic and English technical SEO, Google.ae rankings, and generative engine optimization.",
        searchQuery: "SEO Company in Dubai UAE",
      },
    ],
    regionalHighlights: [
      {
        title: "UAE PASS & government tech integration",
        desc: "National digital identity login built into mobile and web portals.",
      },
      {
        title: "Native Arabic right-to-left (RTL)",
        desc: "Arabic typography, reversed navigational hierarchies, and localized multi-lingual experiences.",
      },
      {
        title: "Regional payment gateway fluency",
        desc: "Integration with Network International, Telr, PayTabs, PayBy, and Dubai Smart Pay.",
      },
      {
        title: "Small timezone difference",
        desc: "With only 1.5 hours difference between Dubai (GST) and India (IST), our teams collaborate live throughout your entire workday.",
      },
    ],
  },
  ca: {
    code: "ca",
    name: "Canada",
    primaryCity: "Toronto",
    flag: "🇨🇦",
    currency: "CAD",
    heroHeadline: "Custom Software Development Company in Canada",
    heroSubheadline: "We build software for enterprises, FinTechs, and scaleups in Toronto, Vancouver, and Montreal, at offshore rates.",
    metaTitle: "Custom Software Development Company Canada | Konsilience",
    metaDescription: "Custom software development company for Canadian businesses. Vetted senior engineers, data handling built to PIPEDA, and Interac integration.",
    tagline: "Offshore engineering teams for Canadian companies in Toronto, Vancouver, and Montreal.",
    timezoneNote: "Full Eastern & Pacific business day coverage with dedicated overlapping sprint hours",
    costAdvantage: "Save $100K+ per engineering team compared to local Toronto/Vancouver rates",
    complianceNote: "Built to PIPEDA, Law 25 (Quebec), SOC 2 and Canadian data-privacy controls",
    services: [
      {
        slug: "mobile-app-development-company-canada",
        title: "Mobile app development company Canada",
        desc: "iOS, Android, and cross-platform apps built for Canadian consumers and enterprise workforces.",
        searchQuery: "Mobile App Development Company Canada",
      },
      {
        slug: "software-development-company-canada",
        title: "Custom software development Canada",
        desc: "SaaS architecture, microservices, and digital modernization for Canadian industry leaders.",
        searchQuery: "Software Development Company Canada",
      },
      {
        slug: "web-development-company-canada",
        title: "Enterprise web development Canada",
        desc: "Web applications and enterprise portals built with React, Next.js, and TypeScript.",
        searchQuery: "Web Application Developers Toronto Canada",
      },
      {
        slug: "ai-development-company-canada",
        title: "Enterprise AI solutions Canada",
        desc: "Custom RAG pipelines, fine-tuned LLMs, and intelligent document processing for Canadian businesses.",
        searchQuery: "AI Development Company Canada",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for Canada",
        desc: "Senior full-stack and cloud engineers augmenting your Canadian product teams with zero overhead.",
        searchQuery: "Outsource Software Development Canada to India",
      },
      {
        slug: "digital-marketing-agency-canada",
        title: "Digital marketing & growth agency Canada",
        desc: "Bilingual English & French digital marketing, Google Ads management, and high-ROI conversion funnels.",
        searchQuery: "Digital Marketing Agency Toronto Canada",
      },
    ],
    regionalHighlights: [
      {
        title: "Interac e-Transfer & Moneris",
        desc: "Native Canadian payment rail integrations including Interac, Moneris, Stripe CAD, and Canadian banking APIs.",
      },
      {
        title: "PIPEDA & Law 25 compliance",
        desc: "Builds follow Canadian federal and provincial data residency and privacy rules.",
      },
      {
        title: "English & French bilingual architecture",
        desc: "i18n architecture that supports both English and French Canadian locales.",
      },
      {
        title: "Cost rationalization vs local agencies",
        desc: "Canadian agency rates average $150–$220 CAD/hr; Konsilience delivers senior architectural talent at $35–$55 CAD/hr.",
      },
    ],
  },
  us: {
    code: "us",
    name: "United States",
    primaryCity: "United States",
    flag: "🇺🇸",
    currency: "USD",
    heroHeadline: "Enterprise Software Development Company in the USA",
    heroSubheadline: "The offshore engineering partner for US startups and mid-market enterprises. Enterprise engineering caliber with India's high-speed scale.",
    metaTitle: "Custom Software Development Company USA | Konsilience",
    metaDescription: "Software development company for US enterprises. Offshore engineering built to SOC 2, HIPAA and CCPA controls.",
    tagline: "US product teams, senior engineers in India.",
    timezoneNote: "Overlapping Eastern, Central, and Pacific working hours for daily standups",
    costAdvantage: "major cost reduction compared to Bay Area, NYC, and Austin engineering agencies",
    complianceNote: "Architectures built to SOC 2, HIPAA, CCPA and ISO 27001 controls",
    services: [
      {
        slug: "mobile-app-development-company-usa",
        title: "Mobile app development company USA",
        desc: "iOS and Android applications designed for high consumer retention and enterprise mobility.",
        searchQuery: "Mobile App Development Company USA",
      },
      {
        slug: "software-development-company-usa",
        title: "Custom software development USA",
        desc: "High-throughput cloud software, multi-tenant SaaS platforms, and distributed systems.",
        searchQuery: "Custom Software Development Company USA",
      },
      {
        slug: "web-development-company-usa",
        title: "Enterprise web development USA",
        desc: "Next.js and React enterprise applications built for speed and uptime.",
        searchQuery: "Enterprise Web Development USA",
      },
      {
        slug: "ai-development-company-usa",
        title: "Enterprise AI & LLM solutions USA",
        desc: "Autonomous AI agents, production RAG pipelines, and enterprise copilots built on modern LLM stacks.",
        searchQuery: "AI Development Company USA",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated Indian developers for US",
        desc: "Vetted senior Indian software engineers working as part of your US engineering team.",
        searchQuery: "Outsource Software Development to India USA",
      },
      {
        slug: "digital-marketing-agency-usa",
        title: "Digital marketing & growth agency USA",
        desc: "B2B demand gen, LinkedIn ABM campaigns, Google Ads, and full-funnel CRO for US scaleups.",
        searchQuery: "Digital Marketing Agency USA",
      },
    ],
    regionalHighlights: [
      {
        title: "Senior engineering rigor",
        desc: "Strict CI/CD, 80%+ test coverage, clean code architecture, and automated containerized pipelines.",
      },
      {
        title: "HIPAA & SOC 2 security controls",
        desc: "End-to-end data encryption in transit and at rest, zero-trust network access, and strict role-based controls.",
      },
      {
        title: "Stripe, Plaid & US banking rails",
        desc: "Production integrations with Stripe, Plaid, Authorize.Net, and ACH automated clearing house systems.",
      },
      {
        title: "Round-the-clock engineering",
        desc: "Follow-the-sun development cycle: your US team defines tasks by afternoon, our engineers deliver code by your next morning.",
      },
    ],
  },
  uk: {
    code: "uk",
    name: "United Kingdom",
    primaryCity: "London",
    flag: "🇬🇧",
    currency: "GBP",
    heroHeadline: "Custom Software Development Company in the UK",
    heroSubheadline: "We build digital platforms, FinTech products, and enterprise applications for companies in London, Manchester, and across the UK.",
    metaTitle: "Custom Software Development Company UK | Konsilience",
    metaDescription: "Custom software development company for UK businesses. Architecture built to UK GDPR and FCA requirements, with Open Banking integration.",
    tagline: "Offshore development teams for UK businesses.",
    timezoneNote: "GMT / BST • 4.5-hour time difference allowing over 4 hours of live joint working time daily",
    costAdvantage: "Lower cost than London and South East UK software consultancies",
    complianceNote: "Full UK GDPR, Data Protection Act 2018, and FCA security standards compliance",
    services: [
      {
        slug: "mobile-app-development-company-london",
        title: "Mobile app development company London",
        desc: "Custom iOS and Android apps for UK consumers.",
        searchQuery: "Mobile App Development Company London UK",
      },
      {
        slug: "software-development-company-uk",
        title: "Custom software development UK",
        desc: "Enterprise systems, cloud backends, and modernization architectures built for UK scale.",
        searchQuery: "Software Development Company UK",
      },
      {
        slug: "web-development-company-uk",
        title: "Enterprise web development UK",
        desc: "Fast, accessible, and reliable web applications adhering to WCAG and UK enterprise standards.",
        searchQuery: "Web Application Developers UK",
      },
      {
        slug: "ai-development-company-uk",
        title: "AI development company UK",
        desc: "AI workflows and copilots for UK businesses.",
        searchQuery: "AI Development Company London UK",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for UK",
        desc: "Senior engineers who join your UK agile workflow with no employer overhead.",
        searchQuery: "Outsource Software Development to India UK",
      },
      {
        slug: "digital-marketing-agency-london",
        title: "Digital marketing & performance agency London",
        desc: "Data-driven SEO, multi-channel PPC, and conversion rate optimization for the UK and Europe.",
        searchQuery: "Digital Marketing Agency London UK",
      },
    ],
    regionalHighlights: [
      {
        title: "UK open banking & Faster Payments",
        desc: "Experience with UK Open Banking APIs, Faster Payments Service, and financial architectures built to FCA requirements.",
      },
      {
        title: "UK GDPR & DPA 2018 strict adherence",
        desc: "Personal data governance, explicit consent pipelines, and automated subject access request workflows.",
      },
      {
        title: "Overlapping UK working hours",
        desc: "4.5-hour time difference leaves overlapping hours every afternoon for live collaboration and sprints.",
      },
      {
        title: "Cost rationalization vs London agencies",
        desc: "London agency rates average £110–£180/hr; Konsilience provides senior full-stack engineers at £25–£45/hr.",
      },
    ],
  },
  au: {
    code: "au",
    name: "Australia",
    primaryCity: "Sydney & Melbourne",
    flag: "🇦🇺",
    currency: "AUD",
    heroHeadline: "Custom Software Development Company in Australia",
    heroSubheadline: "Offshore engineering from India for enterprises and scaleups in Sydney, Melbourne, and Brisbane.",
    metaTitle: "Custom Software Development Company Australia | Konsilience",
    metaDescription: "Custom software development company for Australia. Vetted senior engineers, Privacy Act 1988 compliance, and PayID/BPAY integrations.",
    tagline: "Senior offshore engineers for Australian companies.",
    timezoneNote: "AEST / AWST compatible sprint schedules with morning overlapping hours",
    costAdvantage: "major cost savings compared to Sydney and Melbourne engineering studios",
    complianceNote: "Full compliance with Australia Privacy Principles (APPs), CDR, and Australian Standards",
    services: [
      {
        slug: "mobile-app-development-company-australia",
        title: "Mobile app development company Australia",
        desc: "iOS, Android, and Flutter apps built for Australian consumers and enterprise workforces.",
        searchQuery: "Mobile App Development Company Sydney Australia",
      },
      {
        slug: "software-development-company-australia",
        title: "Custom software development Australia",
        desc: "Cloud-native architectures, SaaS platforms, and enterprise data solutions built to scale.",
        searchQuery: "Software Development Company Australia",
      },
      {
        slug: "web-development-company-australia",
        title: "Enterprise web development Australia",
        desc: "Modern React and Next.js web applications built for speed, responsiveness, and conversion.",
        searchQuery: "Web Application Developers Melbourne Australia",
      },
      {
        slug: "ai-development-company-australia",
        title: "AI development company Australia",
        desc: "Custom AI workflows, computer vision, and copilots designed for Australian industries.",
        searchQuery: "AI Development Company Australia",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for Australia",
        desc: "Senior full-stack and mobile engineers dedicated to your Australian backlog with daily agile syncs.",
        searchQuery: "Outsource Software Development to India Australia",
      },
      {
        slug: "digital-marketing-agency-australia",
        title: "Digital marketing & SEO agency Australia",
        desc: "Performance marketing, technical SEO, and conversion optimization built for Sydney and Melbourne brands.",
        searchQuery: "Digital Marketing Agency Sydney Australia",
      },
    ],
    regionalHighlights: [
      {
        title: "PayID, BPAY & Australian banking",
        desc: "Native Australian payment integrations with PayID, BPAY, CommBank, Eway, and major Australian gateways.",
      },
      {
        title: "Australian Privacy Principles (APPs)",
        desc: "Full architectural compliance with the Privacy Act 1988, Consumer Data Right (CDR), and local data security standards.",
      },
      {
        title: "Direct morning timezone alignment",
        desc: "India's morning overlaps with Australian business hours for real-time standups, sprint reviews, and deployment windows.",
      },
      {
        title: "Cost rationalization vs local studios",
        desc: "Australian agency rates average $160–$240 AUD/hr; Konsilience delivers senior talent at $35–$60 AUD/hr.",
      },
    ],
  },
  sa: {
    code: "sa",
    name: "Saudi Arabia",
    primaryCity: "Riyadh",
    flag: "🇸🇦",
    currency: "SAR",
    heroHeadline: "Software Development Company in Saudi Arabia",
    heroSubheadline: "Mobile, cloud, and AI engineering for enterprises, government entities, and Vision 2030 megaprojects in Riyadh and Jeddah.",
    metaTitle: "Software Development Company Saudi Arabia | Konsilience",
    metaDescription: "Software development company for Saudi Arabia. Mada, STC Pay, Nafath, and engineering built to KSA PDPL, at offshore rates.",
    tagline: "Engineering teams for Saudi Vision 2030 projects.",
    timezoneNote: "AST (UTC+3) • 2.5-hour time difference with 90% overlapping workday with India",
    costAdvantage: "a strong cost advantage over local Riyadh IT consultancies and European contractors",
    complianceNote: "KSA PDPL, NCA Essential Cybersecurity Controls (ECC), and Vision 2030 compliant",
    services: [
      {
        slug: "fintech-app-development-saudi-arabia",
        title: "Fintech app development Saudi Arabia",
        desc: "SAMA-aware, Sharia-ready wallets, BNPL and open banking with mada, SADAD, sarie and Nafath integration.",
        searchQuery: "Fintech App Development Company Saudi Arabia",
      },
      {
        slug: "healthcare-app-development-saudi-arabia",
        title: "Healthcare app development Saudi Arabia",
        desc: "Telemedicine, e-pharmacy and HMS built to MoH/SFDA rules and PDPL, with Nphies, Wasfaty and Nafath integration.",
        searchQuery: "Healthcare App Development Company Saudi Arabia",
      },
      {
        slug: "voice-ai-agent-development-saudi-arabia",
        title: "AI voice agent development Saudi Arabia",
        desc: "Custom Arabic AI voice agents with Gulf/Khaleeji dialect tuning, telephony and CRM integration, PDPL residency and human handoff. Backed by our platform, AIVA.",
        searchQuery: "AI Voice Agent Development Company Saudi Arabia",
      },
      {
        slug: "delivery-app-development-saudi-arabia",
        title: "Delivery app development Saudi Arabia",
        desc: "Multi-vendor, q-commerce and last-mile courier apps with mada/STC Pay, live dispatch and tracking, built to the PDPL.",
        searchQuery: "Delivery App Development Company Saudi Arabia",
      },
      {
        slug: "seo-company-saudi-arabia",
        title: "SEO company Saudi Arabia",
        desc: "Native Arabic SEO, technical SEO, local search in Riyadh & Jeddah, and AI-search visibility (GEO).",
        searchQuery: "SEO Company Saudi Arabia Riyadh",
      },
      {
        slug: "mobile-app-development-company-saudi-arabia",
        title: "Mobile app development company Saudi Arabia",
        desc: "Arabic-first iOS, Android, and cross-platform apps built for Saudi consumer and enterprise markets.",
        searchQuery: "Mobile App Development Company Saudi Arabia Riyadh",
      },
      {
        slug: "software-development-company-saudi-arabia",
        title: "Custom software development Saudi Arabia",
        desc: "Enterprise ERPs, logistics systems, and cloud platforms built for KSA industrial scale.",
        searchQuery: "Software Development Company Riyadh Saudi Arabia",
      },
      {
        slug: "ai-development-company-saudi-arabia",
        title: "AI & machine learning solutions Saudi Arabia",
        desc: "Enterprise AI, document intelligence, and localized Arabic NLP models built for Vision 2030.",
        searchQuery: "AI Development Company Saudi Arabia",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for Saudi Arabia",
        desc: "Senior full-stack developers and software architects dedicated to your Saudi tech teams.",
        searchQuery: "Outsource Software Development to India Saudi Arabia",
      },
      {
        slug: "digital-marketing-agency-saudi-arabia",
        title: "Digital marketing agency Saudi Arabia",
        desc: "Arabic-first performance marketing, Snapchat & TikTok campaigns, and SEO for Vision 2030 brands.",
        searchQuery: "Digital Marketing Agency Riyadh Saudi Arabia",
      },
    ],
    regionalHighlights: [
      {
        title: "Mada, STC Pay & Moyasar integrations",
        desc: "Native integration with Saudi Arabia's core payment infrastructure including Mada debit cards, STC Pay, and Moyasar.",
      },
      {
        title: "Nafath digital identity integration",
        desc: "Secure integration with Saudi Arabia's unified national identity platform for citizen and resident verification.",
      },
      {
        title: "KSA PDPL & NCA ECC compliance",
        desc: "Full architectural compliance with National Cybersecurity Authority controls and the Personal Data Protection Law.",
      },
      {
        title: "Arabic first (RTL) design systems",
        desc: "UI/UX with Arabic typography, icon alignment, and bilingual switching.",
      },
    ],
  },
  om: {
    code: "om",
    name: "Oman",
    primaryCity: "Muscat",
    flag: "🇴🇲",
    currency: "OMR",
    heroHeadline: "Software & ERP Development Partner for Oman",
    heroSubheadline: "Enterprise ERPs and cloud platforms built for Muscat's businesses and Oman Vision 2040 digital initiatives, with offshore rates.",
    metaTitle: "Software & ERP Development Company Oman | Konsilience",
    metaDescription: "Offshore software and ERP development partner for Oman's enterprises. ERP and Odoo implementations, OmanNet/Thawani payments, built to Oman's PDPL.",
    tagline: "Senior offshore engineering for Oman's enterprises and growing digital economy.",
    timezoneNote: "GST (UTC+4) • 1.5-hour time difference with 90%+ overlapping workday with India",
    costAdvantage: "a strong cost advantage over local Muscat IT consultancies",
    complianceNote: "Built to Oman's Personal Data Protection Law (Royal Decree 6/2022)",
    services: [
      {
        slug: "software-development-company-oman",
        title: "Custom software development Oman",
        desc: "Enterprise ERPs, Odoo implementations, and cloud platforms built for Omani businesses.",
        searchQuery: "Software Development Company Muscat Oman",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for Oman",
        desc: "Pre-vetted senior software engineers working on your timezone with transparent monthly billing.",
        searchQuery: "Hire Dedicated Developers Muscat Oman",
      },
    ],
    regionalHighlights: [
      {
        title: "ERP & Odoo implementation",
        desc: "Custom ERP builds and Odoo implementations for Omani businesses, reflecting strong local demand for operational software.",
      },
      {
        title: "Oman PDPL alignment",
        desc: "Data handling designed to the Personal Data Protection Law (Royal Decree 6/2022), now fully enforceable as of February 2026.",
      },
      {
        title: "OmanNet & Thawani payments",
        desc: "Integration with OmanNet, Oman's national payment switch, and Thawani Pay for digital wallets and online payments.",
      },
      {
        title: "Oman Vision 2040 digital economy",
        desc: "Engineering aligned to Oman's push to diversify beyond hydrocarbons under Vision 2040, where logistics, tourism, and SME digitization are priority sectors for custom software.",
      },
      {
        title: "GST (UTC+4) overlap with India",
        desc: "Muscat and our Indian engineering centers share the same time zone band with only a 1.5-hour offset, so stand-ups, reviews, and support windows overlap almost the entire workday.",
      },
    ],
    regionalContext: {
      title: "Why Omani businesses outsource to Konsilience",
      paragraphs: [
        "Oman's IT services market is still dominated by a small number of large regional systems integrators and a handful of boutique Muscat agencies, both pricing projects at Gulf consultancy rates. For a mid-sized Omani business or a government-adjacent entity rolling out an ERP, a customer portal, or a mobile service, that pricing model makes a dedicated offshore engineering partner a straightforward cost decision rather than a trade-off on quality.",
        "Oman's Personal Data Protection Law (Royal Decree 6/2022) became fully enforceable in February 2026, so any new software built for an Omani business now needs data handling, consent, and breach-notification processes designed to it from day one. We build every Oman engagement to this standard, and to OmanNet and Thawani Pay for payments, from the first sprint.",
      ],
    },
    faqs: [
      {
        q: "How much does custom software development cost in Oman?",
        a: "Local Muscat IT consultancies and regional systems integrators typically price custom ERP or platform work at Gulf consultancy rates. Konsilience's offshore engineering model, run from India on the same GST (UTC+4) time zone band as Oman, delivers the same scope at a lower cost. Ask for a project-specific quote on your first call.",
      },
      {
        q: "Can you build to Oman's Personal Data Protection Law?",
        a: "Yes. Royal Decree 6/2022 became fully enforceable in February 2026. We design data handling, consent flows, and breach-notification processes to this law from the start of the project, and keep sensitive data in appropriate cloud regions where residency requirements apply.",
      },
      {
        q: "Do you integrate with OmanNet and Thawani Pay?",
        a: "Yes. We build native integrations with OmanNet, Oman's national payment switch, and Thawani Pay for digital wallet and online payment flows, alongside the international payment rails your business also needs.",
      },
    ],
  },
  bh: {
    code: "bh",
    name: "Bahrain",
    primaryCity: "Manama",
    flag: "🇧🇭",
    currency: "BHD",
    heroHeadline: "Custom Software Development Company in Bahrain",
    heroSubheadline: "Arabic-first iOS, Android, and cross-platform apps built for Manama's financial-sector and consumer businesses, with offshore rates.",
    metaTitle: "Custom Software Development Company Bahrain | Konsilience",
    metaDescription: "Custom software development company for Bahrain's financial-sector and consumer businesses. BenefitPay integration, built to Bahrain's PDPL.",
    tagline: "Senior offshore engineering for Bahrain's financial-sector and consumer app market.",
    timezoneNote: "AST (UTC+3) • 2.5-hour time difference with 90% overlapping workday with India",
    costAdvantage: "a strong cost advantage over local Manama IT consultancies",
    complianceNote: "Aligned to Bahrain's Personal Data Protection Law (Law No. 30 of 2018)",
    services: [
      {
        slug: "mobile-app-development-company-bahrain",
        title: "Mobile app development company Bahrain",
        desc: "Arabic-first iOS, Android, and cross-platform apps built for Manama's consumer and financial-sector markets.",
        searchQuery: "Mobile App Development Company Manama Bahrain",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for Bahrain",
        desc: "Pre-vetted senior software engineers working on your timezone with transparent monthly billing.",
        searchQuery: "Hire Dedicated Developers Manama Bahrain",
      },
    ],
    regionalHighlights: [
      {
        title: "BenefitPay payment integration",
        desc: "Native integration with BenefitPay, Bahrain's national mobile payment service.",
      },
      {
        title: "Bahrain PDPL alignment",
        desc: "Data handling designed to the Personal Data Protection Law (Law No. 30 of 2018), including its restrictions on transferring personal data outside Bahrain.",
      },
      {
        title: "Arabic first (RTL) design systems",
        desc: "UI/UX with Arabic typography, icon alignment, and bilingual switching for the Manama market.",
      },
      {
        title: "Bahrain's open-banking & fintech sandbox",
        desc: "Manama hosts the Central Bank of Bahrain's regulatory sandbox and a dense cluster of digital banks and fintechs, so most of our Bahrain mobile builds ship with open-banking APIs and KYC flows already in mind.",
      },
      {
        title: "AST (UTC+3) overlap with India",
        desc: "A 2.5-hour offset from our Indian engineering centers still leaves roughly 90% of a working day overlapping, so sprint reviews and support happen live rather than async.",
      },
    ],
    regionalContext: {
      title: "Why Bahraini businesses outsource to Konsilience",
      paragraphs: [
        "Manama's financial-sector and consumer app market is price-sensitive on local agency rates and talent-constrained on senior mobile engineers, which pushes many Bahraini fintechs and consumer brands toward an offshore team rather than a purely local build. Konsilience runs Arabic-first iOS, Android, and cross-platform engagements from India at a lower cost than Manama consultancies, on a time zone band close enough for live daily collaboration.",
        "Bahrain's Personal Data Protection Law (Law No. 30 of 2018) restricts transferring personal data outside Bahrain without an adequate safeguard, which matters for any mobile app handling Bahraini customer data. We design data flows, consent, and storage to this law from the first sprint, and build native BenefitPay integration into the payment layer from the start.",
      ],
    },
    faqs: [
      {
        q: "How much does mobile app development cost in Bahrain?",
        a: "Manama agencies price senior mobile engineering at local Gulf rates against a limited talent pool. Konsilience's offshore model, run from India on a 2.5-hour time difference, delivers the same Arabic-first iOS/Android scope at a lower cost. Ask for a project-specific quote on your first call.",
      },
      {
        q: "Can you build to Bahrain's Personal Data Protection Law?",
        a: "Yes. Law No. 30 of 2018 restricts transferring personal data outside Bahrain without an adequate safeguard. We design data handling, consent, and storage for Bahrain-facing apps to this law from the start.",
      },
      {
        q: "Do you integrate BenefitPay into mobile apps?",
        a: "Yes. We build BenefitPay, Bahrain's national mobile payment service, directly into the checkout and payment layer, alongside any card or international rails your app also needs.",
      },
    ],
  },
  kw: {
    code: "kw",
    name: "Kuwait",
    primaryCity: "Kuwait City",
    flag: "🇰🇼",
    currency: "KWD",
    heroHeadline: "Software Development Company in Kuwait",
    heroSubheadline: "Built for Kuwait City's enterprises and government-adjacent organisations, with Arabic-first design and offshore rates.",
    metaTitle: "Software Development & IT Services Kuwait | Konsilience",
    metaDescription: "Offshore software development partner for Kuwait's enterprises and government-adjacent organisations. KNET integration, Arabic-first engineering.",
    tagline: "Senior offshore engineering for Kuwait's enterprises and growing digital economy.",
    timezoneNote: "AST (UTC+3) • 2.5-hour time difference with 90% overlapping workday with India",
    costAdvantage: "a strong cost advantage over local Kuwait City IT consultancies",
    complianceNote: "Aligned to CITRA's data-privacy regulations and Kuwait's e-transactions and cybercrime laws",
    services: [
      {
        slug: "software-development-company-kuwait",
        title: "Custom software development Kuwait",
        desc: "Enterprise ERPs, logistics systems, and cloud platforms built for Kuwaiti businesses.",
        searchQuery: "Software Development Company Kuwait City",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for Kuwait",
        desc: "Pre-vetted senior software engineers working on your timezone with transparent monthly billing.",
        searchQuery: "Hire Dedicated Developers Kuwait City",
      },
      {
        slug: "seo-company-kuwait",
        title: "SEO company Kuwait",
        desc: "Native Arabic SEO, technical SEO, and local search visibility for Kuwait City.",
        searchQuery: "SEO Company Kuwait City",
      },
    ],
    regionalHighlights: [
      {
        title: "KNET payment integration",
        desc: "Native integration with KNET, Kuwait's national payment network for card transactions.",
      },
      {
        title: "CITRA-aligned data handling",
        desc: "Kuwait has no single, comprehensive data-protection statute; we align data handling to CITRA's sector-specific Data Privacy Protection Regulations (for telecom/internet providers), the E-Transactions Law and the Cybercrime Law.",
      },
      {
        title: "Arabic first (RTL) design systems",
        desc: "UI/UX with Arabic typography, icon alignment, and bilingual switching for the Kuwait market.",
      },
      {
        title: "Government-adjacent delivery discipline",
        desc: "A large share of Kuwaiti IT demand sits with government-adjacent organisations and their vendors, where fixed scope, documentation, and audit trails matter as much as the build itself. Our delivery process covers all three from kickoff.",
      },
      {
        title: "AST (UTC+3) overlap with India",
        desc: "Kuwait City and our Indian engineering centers share roughly 90% of a working day, so stand-ups, demos, and support happen live rather than overnight.",
      },
    ],
    regionalContext: {
      title: "Why Kuwaiti organisations outsource to Konsilience",
      paragraphs: [
        "Kuwait's enterprise and government-adjacent IT market is served mainly by regional systems integrators and local Kuwait City consultancies pricing at full Gulf rates, with a comparatively thin bench of senior software engineers available locally for custom-build work. That combination is why ERP, logistics, and cloud platform projects in Kuwait frequently go to an offshore partner rather than a purely domestic team.",
        "Kuwait does not yet have a single, comprehensive data-protection statute, so we align every Kuwait engagement to the rules that do apply in practice: CITRA's sector-specific Data Privacy Protection Regulations for telecom and internet providers, the E-Transactions Law, and the Cybercrime Law. Any product that takes payments also gets native KNET integration.",
      ],
    },
    faqs: [
      {
        q: "How much does custom software development cost in Kuwait?",
        a: "Kuwait City consultancies and regional systems integrators price ERP and logistics-platform work at full Gulf consultancy rates against a limited local bench of senior engineers. Konsilience's offshore model, run from India on a 2.5-hour time difference, delivers the same scope at a lower cost. Ask for a project-specific quote on your first call.",
      },
      {
        q: "What data-protection rules do you build Kuwait projects to?",
        a: "Kuwait has no single, comprehensive data-protection law. We align data handling to CITRA's sector-specific Data Privacy Protection Regulations (for telecom/internet providers), the E-Transactions Law, and the Cybercrime Law, whichever apply to your product.",
      },
      {
        q: "Do you integrate KNET into Kuwaiti platforms?",
        a: "Yes. We build native integration with KNET, Kuwait's national card payment network, into any platform that takes payments, alongside the international rails your business also needs.",
      },
    ],
  },
  qa: {
    code: "qa",
    name: "Qatar",
    primaryCity: "Doha",
    flag: "🇶🇦",
    currency: "QAR",
    heroHeadline: "Custom Software Development Company in Qatar",
    heroSubheadline: "Built for Doha's enterprises, government initiatives, and Qatar National Vision 2030 megaprojects, with Arabic-first design and offshore rates.",
    metaTitle: "Custom Software Development Company Qatar | Konsilience",
    metaDescription: "Custom software development company for Qatar. NAPS, Fawran integration, engineering built to Qatar PDPPL, at offshore rates.",
    tagline: "Senior offshore engineers for Qatar National Vision 2030 projects.",
    timezoneNote: "AST (UTC+3) • 2.5-hour time difference with 90% overlapping workday with India",
    costAdvantage: "a strong cost advantage over local Doha IT consultancies and European contractors",
    complianceNote: "Qatar PDPPL (Law No. 13 of 2016) aligned engineering",
    services: [
      {
        slug: "mobile-app-development-company-doha",
        title: "Mobile app development company Doha",
        desc: "Arabic-first iOS, Android, and cross-platform apps built for Qatar's consumer and enterprise markets.",
        searchQuery: "Mobile App Development Company Doha Qatar",
      },
      {
        slug: "software-development-company-qatar",
        title: "Custom software development Qatar",
        desc: "Enterprise ERPs, logistics systems, and cloud platforms built for Qatar's industrial and government scale.",
        searchQuery: "Software Development Company Doha Qatar",
      },
      {
        slug: "seo-company-qatar",
        title: "SEO company Qatar",
        desc: "Native Arabic SEO, technical SEO, local search in Doha, and AI-search visibility (GEO).",
        searchQuery: "SEO Company Doha Qatar",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for Qatar",
        desc: "Pre-vetted senior software engineers working on your timezone with transparent monthly billing.",
        searchQuery: "Hire Dedicated Developers Doha Qatar",
      },
    ],
    regionalHighlights: [
      {
        title: "NAPS & Fawran payment integration",
        desc: "Native integration with Qatar's national card switch (NAPS) and the Qatar Central Bank's Fawran instant-payment service.",
      },
      {
        title: "Qatar PDPPL alignment",
        desc: "Data handling designed to Law No. 13 of 2016, the Personal Data Privacy Protection Law, including lawful processing, retention and cross-border transfer controls.",
      },
      {
        title: "Qatar National Vision 2030 fit",
        desc: "Engineering aligned to Qatar's digital-economy diversification goals under the National Vision 2030 and the Third Financial Sector Strategy.",
      },
      {
        title: "Arabic first (RTL) design systems",
        desc: "UI/UX with Arabic typography, icon alignment, and bilingual switching for the Doha market.",
      },
      {
        title: "AST (UTC+3) overlap with India",
        desc: "A 2.5-hour offset from our Indian engineering centers still leaves roughly 90% of a working day overlapping, so Doha teams get live stand-ups and demos rather than next-day replies.",
      },
    ],
    regionalContext: {
      title: "Why Qatari organisations outsource to Konsilience",
      paragraphs: [
        "Doha's enterprise and government-megaproject IT demand is served mainly by regional systems integrators and European contractors billing at correspondingly high rates. For an enterprise ERP build, a logistics platform, or a consumer mobile app tied to Qatar National Vision 2030, that pricing makes an offshore engineering partner in a close time zone cheaper than a purely local or European team.",
        "Qatar's Personal Data Privacy Protection Law (Law No. 13 of 2016) sets requirements for lawful processing, retention, and cross-border transfer of personal data. We design every Qatar engagement's data handling to this law from the first sprint, and build native NAPS and Fawran integration into the payment layer for products that need to take payments in QAR.",
      ],
    },
    faqs: [
      {
        q: "How much does software development cost in Qatar?",
        a: "Regional systems integrators and European contractors serving Doha typically bill at high international rates. Konsilience's offshore model, run from India on a 2.5-hour time difference, delivers comparable enterprise or mobile scope at a lower cost. Ask for a project-specific quote on your first call.",
      },
      {
        q: "Can you build to Qatar's PDPPL?",
        a: "Yes. We design data handling, consent, and cross-border transfer controls to Qatar's Personal Data Privacy Protection Law (Law No. 13 of 2016) from the start of the project.",
      },
      {
        q: "Do you integrate NAPS and Fawran into Qatari platforms?",
        a: "Yes. We build native integration with Qatar's national card switch (NAPS) and the Qatar Central Bank's Fawran instant-payment service directly into the payment layer, alongside any international rails your product also needs.",
      },
    ],
  },
  de: {
    code: "de",
    name: "Germany & DACH",
    primaryCity: "Berlin & Munich",
    flag: "🇩🇪",
    currency: "EUR",
    heroHeadline: "Enterprise Software & Mobile App Development Company in Germany",
    heroSubheadline: "Built for German Mittelstand leaders, DAX corporations, and high-growth scaleups in Berlin, Munich, and Frankfurt. Strict German data security standards and a strong cost advantage.",
    metaTitle: "Software & Mobile App Development in Germany | Konsilience",
    metaDescription: "Software and mobile app development partner for German enterprises. GDPR and BSI IT-Grundschutz compliant engineering at offshore cost from India.",
    tagline: "Architecture to German standards, with agile delivery from India.",
    timezoneNote: "CET / CEST • 3.5-hour time difference allowing over 5 hours of overlapping working time daily",
    costAdvantage: "major cost savings compared to Berlin, Munich, and Frankfurt software consultancies",
    complianceNote: "EU GDPR, BSI IT-Grundschutz, ISO 27001, and German data privacy compliant",
    services: [
      {
        slug: "software-development-company-germany",
        title: "Custom software development Germany",
        desc: "Industrial IoT, enterprise SaaS, and cloud backends built to German standards.",
        searchQuery: "Software Development Company Germany Berlin Munich",
      },
      {
        slug: "mobile-app-development-company-germany",
        title: "Mobile app development company Germany",
        desc: "Native iOS and Android enterprise apps with offline capabilities, high security, and clean architecture.",
        searchQuery: "Mobile App Development Company Germany",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire dedicated developers for German companies",
        desc: "Senior engineering talent with strong English proficiency, disciplined agile workflows, and zero overhead.",
        searchQuery: "Software Outsourcing to India German Companies",
      },
      {
        slug: "digital-marketing-agency-germany",
        title: "Digital marketing & SEO agency Germany",
        desc: "B2B lead generation, search marketing and conversion optimization built to GDPR, for German enterprises.",
        searchQuery: "Digital Marketing Agency Germany",
      },
    ],
    regionalHighlights: [
      {
        title: "BSI IT-Grundschutz & ISO 27001 discipline",
        desc: "Software architecture prepared for German IT baseline protection and ISO certification.",
      },
      {
        title: "EU GDPR & strict data minimization",
        desc: "Built-in privacy by design, end-to-end data encryption, and zero unauthorized telemetry.",
      },
      {
        title: "SEPA, Giropay & Klarna integrations",
        desc: "Native European payment workflows with SEPA direct debit, Giropay, SOFORT, and Klarna.",
      },
      {
        title: "Engineering standards & clean code",
        desc: "German clients expect high test coverage, clean modular code, and verifiable architectural documentation.",
      },
    ],
  },
};

// Complete registry of all individual regional service pages
export const regionalServicesList: RegionalService[] = [
  // --- AE / DUBAI ---
  {
    countryCode: "ae",
    countryName: "United Arab Emirates",
    cityName: "Dubai",
    region: "Middle East / GCC",
    serviceType: "mobile-app",
    serviceSlug: "mobile-app-development-company-dubai",
    h1: "Mobile App Development Company in Dubai, UAE",
    metaTitle: "Mobile App Development Company Dubai, UAE | Konsilience",
    metaDescription: "Mobile app development company in Dubai, UAE. We build custom iOS, Android & Flutter apps with UAE PASS, Telr and Arabic RTL, built to Dubai PDPL.",
    eyebrow: "Dubai • UAE Mobile Product Studio",
    tagline: "Consumer and enterprise mobile apps for startups and government entities in Dubai.",
    currency: "AED",
    currencySymbol: "AED ",
    heroStats: [
      ["Built to", "Dubai PDPL"],
      ["90 min", "Timezone difference (GST vs IST)"],
      ["Lower cost", "vs local agencies"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "140 - 250 AED/hr",
      konsilienceRate: "65 - 95 AED/hr",
      savingsPct: "offshore rates",
      turnaround: "4 - 8 Weeks to MVP",
    },
    whyChooseUsTitle: "Why Dubai enterprises choose Konsilience over local Dubai tech agencies",
    whyChooseUsPoints: [
      {
        title: "No subcontracting, senior engineers only",
        text: "With Konsilience, you work directly with our senior full-stack architects and mobile engineers with 8+ years experience.",
      },
      {
        title: "Arabic RTL & English localization",
        text: "We engineer Arabic mobile apps with reversed navigation hierarchies, custom Arabic typography, and instant language switching without layout breakage.",
      },
      {
        title: "UAE PASS and regional payment gateways",
        text: "Production-ready integration with UAE PASS biometric digital identity, Network International, Telr, PayTabs, and Dubai Smart Government payment rails.",
      },
      {
        title: "90-minute timezone sync (GST vs IST)",
        text: "Dubai and India have only 90 minutes of difference. Your UAE team and our engineers share a 95% identical working day for live Slack sync, daily standups, and rapid sprint demos.",
      },
    ],
    deliverablesTitle: "End-to-end mobile app engineering deliverables",
    deliverables: [
      {
        title: "Native iOS & Android engineering",
        desc: "Swift and Kotlin applications that use the hardware features of Apple and Google devices.",
        icon: "smartphone",
      },
      {
        title: "Cross-platform Flutter & React Native",
        desc: "Single codebase mobile applications that deliver 60 FPS native feel across both iOS and Android at 40% reduced cost.",
        icon: "layers",
      },
      {
        title: "UAE PASS biometric identity integration",
        desc: "Citizen and resident authentication using the official UAE PASS federated identity and digital signature API.",
        icon: "shield-check",
      },
      {
        title: "Secure payment gateway engineering",
        desc: "Payment processing built to PCI-DSS controls for Network International, Telr, Apple Pay, Google Pay, and PayBy.",
        icon: "credit-card",
      },
      {
        title: "Offline-first mobile architecture",
        desc: "Local SQLite/WatermelonDB caching with background sync so field and logistics teams can work without internet.",
        icon: "wifi-off",
      },
      {
        title: "App Store & Play Store publishing",
        desc: "Full assistance with Apple App Store review, Google Play compliance, metadata optimization, and app store privacy nutrition labels.",
        icon: "check-circle",
      },
    ],
    complianceBadge: "Built to Dubai PDPL & UAE PASS",
    complianceList: [
      {
        title: "UAE Personal Data Protection Law (PDPL)",
        desc: "Strict adherence to Federal Decree-Law No. 45 of 2021 regarding personal data processing, consent tracking, and localized encryption.",
      },
      {
        title: "Dubai Electronic Security Center (DESC)",
        desc: "Architectural alignment with Dubai ISR (Information Security Regulation) guidelines and cloud security protocols.",
      },
      {
        title: "PCI-DSS level 1 payment handling",
        desc: "Tokenized transaction workflows that ensure zero unencrypted credit card data touches your servers.",
      },
    ],
    localIntegrations: [
      {
        title: "UAE PASS national identity",
        text: "Single digital identity for all UAE citizens and residents with digital signature verification.",
      },
      {
        title: "Telr & Network International",
        text: "Direct merchant API integration for AED card acquiring, installment plans, and digital wallets.",
      },
      {
        title: "PayTabs & Checkout.com GCC",
        text: "High-conversion checkout flows supporting regional currencies across the GCC.",
      },
      {
        title: "Aramex & local logistics APIs",
        text: "Automated waypoint tracking, parcel booking, and last-mile delivery dispatch in Dubai.",
      },
    ],
    techStack: ["Swift", "Kotlin", "Flutter", "React Native", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS ME-South", "Firebase"],
    caseStudies: [
      {
        slug: "bus-operator-platform",
        title: "SafarWay regional fleet & mobility platform",
        client: "GCC Transport Leader",
        outcome: "Real-time dispatch and passenger booking engine built to handle high daily ride volumes across a regional fleet.",
        tags: ["Flutter", "FastAPI", "IoT Telematics", "Offline Mode"],
      },
      {
        slug: "omnichannel-helpdesk",
        title: "Omnichannel customer support suite",
        client: "UAE E-Commerce Conglomerate",
        outcome: "Unified WhatsApp, email and live chat CRM built to cut support response times across channels.",
        tags: ["Next.js", "WebSockets", "Arabic NLP", "PostgreSQL"],
      },
    ],
    faqs: [
      {
        q: "How much does it cost to develop a mobile app in Dubai with Konsilience?",
        a: "A production-grade mobile app with Konsilience typically ranges between 35,000 AED and 95,000 AED ($9,500 to $26,000 USD), depending on feature complexity, integrations (like UAE PASS or payment gateways), and backend infrastructure.",
      },
      {
        q: "How do you coordinate with our team in Dubai?",
        a: "Dubai (GST / UTC+4) and our India development center (IST / UTC+5:30) have only a 90-minute time difference. We collaborate live throughout your entire workday via dedicated Slack channels, Jira boards, and Google Meet standups. For key architectural milestones, our leadership also visits Dubai.",
      },
      {
        q: "Can you implement UAE PASS and Arabic right-to-left (RTL) support?",
        a: "Yes. All our Dubai and UAE projects are designed from day one with bilingual English/Arabic capabilities and native RTL layout support. We also handle the full technical integration with the UAE PASS staging and production environments.",
      },
      {
        q: "Who owns the intellectual property (IP) and source code?",
        a: "You retain ownership of your source code, design files, databases, and intellectual property, assigned under a legally binding contract with standard NDA protections.",
      },
    ],
    arabic: {
      h1: "شركة تطوير تطبيقات الجوال في دبي، الإمارات العربية المتحدة",
      metaTitle: "شركة تطوير تطبيقات الجوال في دبي، الإمارات | Konsilience",
      metaDescription: "شركة تطوير تطبيقات الجوال في دبي، الإمارات العربية المتحدة. نبني تطبيقات iOS و Android و Flutter مخصّصة متوافقة مع UAE PASS و Telr وقانون حماية البيانات الشخصية في دبي.",
      eyebrow: "دبي • استوديو تطوير تطبيقات الجوال في الإمارات",
      tagline: "هندسة تطبيقات جوال استهلاكية ومؤسسية متطورة للشركات الناشئة الأسرع نموًا في دبي والجهات الحكومية.",
      heroStats: [
        ["متوافق مع", "قانون حماية البيانات في دبي"],
        ["90 دقيقة", "فرق التوقيت (الإمارات مقابل الهند)"],
        ["تكلفة أقل", "مقارنة بالوكالات المحلية"],
        ["ملكية كاملة", "للكود المصدري والملكية الفكرية"],
      ],
      whyChooseUsTitle: "لماذا تختار الشركات في دبي Konsilience بدلًا من وكالات التقنية المحلية",
      whyChooseUsPoints: [
        {
          title: "بدون تعاقد من الباطن، مهندسون كبار فقط",
          text: "العديد من وكالات دبي تفرض أسعارًا مرتفعة (أكثر من 200 درهم بالساعة) وتُسند التنفيذ فعليًا لجهات خارجية. مع Konsilience، تعمل مباشرة مع مهندسي البرمجيات ومطوري تطبيقات الجوال كبار الخبرة (أكثر من 8 سنوات خبرة).",
        },
        {
          title: "إتقان كامل للغة العربية من اليمين إلى اليسار (RTL) مع الإنجليزية",
          text: "نصمم تطبيقات جوال عربية أصيلة ثقافيًا، مع ترتيب تنقل معكوس، وخطوط عربية مخصصة، وتبديل فوري بين اللغتين دون أي كسر في التصميم.",
        },
        {
          title: "إتقان UAE PASS وبوابات الدفع الإقليمية",
          text: "تكامل جاهز للإنتاج مع الهوية الرقمية البيومترية UAE PASS، وشركات الدفع Network International وTelr وPayTabs، ومنظومة الدفع الحكومية الذكية في دبي.",
        },
        {
          title: "تزامن توقيت 90 دقيقة فقط (توقيت الخليج مقابل توقيت الهند)",
          text: "الفارق الزمني بين دبي والهند لا يتجاوز 90 دقيقة، ما يمنح فريقكم في الإمارات ومهندسينا يوم عمل متطابق بنسبة 95% لاجتماعات Slack المباشرة، والمتابعات اليومية، وعروض السبرنت السريعة.",
        },
      ],
      deliverablesTitle: "مخرجات هندسة تطبيقات الجوال الكاملة",
      deliverables: [
        { title: "تطوير تطبيقات iOS وAndroid الأصلية", desc: "تطبيقات عالية الأداء بلغتي Swift وKotlin، مبنية للاستفادة الكاملة من إمكانيات أجهزة Apple وGoogle." },
        { title: "Flutter وReact Native متعددة المنصات", desc: "تطبيقات بقاعدة كود واحدة تقدّم أداءً أصليًا بمعدل 60 إطارًا في الثانية على iOS وAndroid، بتكلفة أقل بنسبة 40%." },
        { title: "تكامل الهوية البيومترية UAE PASS", desc: "مصادقة سلسة للمواطنين والمقيمين باستخدام واجهة برمجة الهوية الرقمية الموحّدة UAE PASS الرسمية والتوقيع الرقمي." },
        { title: "هندسة بوابات دفع آمنة", desc: "معالجة مدفوعات متوافقة مع معيار PCI-DSS لشركات Network International وTelr وApple Pay وGoogle Pay وPayBy." },
      ],
      complianceBadge: "متوافق مع قانون حماية البيانات في دبي وUAE PASS",
      complianceList: [
        { title: "قانون حماية البيانات الشخصية في الإمارات (PDPL)", desc: "الالتزام الصارم بالمرسوم بقانون اتحادي رقم 45 لسنة 2021 بشأن معالجة البيانات الشخصية، وتتبع الموافقات، والتشفير المحلي." },
        { title: "مركز دبي للأمن الإلكتروني (DESC)", desc: "توافق معماري مع إرشادات لائحة أمن المعلومات في دبي (ISR) وبروتوكولات أمن الحوسبة السحابية." },
        { title: "معالجة مدفوعات بمستوى PCI-DSS الأول", desc: "تدفقات معاملات مشفّرة بالكامل تضمن عدم وصول أي بيانات بطاقة ائتمان غير مشفّرة إلى خوادمكم." },
      ],
      faqs: [
        {
          q: "كم تبلغ تكلفة تطوير تطبيق جوال في دبي مع Konsilience؟",
          a: "يتراوح سعر تطبيق جوال جاهز للإنتاج مع Konsilience عادةً بين 35,000 و95,000 درهم إماراتي (9,500 إلى 26,000 دولار أمريكي)، حسب تعقيد الميزات والتكاملات (مثل UAE PASS أو بوابات الدفع) والبنية التحتية الخلفية. تطلب الوكالات المحلية في دبي عادةً ما بين 90,000 و250,000 درهم لنفس النطاق بالضبط.",
        },
        {
          q: "كيف يتم التنسيق مع فريقكم في دبي؟",
          a: "الفارق الزمني بين دبي (توقيت الخليج UTC+4) ومركز التطوير لدينا في الهند (UTC+5:30) لا يتجاوز 90 دقيقة فقط. نتعاون معكم مباشرة طوال يوم العمل عبر قنوات Slack مخصّصة، ولوحات Jira، واجتماعات Google Meet اليومية. وللمحطات المعمارية المهمة، تزور قيادتنا دبي أيضًا.",
        },
        {
          q: "هل يمكنكم تطبيق UAE PASS ودعم اللغة العربية من اليمين إلى اليسار (RTL)؟",
          a: "نعم. جميع مشاريعنا في دبي والإمارات مصمَّمة منذ اليوم الأول بقدرات ثنائية اللغة (عربي/إنجليزي) ودعم أصيل لتخطيط RTL. كما نتولى التكامل التقني الكامل مع بيئتي UAE PASS التجريبية والإنتاجية.",
        },
        {
          q: "من يملك الملكية الفكرية والكود المصدري؟",
          a: "تحتفظون بملكية الكود المصدري، وملفات التصميم، وقواعد البيانات، والملكية الفكرية، المنصوص عليها في عقد ملزم قانونيًا مع حماية اتفاقية عدم إفصاح (NDA) قياسية.",
        },
      ],
    },
  },
  {
    countryCode: "ae",
    countryName: "United Arab Emirates",
    cityName: "Dubai",
    region: "Middle East / GCC",
    serviceType: "software",
    serviceSlug: "software-development-company-dubai",
    h1: "Custom Software Development Company in Dubai, UAE",
    metaTitle: "Software Development Company in Dubai, UAE | Konsilience AE",
    metaDescription: "Custom software development company in Dubai. We engineer enterprise SaaS, cloud-native ERPs, and high-concurrency platforms built to UAE PDPL.",
    eyebrow: "Dubai • UAE Enterprise Engineering",
    tagline: "Enterprise software, multi-tenant SaaS architectures, and digital modernization for businesses in Dubai.",
    currency: "AED",
    currencySymbol: "AED ",
    heroStats: [
      ["High availability", "Reliable architecture"],
      ["Lower cost", "vs local consultancies"],
      ["90 min", "Timezone overlap with India"],
      ["Yours", "Source code"],
    ],
    rateComparison: {
      localAgencyRate: "160 - 280 AED/hr",
      konsilienceRate: "70 - 105 AED/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
    },
    whyChooseUsTitle: "Why Dubai corporations choose Konsilience for custom software development",
    whyChooseUsPoints: [
      {
        title: "Architectural rigor built for enterprise scale",
        text: "We design reliable microservices, domain-driven architectures, and event-driven backends capable of processing tens of thousands of concurrent transactions with failover.",
      },
      {
        title: "Legacy modernization without business disruption",
        text: "Using the Strangler Fig pattern, we modernize legacy Dubai enterprise systems step by step, so your operations stay online during the transition.",
      },
      {
        title: "AWS Middle East & Azure UAE data residency",
        text: "We architect cloud deployments specifically for AWS ME-Central (UAE) and Azure UAE North data centers to satisfy national data residency and sovereignty requirements.",
      },
      {
        title: "Transparent fixed-bid & dedicated team models",
        text: "Choose between deterministic fixed-scope milestone delivery or dedicated full-time engineering pods that integrate directly into your sprint rituals.",
      },
    ],
    deliverablesTitle: "Enterprise software engineering capabilities",
    deliverables: [
      {
        title: "Multi-tenant SaaS platforms",
        desc: "Cloud platforms with role-based access control (RBAC), automated tenant provisioning, and billing automation.",
        icon: "cloud",
      },
      {
        title: "Custom enterprise ERP & CRM",
        desc: "Custom operational software that replaces spreadsheets and legacy tools with automated workflows.",
        icon: "database",
      },
      {
        title: "Microservices & distributed systems",
        desc: "High-throughput APIs built with Go, Node.js, and Python with Redis caching and Kafka/RabbitMQ message queues.",
        icon: "cpu",
      },
      {
        title: "Cloud migration & FinOps optimization",
        desc: "Containerized Docker and Kubernetes deployments optimized for auto-scaling and lower cloud cost.",
        icon: "server",
      },
      {
        title: "Automated CI/CD & DevOps pipelines",
        desc: "Zero-downtime blue/green deployment pipelines with automated security audits and linting in GitHub Actions.",
        icon: "git-branch",
      },
      {
        title: "Enterprise security & penetration testing",
        desc: "Vulnerability assessments, OWASP Top 10 remediation, and encryption key rotation protocols.",
        icon: "lock",
      },
    ],
    complianceBadge: "Built to Dubai PDPL & DESC",
    complianceList: [
      {
        title: "Dubai ISR compliance",
        desc: "Information Security Regulation guidelines adhered to across all database schemas and network topologies.",
      },
      {
        title: "UAE data sovereignty",
        desc: "Support for local data residency in AWS UAE (me-central-1) and Microsoft Cloud UAE regions.",
      },
      {
        title: "SOC 2 controls",
        desc: "Audit logging, role-based authentication, and immutable event streams.",
      },
    ],
    localIntegrations: [
      {
        title: "UAE Central Bank payment standards",
        text: "Secure financial transaction logging and audit trails compliant with UAE financial regulations.",
      },
      {
        title: "Dubai Smart City APIs",
        text: "Integration with municipal and utility data streams for smart mobility and real estate applications.",
      },
      {
        title: "Custom ERP connectors (SAP, Oracle, Odoo)",
        text: "Two-way bidirectional synchronization with existing corporate enterprise ERP systems.",
      },
    ],
    techStack: ["Node.js", "Golang", "Python", "TypeScript", "PostgreSQL", "Redis", "Kafka", "Docker", "Kubernetes", "AWS UAE"],
    caseStudies: [
      {
        slug: "legal-practice-suite",
        title: "Enterprise practice management platform",
        client: "GCC Corporate Law Firm",
        outcome: "Automated billing, document lifecycle and client-matter management built to reduce administrative overhead.",
        tags: ["React", "Node.js", "PostgreSQL", "Document Automation"],
      },
      {
        slug: "property-management-cloud",
        title: "Real estate asset & tenancy cloud",
        client: "Dubai Real Estate Group",
        outcome: "Property platform for residential and commercial units with automated Ejari sync and tenant rent collection.",
        tags: ["Next.js", "Python", "AWS", "Ejari API"],
      },
    ],
    faqs: [
      {
        q: "Why outsource custom software development from Dubai to Konsilience India?",
        a: "Offshoring to Konsilience gives Dubai organizations senior architects and engineers at offshore cost, backed by a 90-minute timezone overlap for real-time collaboration.",
      },
      {
        q: "Can you host our application in UAE data centers?",
        a: "Yes. We configure and deploy production systems directly into AWS Middle East (UAE) in me-central-1 or Microsoft Azure UAE North, so customer and corporate data stays inside UAE borders to satisfy local PDPL requirements.",
      },
      {
        q: "What engagement models do you offer for Dubai software projects?",
        a: "We offer three flexible models: (1) Fixed-Scope Milestones for projects with defined requirements, (2) Dedicated Engineering Pods for ongoing product development, and (3) Time & Materials for agile enterprise discovery phases.",
      },
    ],
  },
  {
    countryCode: "ae",
    countryName: "United Arab Emirates",
    cityName: "Dubai",
    region: "Middle East / GCC",
    serviceType: "web",
    serviceSlug: "web-development-company-dubai",
    h1: "Enterprise Web Development Company in Dubai, UAE",
    metaTitle: "Web Development Company in Dubai, UAE | Konsilience AE",
    metaDescription: "Web application development company in Dubai. We build fast Next.js, React & modern web portals with Arabic RTL, UAE payment gateways & enterprise SEO.",
    eyebrow: "Dubai • UAE Modern Web Engineering",
    tagline: "Fast web applications and digital platforms for Dubai businesses, designed around conversion.",
    currency: "AED",
    currencySymbol: "AED ",
    heroStats: [
      ["Core Web Vitals", "Performance-tuned LCP"],
      ["100%", "Arabic RTL layout precision"],
      ["Lower cost", "vs Dubai studios"],
      ["100%", "SEO & schema optimized"],
    ],
    rateComparison: {
      localAgencyRate: "120 - 200 AED/hr",
      konsilienceRate: "60 - 85 AED/hr",
      savingsPct: "offshore rates",
      turnaround: "Rapid 3-Week Delivery",
    },
    whyChooseUsTitle: "Why Dubai brands partner with Konsilience for web development",
    whyChooseUsPoints: [
      {
        title: "Sub-second Core Web Vitals & Next.js SSR",
        text: "Slow websites lose customers in Dubai. We build with Next.js App Router, edge rendering, and optimized asset pipelines so pages load fast and rank better on Google.",
      },
      {
        title: "Bilingual English & Arabic sites",
        text: "We build bilingual sites with RTL/LTR stylesheets, icons that suit Arabic readers, and type that scales in both scripts.",
      },
      {
        title: "Enterprise headless CMS & e-commerce",
        text: "Decoupled architectures using Sanity, Strapi, or Shopify Plus backends paired with custom Next.js frontends for fast catalog browsing and checkout.",
      },
    ],
    deliverablesTitle: "Modern web engineering deliverables",
    deliverables: [
      {
        title: "Custom Next.js & React web applications",
        desc: "Interactive, state-driven web applications built with TypeScript, Tailwind CSS, and server-side rendering.",
        icon: "globe",
      },
      {
        title: "Enterprise client & partner portals",
        desc: "Secure self-service portals with multi-factor authentication, granular permissions, and document exchange.",
        icon: "layout",
      },
      {
        title: "Headless e-commerce storefronts",
        desc: "High-conversion commerce experiences integrated with Network International, Telr, Apple Pay, and Tamara BNPL.",
        icon: "shopping-bag",
      },
      {
        title: "Technical SEO & Schema.org implementation",
        desc: "Search engine optimization with automated JSON-LD schemas, OpenGraph metadata, and server caching.",
        icon: "trending-up",
      },
    ],
    complianceBadge: "Built to Dubai web standards",
    complianceList: [
      {
        title: "WCAG 2.1 AA accessibility",
        desc: "Accessible web interfaces complying with international and Dubai Government digital accessibility standards.",
      },
      {
        title: "Cookie consent & PDPL privacy",
        desc: "User consent banners built to GDPR and UAE PDPL, with granular cookie tracking management.",
      },
    ],
    localIntegrations: [
      { title: "UAE PASS web OAuth", text: "Single sign-on via UAE PASS for web portals and e-services." },
      { title: "Telr & PayTabs web checkout", text: "Embedded checkout modals and hosted payment pages." },
      { title: "Tamara & Tabby BNPL", text: "Buy Now Pay Later split-payment integrations for GCC shoppers." },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Sanity CMS", "Vercel", "AWS"],
    caseStudies: [
      {
        slug: "zero-commission-storefronts",
        title: "Direct-to-consumer digital commerce suite",
        client: "Regional Retail Network",
        outcome: "Performance-tuned storefront with a shorter mobile checkout built to lift conversion.",
        tags: ["Next.js", "Tailwind", "Telr API", "Sanity"],
      },
    ],
    faqs: [
      {
        q: "How fast can you deliver a custom web application in Dubai?",
        a: "A standard enterprise web portal or Next.js application typically takes 4 to 8 weeks from initial UI/UX wireframes to production launch. Simple corporate sites can be deployed in 2 to 3 weeks.",
      },
      {
        q: "Do you build bilingual English and Arabic websites?",
        a: "Yes. Bilingual engineering is one of our core competencies. We implement clean i18n architectures with automatic RTL (right-to-left) CSS mirroring and localized typography.",
      },
      {
        q: "How much does a website cost in Dubai?",
        a: "Market-typical ranges for a Dubai web build commonly run from roughly AED 30,000 for a CMS-based site to AED 300,000+ for a custom, headless-architecture web application. These are market-typical figures, not a Konsilience quote. We scope and price each build to your actual requirements before work starts.",
      },
      {
        q: "What support do you offer after the site launches?",
        a: "We offer post-launch support with monitoring, bug fixes, and incremental improvements, so the site keeps working after go-live.",
      },
    ],
  },
  {
    countryCode: "ae",
    countryName: "United Arab Emirates",
    cityName: "Dubai",
    region: "Middle East / GCC",
    serviceType: "ai",
    serviceSlug: "ai-development-company-dubai",
    h1: "Enterprise AI Development Company in Dubai, UAE",
    metaTitle: "AI Development Company in Dubai, UAE | Konsilience AE",
    metaDescription: "AI development company in Dubai. We engineer custom LLMs, Agentic AI workflows, RAG knowledge bases & Arabic NLP copilots for UAE enterprises.",
    eyebrow: "Dubai • UAE Artificial Intelligence Lab",
    tagline: "AI agents, enterprise RAG knowledge bases, and Arabic conversational copilots for Dubai enterprises.",
    currency: "AED",
    currencySymbol: "AED ",
    heroStats: [
      ["100%", "Arabic NLP fluent"],
      ["Low latency", "Streaming LLM responses"],
      ["Lower cost", "vs local labs"],
      ["100%", "Private VPC data isolation"],
    ],
    rateComparison: {
      localAgencyRate: "200 - 350 AED/hr",
      konsilienceRate: "80 - 120 AED/hr",
      savingsPct: "offshore rates",
      turnaround: "PoC in 2 Weeks",
    },
    whyChooseUsTitle: "Why Dubai companies partner with Konsilience for AI engineering",
    whyChooseUsPoints: [
      {
        title: "Private VPC AI deployment",
        text: "Your corporate data never trains public LLMs. We deploy private models inside your dedicated AWS UAE or Azure UAE cloud environment with zero data retention.",
      },
      {
        title: "Arabic NLP that handles dialect and jargon",
        text: "We fine-tune open-weight models (Falcon, Llama 3, Jais) on domain-specific Arabic and English business documentation to ensure accurate dialect and nuance interpretation.",
      },
      {
        title: "Agentic workflows and chatbots",
        text: "We build autonomous agent systems that take real actions: querying ERP databases, verifying inventory, generating contracts, and triggering downstream business workflows.",
      },
    ],
    deliverablesTitle: "Enterprise artificial intelligence deliverables",
    deliverables: [
      {
        title: "Enterprise RAG knowledge systems",
        desc: "Retrieve and generate accurate answers from thousands of corporate PDFs, policies, and contracts using hybrid vector-keyword search.",
        icon: "cpu",
      },
      {
        title: "Autonomous agentic AI workflows",
        desc: "Multi-agent systems using LangGraph and CrewAI that plan, execute, and verify multi-step enterprise tasks on their own.",
        icon: "zap",
      },
      {
        title: "Arabic conversational voice & text copilots",
        desc: "Customer-facing and internal employee copilots supporting both Modern Standard Arabic and regional Gulf dialects.",
        icon: "message-square",
      },
      {
        title: "Computer vision & visual document OCR",
        desc: "Automated extraction and classification of Emirates IDs, commercial trade licenses, customs invoices, and contracts.",
        icon: "eye",
      },
    ],
    complianceBadge: "Built to Dubai AI ethics & PDPL",
    complianceList: [
      {
        title: "Dubai AI ethics guidelines",
        desc: "Architectures that follow Smart Dubai's Ethical AI principles: fairness, transparency, and accountability.",
      },
      {
        title: "UAE Data Privacy Law (PDPL)",
        desc: "Zero-retention model endpoints and local tokenization protecting citizen and enterprise data.",
      },
    ],
    localIntegrations: [
      { title: "Falcon & Jais Arabic foundation models", text: "Integration with UAE-developed open-source Arabic foundation models." },
      { title: "Emirates ID document OCR", text: "Automated validation and field parsing from Emirates identity cards." },
    ],
    techStack: ["Python", "LangChain", "LangGraph", "Llama 3", "OpenAI", "Anthropic", "Qdrant", "PostgreSQL pgvector", "FastAPI", "Docker"],
    caseStudies: [
      {
        slug: "trasys-ai",
        title: "Autonomous AI document analysis engine",
        client: "Regional Enterprise",
        outcome: "Document pipeline that parses complex multi-page financial contracts, with validation and human review.",
        tags: ["LangGraph", "Python", "pgvector", "RAG"],
      },
    ],
    faqs: [
      {
        q: "Will our enterprise data be used to train public AI models?",
        a: "Never. All models are deployed within your private VPC or via zero-data-retention enterprise API endpoints with end-to-end encryption.",
      },
      {
        q: "How well do your AI models understand Arabic?",
        a: "We work directly with Arabic-optimized foundation models (including Jais and fine-tuned Falcon/Llama models) and tune tokenization for both Modern Standard Arabic (MSA) and Gulf Arabic nuances.",
      },
      {
        q: "Who maintains and fine-tunes the AI system after launch?",
        a: "We offer ongoing support to monitor model performance and refine prompts, retrieval data, and fine-tuning as usage patterns shift, so the system doesn't drift or degrade after go-live.",
      },
      {
        q: "How fast can you move from pilot to production deployment?",
        a: "Timeline depends on integration complexity and your approval processes. We scope a realistic pilot-to-production timeline with you up front, with clear milestones, rather than quoting a generic figure that doesn't account for your specific systems.",
      },
    ],
  },
  {
    countryCode: "ae",
    countryName: "United Arab Emirates",
    cityName: "Dubai",
    region: "Middle East / GCC",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for Dubai & UAE Companies",
    metaTitle: "Hire Dedicated Indian Developers for UAE | Konsilience AE",
    metaDescription: "Hire pre-vetted senior software engineers for Dubai and UAE companies. 90-minute timezone overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "Dubai • UAE Team Augmentation",
    tagline: "Augment your engineering team with pre-vetted, senior full-stack and mobile developers working on your exact UAE timezone.",
    regionalContext: {
      title: "Hiring developers in the UAE: what an offshore pod removes",
      paragraphs: [
        "Hiring an in-house engineer in the UAE means sponsoring a residency visa and Emirates ID, providing mandatory health insurance, paying salaries through the Wage Protection System (WPS), and accruing end-of-service gratuity under UAE labour law. Mainland hiring also needs a trade licence and establishment card, while free-zone quotas differ. A B2B offshore engagement with Konsilience sits outside all of this: no MOHRE work permit, no WPS enrolment, and no gratuity liability on your side.",
        "On timezone, GST (UTC+4) is only 1.5 hours behind our India engineering centre, and since the UAE moved to a Monday-to-Friday week the working calendars line up closely for daily standups. Data handling can be aligned to the UAE PDPL, and to DIFC or ADGM data-protection rules for free-zone entities. A typical engagement is a dedicated monthly pod billed in AED or USD, with a short evaluation window before you commit.",
      ],
    },
    currency: "AED",
    currencySymbol: "AED ",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast talent matching"],
      ["Lower cost", "vs UAE hiring"],
      ["0", "Recruitment or visa headaches"],
    ],
    rateComparison: {
      localAgencyRate: "25,000 - 45,000 AED/mo",
      konsilienceRate: "11,000 - 18,000 AED/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why Dubai CTOs hire dedicated developers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Skip local recruitment & visa overhead",
        text: "Hiring in Dubai requires costly agency recruitment fees, government visa quotas, health insurance, and end-of-service gratuity liabilities. Konsilience provides pre-vetted senior engineers on a simple, transparent monthly invoice.",
      },
      {
        title: "90-minute timezone difference",
        text: "Our engineers in India work during your UAE business hours. They join your morning standups, communicate continuously on Slack/Teams, and follow your Jira sprint cycles.",
      },
      {
        title: "Risk-free 2-week trial period",
        text: "Evaluate our engineer directly inside your codebase for 14 days. If you are not 100% satisfied, you owe nothing or we provide an immediate replacement.",
      },
    ],
    deliverablesTitle: "Talent profiles available for dedicated deployment",
    deliverables: [
      {
        title: "Senior full-stack engineers",
        desc: "React, Next.js, Node.js, TypeScript, and Python developers with 6+ years experience building high-throughput systems.",
        icon: "code",
      },
      {
        title: "Mobile app specialists",
        desc: "Native iOS (Swift), Android (Kotlin), and cross-platform Flutter/React Native engineers with proven App Store track records.",
        icon: "smartphone",
      },
      {
        title: "Cloud & DevOps architects",
        desc: "AWS, Azure, Docker, and Kubernetes specialists maintaining zero-downtime CI/CD and infrastructure-as-code.",
        icon: "server",
      },
      {
        title: "AI & machine learning engineers",
        desc: "Python, PyTorch, LangChain, and vector database experts building production RAG pipelines and autonomous agent systems.",
        icon: "cpu",
      },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      {
        title: "100% intellectual property assignment",
        desc: "Every line of code produced is owned solely by your company under strict international IP assignment agreements.",
      },
      {
        title: "NDA and security controls",
        desc: "Enforced NDAs, hardware disk encryption, multi-factor authentication, and secure VPN access.",
      },
    ],
    localIntegrations: [
      { title: "Direct Slack & Microsoft Teams integration", text: "Engineers join your existing team channels." },
      { title: "Jira, GitHub & GitLab workflow sync", text: "Commits, pull requests, and code reviews directly into your repos." },
    ],
    techStack: ["React", "Next.js", "Node.js", "Golang", "Python", "Swift", "Kotlin", "Flutter", "PostgreSQL", "AWS"],
    caseStudies: [
      {
        slug: "enterprise-hrms",
        title: "Dedicated engineering pod for regional scaleup",
        client: "GCC HR Tech Venture",
        outcome: "Rapidly scaled a dedicated engineering pod to ship the client's v2 platform.",
        tags: ["Staff Augmentation", "Next.js", "Node.js", "AWS"],
      },
    ],
    faqs: [
      {
        q: "How quickly can a dedicated developer start on our UAE project?",
        a: "We maintain a pre-vetted bench of senior developers ready to start within 3 to 7 business days following technical interviews and environment setup.",
      },
      {
        q: "Can we interview the developers before committing?",
        a: "Yes. You conduct direct technical and cultural interviews with candidates. You make the final hiring decision.",
      },
      {
        q: "What happens if a developer is not the right fit?",
        a: "We offer a 2-week risk-free evaluation. If an engineer doesn't meet your standards, we replace them immediately at no additional cost.",
      },
    ],
  },

  // --- CA / CANADA ---
  {
    countryCode: "ca",
    countryName: "Canada",
    cityName: "Toronto & Vancouver",
    region: "North America",
    serviceType: "software",
    serviceSlug: "software-development-company-canada",
    h1: "Custom Software Development Company in Canada",
    metaTitle: "Software Development Company in Canada | Konsilience CA",
    metaDescription: "Custom software development company for Canadian enterprises. We engineer scalable SaaS platforms, cloud architectures & enterprise apps built to PIPEDA.",
    eyebrow: "Canada • Enterprise Software Engineering",
    tagline: "Helping Canadian enterprise leaders and high-growth scaleups build reliable, cloud-native software platforms at offshore rates.",
    currency: "CAD",
    currencySymbol: "CAD $",
    heroStats: [
      ["Built to", "PIPEDA & Law 25"],
      ["Lower cost", "vs Canadian agencies"],
      ["Full", "Eastern & Pacific timezone coverage"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "$150 - $240 CAD/hr",
      konsilienceRate: "$40 - $65 CAD/hr",
      savingsPct: "offshore rates",
      turnaround: "Bi-Weekly Agile Sprints",
    },
    whyChooseUsTitle: "Why Canadian companies outsource software engineering to Konsilience India",
    whyChooseUsPoints: [
      {
        title: "Overcome Canada's senior tech talent shortage",
        text: "Hiring senior full-stack architects in Toronto, Vancouver, and Montreal is competitive and expensive. Konsilience gives you access to vetted senior engineers with 8+ years experience.",
      },
      {
        title: "Overlapping North American sprint hours",
        text: "Our dedicated offshore teams align their schedules to guarantee overlapping hours with Eastern (EST) and Pacific (PST) business days for standups and demos.",
      },
      {
        title: "PIPEDA, Law 25 & SOC 2 security adherence",
        text: "We build with privacy by design, so your cloud infrastructure satisfies Canadian federal and provincial data privacy requirements.",
      },
    ],
    deliverablesTitle: "Enterprise software engineering capabilities",
    deliverables: [
      {
        title: "Scalable multi-tenant SaaS",
        desc: "SaaS platforms built with modern TypeScript, Go, Python, and PostgreSQL designed for enterprise multi-tenancy.",
        icon: "cloud",
      },
      {
        title: "Interac & Canadian payment rails",
        desc: "Integration with Interac e-Transfer, Moneris, Stripe CAD, and Canadian banking APIs.",
        icon: "credit-card",
      },
      {
        title: "Bilingual English & French architecture",
        desc: "Internationalization (i18n) built into the codebase to support Canada's official language requirements.",
        icon: "globe",
      },
      {
        title: "Cloud infrastructure & FinOps",
        desc: "AWS Canada Central (ca-central-1) and Azure Canada Central deployments with automated container scaling.",
        icon: "server",
      },
    ],
    complianceBadge: "Built to PIPEDA & Law 25",
    complianceList: [
      {
        title: "PIPEDA federal Privacy Act",
        desc: "Personal Information Protection and Electronic Documents Act compliance across all data storage and user consent mechanisms.",
      },
      {
        title: "Quebec Law 25 (Bill 64)",
        desc: "Adherence to Quebec's strict data privacy mandates including confidentiality incident tracking and privacy assessments.",
      },
    ],
    localIntegrations: [
      { title: "Interac e-Transfer API", text: "Automated payment requests and instant deposit processing for Canadian users." },
      { title: "Moneris gateway", text: "Direct merchant acquiring for Canadian credit and debit cards." },
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "Python", "Golang", "PostgreSQL", "AWS Canada", "Docker", "Kubernetes"],
    caseStudies: [
      {
        slug: "landlord-management-app",
        title: "Property & lease management platform",
        client: "Canadian Property Operator",
        outcome: "Automated rent collection, maintenance workflows and tenant leasing for a multi-province property portfolio.",
        tags: ["Next.js", "Node.js", "Interac API", "PostgreSQL"],
      },
    ],
    faqs: [
      {
        q: "How does billing and currency work for Canadian clients?",
        a: "We invoice in CAD or USD, so exchange rates do not change your bill. Payments can be settled via wire transfer, credit card, or international ACH.",
      },
      {
        q: "How do you handle the time difference between Canada and India?",
        a: "We structure dedicated overlapping sprint hours every day. Our engineers sync during your morning (EST / PST) for standups, code reviews, and live discussions, then execute work during your evening for rapid turnaround.",
      },
    ],
  },
  {
    countryCode: "ca",
    countryName: "Canada",
    cityName: "Toronto",
    region: "North America",
    serviceType: "mobile-app",
    serviceSlug: "mobile-app-development-company-canada",
    h1: "Mobile App Development Company in Canada",
    metaTitle: "Mobile App Development Company in Canada | Konsilience CA",
    metaDescription: "Mobile app development company for Canadian businesses. We build custom iOS, Android & Flutter apps with Interac and Moneris, built to PIPEDA.",
    eyebrow: "Canada • Mobile App Engineering Studio",
    tagline: "iOS, Android, and Flutter applications built for Canadian startups and enterprises at offshore rates.",
    currency: "CAD",
    currencySymbol: "CAD $",
    heroStats: [
      ["iOS & Android", "App Store & Play publishing"],
      ["Lower cost", "vs local Toronto studios"],
      ["100%", "Native iOS & Android"],
      ["Built to", "PIPEDA architecture"],
    ],
    rateComparison: {
      localAgencyRate: "$140 - $220 CAD/hr",
      konsilienceRate: "$38 - $60 CAD/hr",
      savingsPct: "offshore rates",
      turnaround: "MVP in 6 Weeks",
    },
    whyChooseUsTitle: "Why Canadian founders choose Konsilience for mobile development",
    whyChooseUsPoints: [
      {
        title: "Enterprise-standard engineering at offshore rates",
        text: "We deliver production-grade architecture, 60 FPS animations and clean code for complex apps, from under $40K–$70K CAD.",
      },
      {
        title: "Interac and Moneris mobile checkout",
        text: "We integrate Interac, Apple Pay, Google Pay, and biometric authentication into mobile checkout.",
      },
    ],
    deliverablesTitle: "Canadian mobile development deliverables",
    deliverables: [
      {
        title: "Native iOS (Swift) & Android (Kotlin)",
        desc: "Native applications that use the latest iOS and Android features.",
        icon: "smartphone",
      },
      {
        title: "Cross-platform Flutter & React Native",
        desc: "One codebase for both platforms, with a native feel and 40% lower maintenance costs.",
        icon: "layers",
      },
      {
        title: "Biometric & device security",
        desc: "FaceID, TouchID, and hardware-backed cryptographic storage for financial and enterprise mobile apps.",
        icon: "shield-check",
      },
    ],
    complianceBadge: "Built to PIPEDA; App Store-ready",
    complianceList: [
      { title: "PIPEDA compliance", desc: "Personal data protection and user privacy controls." },
      { title: "Apple App Store & Google Play standards", desc: "100% compliant with privacy nutrition labels and platform guidelines." },
    ],
    localIntegrations: [
      { title: "Apple Pay & Google Pay (CAD)", text: "One-touch native mobile checkout in Canadian Dollars." },
      { title: "Moneris mobile SDK", text: "In-app credit and debit card processing built to PCI controls." },
    ],
    techStack: ["Swift", "Kotlin", "Flutter", "React Native", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    caseStudies: [
      {
        slug: "browser-telehealth",
        title: "On-demand healthcare mobile & web platform",
        client: "North American Telehealth Provider",
        outcome: "Telehealth platform connecting patients with certified practitioners over low-latency video.",
        tags: ["WebRTC", "React Native", "HIPAA", "Node.js"],
      },
    ],
    faqs: [
      {
        q: "How much does it cost to build a mobile app in Canada with Konsilience?",
        a: "A production mobile app typically ranges from $18,000 to $48,000 CAD with Konsilience. In comparison, local agencies in Toronto or Vancouver typically charge $70,000 to $180,000 CAD for the same scope.",
      },
    ],
  },
  {
    countryCode: "ca",
    countryName: "Canada",
    cityName: "Toronto",
    region: "North America",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for Canadian Companies",
    metaTitle: "Hire Dedicated Indian Developers for Canada | Konsilience CA",
    metaDescription: "Hire pre-vetted senior software engineers for Canadian startups and enterprises. EST/PST overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "Canada • Engineering Staff Augmentation",
    tagline: "Augment your Canadian product team with vetted senior engineers working on your timezone with zero local payroll liabilities.",
    regionalContext: {
      title: "Hiring developers in Canada: payroll, classification and overlap",
      paragraphs: [
        "A Canadian hire carries employer CPP and EI contributions, provincial payroll levies, statutory vacation and holiday pay, and T4 reporting, and termination triggers notice or severance under each province's Employment Standards Act. The CRA applies a strict control-and-integration test for independent contractors, so misclassifying a local freelancer is a risk. An offshore B2B vendor relationship removes that exposure entirely.",
        "On timezone, Canada spans Eastern to Pacific; the dependable overlap with India is a focused window in the Canadian morning and Indian evening, which we reserve for standups and reviews. Engagements align to PIPEDA federally and Quebec's Law 25, including data-transfer and consent handling. The usual model is dedicated monthly engineers billed in CAD or USD, with a standard notice period and no local payroll onboarding.",
      ],
    },
    currency: "CAD",
    currencySymbol: "CAD $",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast candidate matching"],
      ["Lower cost", "vs Canadian hires"],
      ["0", "Payroll tax & benefits overhead"],
    ],
    rateComparison: {
      localAgencyRate: "$12,000 - $22,000 CAD/mo",
      konsilienceRate: "$4,500 - $7,500 CAD/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why Canadian CTOs hire dedicated engineers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Bypass Canada's expensive tech recruitment market",
        text: "Save tens of thousands in headhunter fees and months of hiring delays. We match you with vetted senior full-stack, mobile, and cloud engineers ready to commit code in days.",
      },
      {
        title: "Guaranteed timezone overlap",
        text: "Our engineers overlap with your Toronto (EST) or Vancouver (PST) working hours for sprint planning, daily standups, and Slack.",
      },
    ],
    deliverablesTitle: "Talent profiles ready for immediate deployment",
    deliverables: [
      { title: "Senior full-stack engineers", desc: "React, Next.js, Node.js, TypeScript, Go, and Python architects.", icon: "code" },
      { title: "Mobile app developers", desc: "Native Swift, Kotlin, and Flutter specialists.", icon: "smartphone" },
      { title: "Cloud & DevOps engineers", desc: "AWS, Azure, Docker, Kubernetes, and CI/CD automation specialists.", icon: "server" },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      { title: "IP assigned to you", desc: "Code and intellectual property assigned to you under the contract." },
      { title: "Strict confidentiality", desc: "International NDA and data security protocols." },
    ],
    localIntegrations: [
      { title: "Slack & Microsoft Teams sync", text: "Instant communication in your company channels." },
      { title: "Jira & GitHub integration", text: "Direct pull request workflows and automated code reviews." },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "Golang", "Python", "Swift", "Kotlin", "AWS", "Docker"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "Engineering augmentation for SaaS platform",
        client: "SaaS Scaleup",
        outcome: "Embedded senior full-stack developers into the client's sprint cycles to clear a sizeable product backlog.",
        tags: ["Staff Augmentation", "Next.js", "PostgreSQL", "Tailwind"],
      },
    ],
    faqs: [
      {
        q: "What is the notice period if we need to scale down?",
        a: "You can scale down or stop with 30 days' notice. There is no long-term employment lock-in.",
      },
    ],
  },

  // --- US / UNITED STATES ---
  {
    countryCode: "us",
    countryName: "United States",
    cityName: "United States",
    region: "North America",
    serviceType: "software",
    serviceSlug: "software-development-company-usa",
    h1: "Enterprise Software Development Company in the USA",
    metaTitle: "Software Development Company USA | Konsilience US",
    metaDescription: "Custom software development for US enterprises. Offshore engineering built to SOC 2, HIPAA and CCPA controls.",
    eyebrow: "United States • Enterprise Digital Engineering",
    tagline: "Enterprise-standard custom software, distributed cloud systems, and SaaS platforms built at offshore rates.",
    currency: "USD",
    currencySymbol: "$",
    heroStats: [
      ["SOC 2", "Audit-ready controls"],
      ["Lower cost", "vs US consultancies"],
      ["100%", "US working hours overlap"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "$150 - $250 USD/hr",
      konsilienceRate: "$35 - $55 USD/hr",
      savingsPct: "offshore rates",
      turnaround: "Rapid 2-Week Sprints",
    },
    whyChooseUsTitle: "Why US companies outsource software development to Konsilience India",
    whyChooseUsPoints: [
      {
        title: "Enterprise caliber at lower cost",
        text: "US software consultancies charge $175–$250/hr and often rely on overseas talent themselves. Working directly with Konsilience gives you senior engineers at $35–$55/hr.",
      },
      {
        title: "Follow-the-sun engineering",
        text: "Keep your product roadmap moving around the clock: your US team reviews pull requests in the morning that were built and tested overnight by our senior engineering team in India.",
      },
      {
        title: "Built to SOC 2 and HIPAA security controls",
        text: "We architect enterprise platforms with zero-trust network access, end-to-end data encryption in transit and at rest, and automated audit logging.",
      },
    ],
    deliverablesTitle: "Enterprise software capabilities",
    deliverables: [
      { title: "High-throughput SaaS platforms", desc: "Multi-tenant cloud platforms designed for millions of daily active users.", icon: "cloud" },
      { title: "Plaid, Stripe & US FinTech rails", desc: "Production integrations with Stripe, Plaid, Authorize.Net, and ACH systems.", icon: "credit-card" },
      { title: "Cloud-native microservices", desc: "Distributed architectures built with Go, Node.js, and Python with Kafka and Redis.", icon: "server" },
      { title: "Modernization & technical debt remediation", desc: "Strangler fig migration replacing monolithic codebases with modular services.", icon: "refresh-cw" },
    ],
    complianceBadge: "Built to SOC 2 & HIPAA controls",
    complianceList: [
      { title: "SOC 2 controls", desc: "Continuous security monitoring, RBAC, and encrypted data lifecycles." },
      { title: "HIPAA security & HITECH", desc: "Full business associate agreement (BAA) readiness with ePHI encryption." },
      { title: "CCPA / CPRA compliance", desc: "Consumer data privacy, right-to-be-forgotten pipelines, and consent audit trails." },
    ],
    localIntegrations: [
      { title: "Stripe & Plaid FinTech", text: "Instant bank account verification, ACH transfers, and automated billing." },
      { title: "Twilio & SendGrid communications", text: "Enterprise SMS, voice, and transactional email infrastructure." },
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "Golang", "Python", "PostgreSQL", "Kafka", "AWS US-East", "Docker", "Kubernetes"],
    caseStudies: [
      {
        slug: "field-service-platform",
        title: "Enterprise field workforce platform",
        client: "US Infrastructure Service Provider",
        outcome: "One system for work orders, technician dispatch and customer billing for a multi-state field operation.",
        tags: ["Next.js", "FastAPI", "PostgreSQL", "AWS"],
      },
    ],
    faqs: [
      {
        q: "How does Konsilience handle the time difference with US companies?",
        a: "We structure dedicated overlapping hours during your US morning (Eastern, Central, or Pacific) for daily standups, architectural reviews, and live Slack communication. Then, while your US team sleeps, our engineers build and test code for you to review first thing the next morning.",
      },
      {
        q: "What contracts and IP protections are in place for US clients?",
        a: "All engagements operate under legally binding US-friendly Master Services Agreements (MSA) with non-disclosure (NDA) and intellectual property assignment clauses.",
      },
    ],
  },
  {
    countryCode: "us",
    countryName: "United States",
    cityName: "United States",
    region: "North America",
    serviceType: "mobile-app",
    serviceSlug: "mobile-app-development-company-usa",
    h1: "Mobile App Development Company in the USA",
    metaTitle: "Mobile App Development Company USA | Konsilience US",
    metaDescription: "Mobile app development company for US businesses. Custom iOS, Android & Flutter apps with Apple Pay, Stripe, and SOC 2-aligned security.",
    eyebrow: "United States • Mobile app studio",
    tagline: "Consumer mobile apps and enterprise mobility platforms for US companies.",
    currency: "USD",
    currencySymbol: "$",
    heroStats: [
      ["ASO", "App Store optimization & publishing"],
      ["Lower cost", "vs US agencies"],
      ["QA-first", "Built for crash-free sessions"],
      ["100%", "Native & cross-platform"],
    ],
    rateComparison: {
      localAgencyRate: "$140 - $220 USD/hr",
      konsilienceRate: "$35 - $55 USD/hr",
      savingsPct: "offshore rates",
      turnaround: "MVP in 6 Weeks",
    },
    whyChooseUsTitle: "Why US companies partner with Konsilience for mobile apps",
    whyChooseUsPoints: [
      {
        title: "Senior mobile engineering at offshore rates",
        text: "We build iOS/Android apps with production-grade code quality, design fidelity and speed, from $30,000 to $65,000 USD.",
      },
      {
        title: "Apple Pay, biometrics & US payment rails",
        text: "Native integration with Apple Pay, Google Pay, Stripe Elements, and FaceID for a faster checkout.",
      },
    ],
    deliverablesTitle: "US mobile product engineering deliverables",
    deliverables: [
      { title: "Native iOS (Swift) & Android (Kotlin)", desc: "Applications built for Apple and Google flagship devices.", icon: "smartphone" },
      { title: "Cross-platform Flutter & React Native", desc: "Single codebase apps with 60 FPS performance and 40% reduced maintenance costs.", icon: "layers" },
      { title: "App Store optimization (ASO) & publishing", desc: "Complete management of App Store review guidelines, screenshots, and privacy labels.", icon: "check-circle" },
    ],
    complianceBadge: "Built to HIPAA; App Store-ready",
    complianceList: [
      { title: "Apple App Store Review Guidelines", desc: "Built to Apple's App Store review guidelines, with each submission prepared to clear review." },
      { title: "Google Play store policies", desc: "Full adherence to Google's updated target API requirements and privacy disclosures." },
    ],
    localIntegrations: [
      { title: "Stripe & Apple Pay US", text: "Instant mobile payment checkout with tokenized security." },
      { title: "Mixpanel & Segment analytics", text: "Event-based mobile analytics and conversion funnel tracking." },
    ],
    techStack: ["Swift", "Kotlin", "Flutter", "React Native", "TypeScript", "Node.js", "PostgreSQL", "Firebase", "AWS"],
    caseStudies: [
      {
        slug: "construction-field-reporting",
        title: "Field inspection & reporting mobile app",
        client: "US Construction Engineering Firm",
        outcome: "Offline photo capture, GPS tagging and automated PDF report generation for commercial jobsites.",
        tags: ["Flutter", "Offline Sync", "AWS S3", "FastAPI"],
      },
    ],
    faqs: [
      {
        q: "What is the typical cost to build a mobile app for the US market?",
        a: "A production mobile app with Konsilience typically ranges between $18,000 and $55,000 USD depending on features and complexity. Comparable US domestic studios quote $80,000 to $220,000 USD for the same scope.",
      },
    ],
  },
  {
    countryCode: "us",
    countryName: "United States",
    cityName: "United States",
    region: "North America",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Software Developers for US Companies",
    metaTitle: "Hire Dedicated Indian Developers, USA | Konsilience",
    metaDescription: "Hire pre-vetted senior software engineers for US startups and enterprises. Overlapping working hours, fluent English, IP ownership, and major cost savings.",
    eyebrow: "United States • Engineering Staff Augmentation",
    tagline: "Scale your US engineering team on demand with vetted senior developers working on your timezone with zero US payroll liabilities.",
    regionalContext: {
      title: "The true cost of a US hire vs an offshore pod",
      paragraphs: [
        "A senior US software engineer costs far more than base salary: employer Social Security and Medicare, federal and state unemployment tax, workers' compensation, health benefits and a 401(k) match all sit on top of market pay. The IRS common-law test for W-2 versus 1099 status makes contractor misclassification costly, and an offshore vendor relationship issues neither form.",
        "There is no single federal privacy statute, so compliance is state-by-state (California's CCPA/CPRA, Virginia, Colorado and others), plus HIPAA where health data is involved and SOC 2 as a voluntary attestation. On timezone, India's evening overlaps the US morning, so work can pass between the two teams each day. We engage under a US-friendly master services agreement with IP assignment and NDA, and contract-to-hire is available.",
      ],
    },
    currency: "USD",
    currencySymbol: "$",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast candidate matching"],
      ["Lower cost", "vs US hires"],
      ["0", "US employment tax overhead"],
    ],
    rateComparison: {
      localAgencyRate: "$14,000 - $24,000 USD/mo",
      konsilienceRate: "$4,000 - $7,000 USD/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why US engineering leaders hire through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Cut US engineering payroll",
        text: "A senior software engineer in the US costs $180,000 to $240,000+ per year including payroll taxes, 401(k), health insurance, and equity. Konsilience delivers equivalent senior talent on a flexible monthly contract at $4,000–$7,000/mo.",
      },
      {
        title: "Engineers join your sprints",
        text: "Our engineers join your morning standups, communicate in your Slack or Teams channels, and submit pull requests directly into your GitHub or GitLab repositories.",
      },
    ],
    deliverablesTitle: "Senior roles available for immediate deployment",
    deliverables: [
      { title: "Senior full-stack engineers", desc: "React, Next.js, Node.js, TypeScript, Go, and Python architects.", icon: "code" },
      { title: "Mobile engineers", desc: "Native Swift, Kotlin, and cross-platform Flutter/React Native engineers.", icon: "smartphone" },
      { title: "Cloud & DevOps engineers", desc: "AWS, Azure, Terraform, Docker, and Kubernetes automation specialists.", icon: "server" },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      { title: "IP assigned to you", desc: "Code and intellectual property assigned to you under US contract law." },
      { title: "Strict NDA & security", desc: "Hardware encryption, secure VPN, and background-checked senior professionals." },
    ],
    localIntegrations: [
      { title: "Slack, Zoom & Google Meet", text: "Live daily video and chat sync during US business hours." },
      { title: "GitHub & Jira integration", text: "Direct pull request workflows, branch protections, and ticket tracking." },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "Golang", "Python", "Swift", "Kotlin", "AWS", "Docker"],
    caseStudies: [
      {
        slug: "visual-inventory-tracker",
        title: "Dedicated pod for logistics SaaS venture",
        client: "US Supply Chain Platform",
        outcome: "Dedicated engineering pod that redesigned the warehouse scanning engine for lower scan latency.",
        tags: ["Staff Augmentation", "React Native", "Node.js", "PostgreSQL"],
      },
    ],
    faqs: [
      {
        q: "Can we transition dedicated developers to full-time employees later?",
        a: "Yes. We offer transparent contract-to-hire transition agreements if you ever decide to bring engineers onto your US entity directly.",
      },
    ],
  },

  // --- UK / UNITED KINGDOM ---
  {
    countryCode: "uk",
    countryName: "United Kingdom",
    cityName: "London & Manchester",
    region: "Europe",
    serviceType: "software",
    serviceSlug: "software-development-company-uk",
    h1: "Custom Software Development Company in the UK",
    metaTitle: "Software Development Company UK & London | Konsilience UK",
    metaDescription: "Custom software development company for UK businesses. Reliable enterprise cloud platforms, SaaS and FinTech solutions built to UK GDPR.",
    eyebrow: "United Kingdom • Enterprise Software Engineering",
    tagline: "Helping UK enterprises, FinTechs, and scaleups in London, Manchester, and Birmingham build reliable, scalable software platforms at offshore rates.",
    currency: "GBP",
    currencySymbol: "£",
    heroStats: [
      ["Built to", "UK GDPR & DPA 2018"],
      ["Lower cost", "vs London agencies"],
      ["4.5 hours", "Daily working time overlap"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "£100 - £180 GBP/hr",
      konsilienceRate: "£28 - £45 GBP/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
    },
    whyChooseUsTitle: "Why UK companies outsource software engineering to Konsilience India",
    whyChooseUsPoints: [
      {
        title: "4.5-hour timezone difference",
        text: "The UK (GMT / BST) and India (IST) have only a 4.5 to 5.5 hour time difference. We collaborate live throughout your entire UK morning and early afternoon for standups, code reviews, and live deployments.",
      },
      {
        title: "FCA-ready FinTech & open banking experience",
        text: "Experience building financial systems to UK Financial Conduct Authority (FCA) standards, UK Open Banking APIs, and Payment Services Regulations (PSR).",
      },
      {
        title: "Lower cost than London consultancies",
        text: "London software consultancies charge £120–£180/hr. Partnering with Konsilience gives you equivalent senior architectural talent at £28–£45/hr.",
      },
    ],
    deliverablesTitle: "UK enterprise software capabilities",
    deliverables: [
      { title: "Enterprise SaaS & web backends", desc: "Reliable cloud architectures built with modern TypeScript, Go, and Python.", icon: "cloud" },
      { title: "UK open banking & FinTech systems", desc: "Integration with Open Banking Directory, Faster Payments, and Barclaycard.", icon: "credit-card" },
      { title: "Legacy modernization & cloud migration", desc: "Migrating legacy UK monolithic applications to AWS London (eu-west-2).", icon: "server" },
    ],
    complianceBadge: "Built to UK GDPR & FCA rules",
    complianceList: [
      { title: "UK GDPR & Data Protection Act 2018", desc: "Full personal data governance, privacy impact assessments, and data subject rights support." },
      { title: "FCA security guidelines", desc: "Strong customer authentication (SCA), tamper-proof audit trails, and encrypted data lifecycles." },
    ],
    localIntegrations: [
      { title: "UK open banking APIs", text: "Direct account aggregation and payment initiation services." },
      { title: "Barclaycard & Stripe UK", text: "Secure multi-currency card acquiring compliant with 3D Secure 2.0." },
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "Golang", "Python", "PostgreSQL", "AWS London", "Docker", "Kubernetes"],
    caseStudies: [
      {
        slug: "trade-job-manager",
        title: "Field operations & invoicing platform",
        client: "UK Trade & Construction Network",
        outcome: "Automated job dispatch, VAT invoicing and engineer scheduling for a UK field-services team.",
        tags: ["React", "FastAPI", "PostgreSQL", "Stripe UK"],
      },
    ],
    faqs: [
      {
        q: "How does the time difference work for UK clients?",
        a: "The UK and India share over 4 to 5 hours of overlapping working hours every single day. Our team syncs live with you from 8:30 AM to 1:30 PM UK time, and then continues execution while you wrap up your day.",
      },
    ],
  },
  {
    countryCode: "uk",
    countryName: "United Kingdom",
    cityName: "London",
    region: "Europe",
    serviceType: "mobile-app",
    serviceSlug: "mobile-app-development-company-london",
    h1: "Mobile App Development Company in London, UK",
    metaTitle: "Mobile App Development Company London, UK | Konsilience",
    metaDescription: "Mobile app development company for London & UK enterprises. Custom iOS, Android & Flutter apps with Apple Pay and Open Banking, built to UK GDPR.",
    eyebrow: "London • UK Mobile Product Studio",
    tagline: "Custom consumer and enterprise mobile apps for startups and established companies in London.",
    currency: "GBP",
    currencySymbol: "£",
    heroStats: [
      ["Store-ready", "UK App Store & Play publishing"],
      ["Lower cost", "vs Shoreditch agencies"],
      ["4.5 hours", "Daily UK timezone overlap"],
      ["100%", "Native & cross-platform"],
    ],
    rateComparison: {
      localAgencyRate: "£90 - £160 GBP/hr",
      konsilienceRate: "£26 - £42 GBP/hr",
      savingsPct: "offshore rates",
      turnaround: "MVP in 6 Weeks",
    },
    whyChooseUsTitle: "Why London founders partner with Konsilience for mobile apps",
    whyChooseUsPoints: [
      {
        title: "Shoreditch studio quality at lower cost",
        text: "Konsilience delivers a polished, production-grade app from £22,000 to £50,000.",
      },
      {
        title: "Apple Pay, open banking & 3D Secure 2.0",
        text: "Integration with UK payment methods, Apple Pay, Google Pay, and biometric authentication for mobile checkout.",
      },
    ],
    deliverablesTitle: "London mobile product engineering deliverables",
    deliverables: [
      { title: "Native iOS (Swift) & Android (Kotlin)", desc: "Native apps built to your designs that use iOS and Android hardware.", icon: "smartphone" },
      { title: "Cross-platform Flutter & React Native", desc: "Unified codebases with 60 FPS performance and 40% reduced maintenance costs.", icon: "layers" },
      { title: "App Store publishing & UK ASO", desc: "End-to-end guidance through Apple and Google app store compliance reviews.", icon: "check-circle" },
    ],
    complianceBadge: "Built to UK GDPR; App Store-ready",
    complianceList: [
      { title: "UK GDPR data protection", desc: "Personal data governance and cookie/tracking consent." },
    ],
    localIntegrations: [
      { title: "Apple Pay & Google Pay (GBP)", text: "Native mobile checkout in British Pounds." },
      { title: "UK Faster Payments & open banking", text: "Instant account-to-account mobile payment initiation." },
    ],
    techStack: ["Swift", "Kotlin", "Flutter", "React Native", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    caseStudies: [
      {
        slug: "salon-and-spa-booking",
        title: "On-demand service booking mobile app",
        client: "UK Lifestyle Brand",
        outcome: "Mobile booking app with real-time schedule management built to grow repeat bookings.",
        tags: ["Flutter", "FastAPI", "Stripe UK", "PostgreSQL"],
      },
    ],
    faqs: [
      {
        q: "What is the cost of developing a mobile app in the UK with Konsilience?",
        a: "A production mobile app typically ranges from £14,000 to £38,000 GBP with Konsilience, compared to £50,000 to £140,000 GBP from local London agencies.",
      },
    ],
  },
  {
    countryCode: "uk",
    countryName: "United Kingdom",
    cityName: "London",
    region: "Europe",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for UK Companies",
    metaTitle: "Hire Dedicated Indian Developers, UK | Konsilience",
    metaDescription: "Hire pre-vetted senior software engineers for UK companies. 4.5-hour timezone overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "United Kingdom • Engineering Staff Augmentation",
    tagline: "Scale your UK engineering team with vetted senior developers working on your timezone with zero UK employment liabilities.",
    regionalContext: {
      title: "UK developers, IR35 and the offshore alternative",
      paragraphs: [
        "Employing a UK developer means employer National Insurance, auto-enrolment pension contributions, statutory holiday including bank holidays, and the Apprenticeship Levy for larger payrolls. Because our engineers are employed by our Indian entity under a B2B service agreement, the engagement sits outside the off-payroll working rules (IR35) that catch personal-service-company contractors: no status determination, no deemed employment.",
        "On timezone, GMT/BST gives roughly four to five hours of live overlap through the UK morning and early afternoon. Data handling is aligned to UK GDPR and the Data Protection Act 2018 under ICO expectations, with standard contractual clauses for the transfer to India. The usual model is dedicated monthly engineers billed in GBP, with no employer NI or pension administration on your side.",
      ],
    },
    currency: "GBP",
    currencySymbol: "£",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast candidate matching"],
      ["Lower cost", "vs UK contractors"],
      ["0", "IR35 or employer NI liability"],
    ],
    rateComparison: {
      localAgencyRate: "£8,000 - £15,000 GBP/mo",
      konsilienceRate: "£3,000 - £5,500 GBP/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why UK CTOs hire dedicated developers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Complete IR35 exemption & zero UK payroll taxes",
        text: "Offshore software engineering contracts with Konsilience are completely outside UK IR35 regulations, freeing your business from employer National Insurance, pension contributions, and complex contractor compliance.",
      },
      {
        title: "4.5 hours of daily live joint working time",
        text: "Our engineers overlap with your UK business day throughout the morning and early afternoon for live standups, planning sessions, and instant Slack messaging.",
      },
    ],
    deliverablesTitle: "Talent profiles ready for immediate deployment",
    deliverables: [
      { title: "Senior full-stack developers", desc: "React, Next.js, Node.js, TypeScript, Go, and Python architects.", icon: "code" },
      { title: "Mobile app developers", desc: "Native Swift, Kotlin, and Flutter specialists.", icon: "smartphone" },
      { title: "Cloud & DevOps engineers", desc: "AWS, Azure, Docker, Kubernetes, and CI/CD specialists.", icon: "server" },
    ],
    complianceBadge: "Outside IR35 & Fully Protected IP",
    complianceList: [
      { title: "IP assigned to you", desc: "Intellectual property assigned to your UK business entity under the contract." },
      { title: "NDA before kickoff", desc: "Strict confidentiality and international trade secret protections." },
    ],
    localIntegrations: [
      { title: "Slack & Microsoft Teams sync", text: "Daily communication directly in your workspace." },
      { title: "GitHub & Jira integration", text: "Pull requests, code reviews, and sprint tracking." },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "Golang", "Python", "Swift", "Kotlin", "AWS", "Docker"],
    caseStudies: [
      {
        slug: "enterprise-hrms",
        title: "Dedicated pod for UK FinTech platform",
        client: "London FinTech Scaleup",
        outcome: "Augmented the client team with senior engineers to accelerate an open-banking integration.",
        tags: ["Staff Augmentation", "Next.js", "Node.js", "AWS"],
      },
    ],
    faqs: [
      {
        q: "Are engagements affected by UK IR35 legislation?",
        a: "No. Because our engineers are full-time employees of our Indian entity working offshore under a B2B service agreement, UK IR35 rules do not apply.",
      },
    ],
  },

  // --- AU / AUSTRALIA ---
  {
    countryCode: "au",
    countryName: "Australia",
    cityName: "Sydney & Melbourne",
    region: "Asia-Pacific (APAC)",
    serviceType: "software",
    serviceSlug: "software-development-company-australia",
    h1: "Custom Software Development Company in Australia",
    metaTitle: "Software Development Company Australia | Konsilience AU",
    metaDescription: "Software development company for Australian businesses. We build enterprise cloud platforms, SaaS architectures & mobile apps with Privacy Act 1988 compliance.",
    eyebrow: "Australia • Enterprise Digital Engineering",
    tagline: "We build software for enterprises and scaleups in Sydney, Melbourne, and Brisbane, at offshore rates.",
    currency: "AUD",
    currencySymbol: "AUD $",
    heroStats: [
      ["Built to", "Privacy Act 1988 (APPs)"],
      ["Lower cost", "vs Australian studios"],
      ["AEST / AWST", "Compatible sprint schedules"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "$150 - $240 AUD/hr",
      konsilienceRate: "$38 - $60 AUD/hr",
      savingsPct: "offshore rates",
      turnaround: "Bi-Weekly Agile Sprints",
    },
    whyChooseUsTitle: "Why Australian companies outsource software engineering to Konsilience India",
    whyChooseUsPoints: [
      {
        title: "An alternative to rising Australian tech salaries",
        text: "Hiring senior full-stack developers in Sydney and Melbourne now exceeds $160K–$220K AUD plus superannuation. Konsilience delivers equivalent senior talent at lower cost.",
      },
      {
        title: "Smooth morning timezone overlap",
        text: "India's morning falls inside Australia's business hours, so standups, sprint reviews, and planning happen live every day.",
      },
      {
        title: "PayID, BPAY & Australian banking integrations",
        text: "We have direct experience integrating Australia's core financial payment rails including PayID, BPAY, CommBank, and Eway.",
      },
    ],
    deliverablesTitle: "Enterprise software engineering capabilities",
    deliverables: [
      { title: "Scalable multi-tenant SaaS platforms", desc: "Cloud platforms built with modern TypeScript, Go, and Python for Australian enterprises.", icon: "cloud" },
      { title: "PayID & Australian payment rails", desc: "Fast payments via PayID, BPAY, Eway, and major Australian banking APIs.", icon: "credit-card" },
      { title: "AWS Sydney & cloud optimization", desc: "Cloud architectures deployed to AWS Sydney (ap-southeast-2) with automated scaling.", icon: "server" },
    ],
    complianceBadge: "Built to Privacy Act 1988 & CDR",
    complianceList: [
      { title: "Australian Privacy Principles (APPs)", desc: "Full adherence to the Privacy Act 1988 regarding data storage, consent, and cross-border disclosures." },
      { title: "Consumer Data Right (CDR) standards", desc: "Secure data-sharing architectures compliant with Australian CDR guidelines." },
    ],
    localIntegrations: [
      { title: "PayID & New Payments Platform (NPP)", text: "Real-time payment initiation and automated settlement in Australian Dollars." },
      { title: "BPAY & Eway gateway", text: "Standard Australian billing and credit/debit card merchant processing." },
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "Golang", "Python", "PostgreSQL", "AWS Sydney", "Docker", "Kubernetes"],
    caseStudies: [
      {
        slug: "omnichannel-helpdesk",
        title: "Customer engagement cloud for retailer",
        client: "Australian E-Commerce Brand",
        outcome: "Unified support across live chat, email and social messaging to improve first-contact resolution.",
        tags: ["Next.js", "Node.js", "PostgreSQL", "WebSockets"],
      },
    ],
    faqs: [
      {
        q: "How do you coordinate with Australian timezones?",
        a: "India is only 4.5 to 5.5 hours behind Sydney/Melbourne (AEST) and only 2.5 hours behind Perth (AWST). Our engineers sync live during your afternoon for standups, demos, and instant communication.",
      },
    ],
  },
  {
    countryCode: "au",
    countryName: "Australia",
    cityName: "Sydney & Melbourne",
    region: "Asia-Pacific (APAC)",
    serviceType: "mobile-app",
    serviceSlug: "mobile-app-development-company-australia",
    h1: "Mobile App Development Company in Australia",
    metaTitle: "Mobile App Development Company Australia | Konsilience AU",
    metaDescription: "Mobile app development company for Australian businesses. We build custom iOS, Android & Flutter apps with PayID and Apple Pay, built to the Privacy Act.",
    eyebrow: "Australia • Mobile app studio",
    tagline: "iOS, Android, and cross-platform Flutter applications built for Australian businesses at offshore rates.",
    currency: "AUD",
    currencySymbol: "AUD $",
    heroStats: [
      ["Store-ready", "App Store & Play publishing"],
      ["Lower cost", "vs Sydney studios"],
      ["QA-first", "Built for crash-free sessions"],
      ["100%", "Native & cross-platform"],
    ],
    rateComparison: {
      localAgencyRate: "$140 - $220 AUD/hr",
      konsilienceRate: "$35 - $58 AUD/hr",
      savingsPct: "offshore rates",
      turnaround: "MVP in 6 Weeks",
    },
    whyChooseUsTitle: "Why Australian brands partner with Konsilience for mobile apps",
    whyChooseUsPoints: [
      {
        title: "Sydney-standard design at lower cost",
        text: "Konsilience delivers native apps with polished UI, 60 FPS animation and clean architecture, from $30K to $65K AUD.",
      },
      {
        title: "Apple Pay, PayID & biometric mobile checkout",
        text: "Integration with Australian payment rails, Apple Pay, Google Pay, and biometric authentication for mobile purchases.",
      },
    ],
    deliverablesTitle: "Australian mobile development deliverables",
    deliverables: [
      { title: "Native iOS (Swift) & Android (Kotlin)", desc: "Native mobile apps built to Australian market standards.", icon: "smartphone" },
      { title: "Cross-platform Flutter & React Native", desc: "Single-codebase mobile applications delivering native performance at 40% reduced cost.", icon: "layers" },
      { title: "App Store publishing & optimization", desc: "Complete management of App Store review guidelines and metadata optimization.", icon: "check-circle" },
    ],
    complianceBadge: "Built to Privacy Act 1988",
    complianceList: [
      { title: "Australian Privacy Principles (APPs)", desc: "Secure personal data handling and user privacy disclosures." },
    ],
    localIntegrations: [
      { title: "Apple Pay & Google Pay (AUD)", text: "Native mobile checkout in Australian Dollars." },
      { title: "PayID instant payments", text: "Direct mobile integration for instant bank payments." },
    ],
    techStack: ["Swift", "Kotlin", "Flutter", "React Native", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    caseStudies: [
      {
        slug: "bus-operator-platform",
        title: "Mobility & ticketing mobile application",
        client: "Transport Operator",
        outcome: "Real-time passenger ticketing, GPS route tracking, and offline ticket verification.",
        tags: ["Flutter", "FastAPI", "Offline Mode", "PostgreSQL"],
      },
    ],
    faqs: [
      {
        q: "What is the average cost to build a mobile app in Australia with Konsilience?",
        a: "A production mobile app typically ranges from $22,000 to $58,000 AUD with Konsilience, compared to $80,000 to $200,000 AUD from local Sydney or Melbourne studios.",
      },
    ],
  },
  {
    countryCode: "au",
    countryName: "Australia",
    cityName: "Sydney",
    region: "Asia-Pacific (APAC)",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for Australian Companies",
    metaTitle: "Hire Dedicated Indian Developers, Australia | Konsilience",
    metaDescription: "Hire pre-vetted senior software engineers for Australian startups and enterprises. AEST/AWST overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "Australia • Engineering Staff Augmentation",
    tagline: "Augment your Australian engineering team with vetted senior developers working on your timezone with zero local payroll liabilities.",
    regionalContext: {
      title: "Hiring in Australia: super, payroll tax and sham-contracting risk",
      paragraphs: [
        "Hiring locally in Australia adds the Superannuation Guarantee, state payroll tax, workers' compensation, four weeks' annual leave with leave loading, and long-service leave. The Fair Work Act's sham-contracting provisions and recent changes to the employee-versus-contractor definition make local freelancer arrangements risky. An offshore B2B pod avoids classification exposure altogether.",
        "On timezone, AEST and AWST align well with India's morning, with strong daily overlap for standups and demos. Data handling is aligned to the Privacy Act 1988 and the Australian Privacy Principles, the Notifiable Data Breaches scheme, and the Consumer Data Right where relevant. The usual model is dedicated monthly engineers billed in AUD or USD, with no superannuation or payroll-tax overhead.",
      ],
    },
    currency: "AUD",
    currencySymbol: "AUD $",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast talent matching"],
      ["Lower cost", "vs AU salaries"],
      ["0", "Superannuation & payroll tax"],
    ],
    rateComparison: {
      localAgencyRate: "$12,000 - $22,000 AUD/mo",
      konsilienceRate: "$4,500 - $7,500 AUD/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why Australian CTOs hire dedicated engineers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Zero superannuation, payroll tax & leave liabilities",
        text: "Hiring locally in Australia requires paying superannuation (11.5%+), payroll tax, workers comp, and annual leave. Konsilience provides senior engineers on a simple, predictable monthly invoice.",
      },
      {
        title: "Smooth timezone coordination",
        text: "India's morning falls inside Australia's working hours, so sprint planning, standups, and Slack happen live.",
      },
    ],
    deliverablesTitle: "Talent profiles ready for immediate deployment",
    deliverables: [
      { title: "Senior full-stack developers", desc: "React, Next.js, Node.js, TypeScript, Go, and Python architects.", icon: "code" },
      { title: "Mobile app developers", desc: "Native Swift, Kotlin, and Flutter specialists.", icon: "smartphone" },
      { title: "Cloud & DevOps engineers", desc: "AWS, Azure, Docker, Kubernetes, and CI/CD specialists.", icon: "server" },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      { title: "IP assigned to you", desc: "Code and intellectual property assigned to you under the contract." },
      { title: "Strict NDA & security", desc: "Hardware encryption, secure VPN, and background-checked senior professionals." },
    ],
    localIntegrations: [
      { title: "Slack & Microsoft Teams sync", text: "Daily communication directly in your workspace." },
      { title: "GitHub & Jira integration", text: "Pull requests, code reviews, and sprint tracking." },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "Golang", "Python", "Swift", "Kotlin", "AWS", "Docker"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "Dedicated pod for Australian tech venture",
        client: "SaaS Platform",
        outcome: "Scaled engineering capacity with senior engineers to ship the client's core integration engine.",
        tags: ["Staff Augmentation", "Next.js", "PostgreSQL", "Tailwind"],
      },
    ],
    faqs: [
      {
        q: "How does billing work for Australian clients?",
        a: "We invoice monthly in AUD or USD, so exchange rates do not change your bill. Invoices can be paid via international wire or credit card.",
      },
    ],
  },

  // --- SA / SAUDI ARABIA ---
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh & Jeddah",
    region: "Middle East / GCC",
    serviceType: "mobile-app",
    serviceSlug: "mobile-app-development-company-saudi-arabia",
    h1: "Mobile App Development Company in Saudi Arabia",
    metaTitle: "Mobile App Development Company Saudi Arabia | Konsilience",
    metaDescription: "Mobile app development company for Saudi Arabia. We engineer custom iOS, Android & Flutter apps with Mada, STC Pay and Nafath, built to KSA PDPL.",
    eyebrow: "Saudi Arabia • Vision 2030 Mobile Studio",
    tagline: "Arabic-first consumer and enterprise mobile applications for the Saudi market.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Built to", "KSA PDPL & NCA ECC"],
      ["2.5 hours", "Timezone overlap with India"],
      ["Lower cost", "vs local studios"],
      ["100%", "Arabic RTL & Nafath"],
    ],
    rateComparison: {
      localAgencyRate: "160 - 280 SAR/hr",
      konsilienceRate: "70 - 105 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "MVP in 6 Weeks",
    },
    whyChooseUsTitle: "Why Saudi enterprises choose Konsilience for mobile apps",
    whyChooseUsPoints: [
      {
        title: "Native Arabic right-to-left (RTL) fluency",
        text: "We engineer Arabic mobile apps with reversed navigation hierarchies, custom Arabic typography, and instant language switching without layout breakage.",
      },
      {
        title: "Mada, STC Pay, Moyasar & Nafath integration",
        text: "Production-ready integrations with Saudi Arabia's national identity platform (Nafath) and leading payment methods including Mada debit cards and STC Pay.",
      },
      {
        title: "2.5-hour timezone alignment (AST vs IST)",
        text: "Riyadh (AST / UTC+3) and India (IST / UTC+5:30) have only a 2.5-hour time difference, with over 6 hours of live joint working time daily.",
      },
    ],
    deliverablesTitle: "Saudi mobile product deliverables",
    deliverables: [
      { title: "Native iOS (Swift) & Android (Kotlin)", desc: "Applications built for Apple and Google devices.", icon: "smartphone" },
      { title: "Cross-platform Flutter & React Native", desc: "Single codebase apps with native performance and 40% reduced maintenance costs.", icon: "layers" },
      { title: "Nafath digital identity integration", desc: "Citizen and resident authentication using Saudi Arabia's national digital identity.", icon: "shield-check" },
      { title: "Mada & STC Pay checkout", desc: "Payment processing built to PCI controls for Mada debit cards and digital wallets.", icon: "credit-card" },
    ],
    complianceBadge: "Built to KSA PDPL & NCA ECC",
    complianceList: [
      { title: "KSA Personal Data Protection Law (PDPL)", desc: "Full adherence to Saudi Arabia's personal data protection regulations and localized encryption." },
      { title: "NCA Essential Cybersecurity Controls (ECC)", desc: "Architectural alignment with National Cybersecurity Authority controls." },
    ],
    localIntegrations: [
      { title: "Nafath national identity", text: "Secure identity verification for Saudi citizens and residents." },
      { title: "Mada & Moyasar gateway", text: "Direct payment integration for Saudi Arabia's primary debit network." },
      { title: "STC Pay & Urpay wallets", text: "Mobile wallet checkouts for Saudi consumers." },
    ],
    techStack: ["Swift", "Kotlin", "Flutter", "React Native", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    caseStudies: [
      {
        slug: "bus-operator-platform",
        title: "Regional transit & ticketing platform",
        client: "GCC Transport Operator",
        outcome: "Automated passenger booking, mobile QR ticketing, and real-time fleet telematics.",
        tags: ["Flutter", "FastAPI", "IoT Telematics", "Offline Mode"],
      },
    ],
    faqs: [
      {
        q: "Can you integrate Nafath and Mada into our mobile app?",
        a: "Yes. We have direct experience integrating both Nafath for unified national identity verification and Mada (via Moyasar, PayTabs, or Checkout.com) for secure domestic card acquiring.",
      },
      {
        q: "How much does it cost to build a mobile app in Saudi Arabia?",
        a: "Published market guides for KSA mobile app builds commonly range from roughly SAR 90,000 for a focused MVP to SAR 400,000+ for a complex, multi-integration enterprise app. Those are market-typical figures, not a Konsilience quote. We scope and price each build to your actual feature set and give you a transparent SAR estimate before work starts.",
      },
      {
        q: "Can you host our app's backend in Saudi data centers?",
        a: "Yes. Where data residency applies, we deploy to local Saudi cloud regions (AWS Riyadh, Oracle, STC Cloud) rather than defaulting to a region outside the Kingdom.",
      },
    ],
    arabic: {
      h1: "شركة تطوير تطبيقات الجوال في المملكة العربية السعودية",
      metaTitle: "شركة تطوير تطبيقات الجوال في السعودية | Konsilience",
      metaDescription: "شركة تطوير تطبيقات الجوال في المملكة العربية السعودية. نهندس تطبيقات iOS وAndroid وFlutter مخصّصة متوافقة مع مدى وSTC Pay ونفاذ وقانون حماية البيانات السعودي.",
      eyebrow: "المملكة العربية السعودية • استوديو تطبيقات رؤية 2030",
      tagline: "هندسة تطبيقات جوال استهلاكية ومؤسسية باللغة العربية أولًا، مبنية لدعم الاقتصاد الرقمي لرؤية المملكة 2030.",
      heroStats: [
        ["متوافق مع", "قانون حماية البيانات السعودي وضوابط الهيئة الوطنية للأمن السيبراني"],
        ["2.5 ساعة", "فرق التوقيت مع الهند"],
        ["تكلفة أقل", "مقارنة بالاستوديوهات المحلية"],
        ["إتقان كامل", "للعربية RTL ونفاذ"],
      ],
      whyChooseUsTitle: "لماذا تختار الشركات السعودية Konsilience لتطبيقات الجوال",
      whyChooseUsPoints: [
        {
          title: "إتقان أصيل للغة العربية من اليمين إلى اليسار (RTL)",
          text: "نصمم تطبيقات جوال عربية أصيلة ثقافيًا، مع ترتيب تنقل معكوس، وخطوط عربية مخصصة، وتبديل فوري بين اللغتين دون أي كسر في التصميم.",
        },
        {
          title: "تكامل مع مدى وSTC Pay وميسر ونفاذ",
          text: "تكاملات جاهزة للإنتاج مع منصة الهوية الوطنية السعودية (نفاذ) وأبرز طرق الدفع بما فيها بطاقات مدى وSTC Pay.",
        },
        {
          title: "فارق توقيت 2.5 ساعة فقط (توقيت السعودية مقابل الهند)",
          text: "الفارق الزمني بين الرياض (توقيت السعودية) والهند لا يتجاوز 2.5 ساعة، ما يمنح فريقكم أكثر من 6 ساعات عمل مشترك مباشر يوميًا.",
        },
      ],
      deliverablesTitle: "مخرجات منتجات الجوال السعودية",
      deliverables: [
        { title: "تطبيقات iOS (Swift) وAndroid (Kotlin) الأصلية", desc: "تطبيقات عالية الأداء مبنية لأجهزة Apple وGoogle." },
        { title: "Flutter وReact Native متعددة المنصات", desc: "تطبيقات بقاعدة كود واحدة بأداء أصلي وتكاليف صيانة أقل بنسبة 40%." },
        { title: "تكامل الهوية الرقمية نفاذ", desc: "مصادقة للمواطنين والمقيمين باستخدام الهوية الرقمية الوطنية السعودية." },
        { title: "الدفع عبر مدى وSTC Pay", desc: "معالجة مدفوعات متوافقة مع معيار PCI لبطاقات مدى والمحافظ الرقمية." },
      ],
      complianceBadge: "متوافق مع قانون حماية البيانات السعودي وضوابط الهيئة الوطنية للأمن السيبراني",
      complianceList: [
        { title: "قانون حماية البيانات الشخصية السعودي (PDPL)", desc: "التزام كامل بأنظمة حماية البيانات الشخصية في المملكة والتشفير المحلي." },
        { title: "ضوابط الأمن السيبراني الأساسية (ECC)", desc: "توافق معماري مع ضوابط الهيئة الوطنية للأمن السيبراني." },
      ],
      faqs: [
        {
          q: "هل يمكنكم دمج نفاذ ومدى في تطبيق الجوال الخاص بنا؟",
          a: "نعم. لدينا خبرة مباشرة في دمج كل من نفاذ للتحقق الموحّد من الهوية الوطنية، ومدى (عبر Moyasar أو PayTabs أو Checkout.com) لقبول بطاقات الدفع المحلية بأمان.",
        },
      ],
    },
  },
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh",
    region: "Middle East / GCC",
    serviceType: "software",
    serviceSlug: "software-development-company-saudi-arabia",
    h1: "Custom Software Development Company in Saudi Arabia",
    metaTitle: "Software Development Company Saudi Arabia | Konsilience KSA",
    metaDescription: "Custom software development company for Saudi enterprises. We engineer scalable ERPs, cloud platforms & SaaS architectures built to KSA PDPL.",
    eyebrow: "Saudi Arabia • Vision 2030 Enterprise Software",
    regionalContext: {
      title: "Engineering software for Saudi Arabia's Vision 2030",
      paragraphs: [
        "Saudi software projects are shaped by a fast-moving national agenda. Under Vision 2030 and the government's digital-government drive, enterprises are expected to honour local data-residency rules under the Personal Data Protection Law (overseen by SDAIA) and to integrate with national platforms such as Nafath for identity. We design for those requirements from day one.",
        "In practice that means Arabic-first, RTL-correct interfaces, data architectures built to KSA PDPL with residency in Saudi cloud regions where required, and a reliable, event-driven approach for ERPs, multi-tenant SaaS and high-concurrency platforms. A staged modernisation path keeps existing operations running. AST (UTC+3) is only 2.5 hours behind our India team, so standups and releases line up with your day in Riyadh and Jeddah, and your source code and IP remain yours in full.",
      ],
    },
    tagline: "Enterprise software, cloud-native ERPs, and digital platforms for Saudi Arabia's industrial and commercial megaprojects.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Built to", "KSA PDPL & NCA ECC"],
      ["Lower cost", "vs local IT consultancies"],
      ["2.5 hours", "Timezone overlap with India"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "180 - 320 SAR/hr",
      konsilienceRate: "75 - 110 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
    },
    whyChooseUsTitle: "Why Saudi enterprises partner with Konsilience for custom software",
    whyChooseUsPoints: [
      {
        title: "Enterprise rigor built for Vision 2030 megaprojects",
        text: "We design reliable microservices, distributed cloud architectures, and event-driven backends that scale as your user base grows.",
      },
      {
        title: "AWS & Microsoft cloud Saudi Arabia data residency",
        text: "We architect cloud deployments specifically for AWS and Azure Saudi Arabia cloud regions to satisfy national data residency and sovereignty requirements.",
      },
    ],
    deliverablesTitle: "Saudi enterprise software capabilities",
    deliverables: [
      { title: "Custom enterprise ERP & CRM", desc: "Custom operational software that replaces manual workflows with automated systems.", icon: "database" },
      { title: "Multi-tenant cloud platforms", desc: "SaaS platforms with RBAC, automated tenant provisioning, and billing.", icon: "cloud" },
      { title: "Local cloud deployment in KSA", desc: "Deployments to local Saudi cloud regions satisfying government data residency regulations.", icon: "server" },
    ],
    complianceBadge: "Built to KSA PDPL & NCA ECC",
    complianceList: [
      { title: "KSA Personal Data Protection Law (PDPL)", desc: "Strict adherence to national data protection and localized encryption." },
      { title: "NCA Essential Cybersecurity Controls", desc: "Built to the cybersecurity baseline across all application tiers." },
    ],
    localIntegrations: [
      { title: "ZATCA e-invoicing phase 2", text: "Integration with Saudi Zakat, Tax and Customs Authority e-invoicing APIs." },
      { title: "Nafath national identity", text: "Citizen and resident verification for enterprise portals." },
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "Golang", "Python", "PostgreSQL", "AWS Saudi", "Docker", "Kubernetes"],
    caseStudies: [
      {
        slug: "legal-practice-suite",
        title: "Enterprise practice management platform",
        client: "GCC Corporate Law Firm",
        outcome: "Automated billing, document lifecycle and client-matter management built to reduce administrative overhead.",
        tags: ["React", "Node.js", "PostgreSQL", "Document Automation"],
      },
    ],
    faqs: [
      {
        q: "Do you support ZATCA Phase 2 e-invoicing integration?",
        a: "Yes. We engineer compliant ZATCA Phase 2 e-invoicing workflows with cryptographic stamp generation, XML generation, and direct API clearance with the ZATCA portal.",
      },
      {
        q: "How much does custom software development cost in Saudi Arabia?",
        a: "Market-typical ranges for a KSA custom software build commonly run from roughly SAR 150,000 for a focused MVP to SAR 500,000+ for an enterprise platform. These are market-typical figures, not a Konsilience quote. We give you a transparent SAR estimate scoped to your actual requirements before work starts.",
      },
      {
        q: "What ongoing support do you provide after launch?",
        a: "We offer tiered post-launch support with monitoring, incident response, and continuous improvement, so the platform keeps working after go-live.",
      },
    ],
  },
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh",
    region: "Middle East / GCC",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Software Developers for Saudi Arabia",
    metaTitle: "Hire Dedicated Indian Developers, Saudi Arabia | Konsilience",
    metaDescription: "Hire pre-vetted senior software engineers for Saudi companies. 2.5-hour timezone overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "Saudi Arabia • Engineering Staff Augmentation",
    tagline: "Augment your Saudi engineering team with vetted senior developers working on your timezone with zero local visa or sponsorship overhead.",
    regionalContext: {
      title: "Hiring engineers in Saudi Arabia without sponsorship overhead",
      paragraphs: [
        "Hiring expatriate engineers in the Kingdom requires an Iqama and work visa with sponsorship, GOSI social-insurance registration, and often a housing allowance, while employers also carry Saudization (Nitaqat) national-quota obligations. A B2B offshore pod carries none of these: no Iqama transfer, no sponsorship, and no Saudization impact.",
        "On timezone, AST (UTC+3) is only 2.5 hours behind India, so the working day overlaps almost end to end; the Kingdom's Sunday-to-Thursday week concentrates full overlap in the middle of the week. Data handling is aligned to the PDPL enforced by SDAIA and its data-residency expectations, and to the NCA Essential Cybersecurity Controls, with enterprise data kept in local Saudi cloud regions where required. The usual model is a dedicated monthly pod billed in SAR or USD, with no recruitment or visa fees.",
      ],
    },
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast talent matching"],
      ["Lower cost", "vs local hiring"],
      ["0", "Visa & Iqama overhead"],
    ],
    rateComparison: {
      localAgencyRate: "28,000 - 50,000 SAR/mo",
      konsilienceRate: "12,000 - 19,000 SAR/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why Saudi tech leaders hire dedicated engineers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Skip local Iqama & sponsorship delays",
        text: "Hiring software engineers locally in Riyadh involves high recruitment fees, visa quotas, Iqama transfer fees, and housing allowances. Konsilience provides senior engineers on a simple, predictable monthly invoice.",
      },
      {
        title: "Nearly identical working hours",
        text: "With only 2.5 hours difference between Riyadh and India, our developers collaborate live with your team throughout almost your entire workday.",
      },
    ],
    deliverablesTitle: "Senior roles available for deployment",
    deliverables: [
      { title: "Senior full-stack developers", desc: "React, Next.js, Node.js, TypeScript, Go, and Python architects.", icon: "code" },
      { title: "Mobile app developers", desc: "Native Swift, Kotlin, and Flutter specialists.", icon: "smartphone" },
      { title: "Cloud & DevOps engineers", desc: "AWS, Azure, Docker, Kubernetes, and CI/CD specialists.", icon: "server" },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      { title: "IP assigned to you", desc: "Code and intellectual property assigned to you under the contract." },
      { title: "Strict NDA & security", desc: "Hardware encryption, secure VPN, and background-checked professionals." },
    ],
    localIntegrations: [
      { title: "Slack & Microsoft Teams sync", text: "Daily communication directly in your workspace." },
      { title: "GitHub & Jira integration", text: "Pull requests, code reviews, and sprint tracking." },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "Golang", "Python", "Swift", "Kotlin", "AWS", "Docker"],
    caseStudies: [
      {
        slug: "enterprise-hrms",
        title: "Dedicated engineering pod for GCC venture",
        client: "HR Tech Platform",
        outcome: "Scaled the team with senior engineers to ship the client's core portal.",
        tags: ["Staff Augmentation", "Next.js", "Node.js", "AWS"],
      },
    ],
    faqs: [
      {
        q: "How does the contract and billing work for Saudi companies?",
        a: "We bill on a simple monthly invoice in SAR or USD. There are no recruitment fees or hidden charges, and you retain intellectual property ownership.",
      },
      {
        q: "How do you vet developers before they join our project?",
        a: "Every engineer goes through technical screening (coding assessment, system-design discussion) and a review of relevant project experience before being proposed to a client. You see their profile and can interview them directly before committing.",
      },
      {
        q: "Can we interview developers first, and what if one isn't the right fit?",
        a: "Yes, you interview and approve every developer before they start working on your project. Nobody is assigned without your sign-off. If a fit issue comes up after the engagement begins, raise it with your point of contact and we work through a resolution with you.",
      },
    ],
  },

  // --- QA / QATAR — HIRE DEDICATED DEVELOPERS ---
  {
    countryCode: "qa",
    countryName: "Qatar",
    cityName: "Doha",
    region: "Middle East / GCC",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for Qatar Companies",
    metaTitle: "Hire Dedicated Indian Developers for Qatar | Konsilience QA",
    metaDescription: "Hire pre-vetted senior software engineers for Doha and Qatar companies. 2.5-hour timezone overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "Doha • Qatar Team Augmentation",
    tagline: "Augment your Doha engineering team with pre-vetted, senior full-stack and mobile developers working on your exact Qatar timezone.",
    regionalContext: {
      title: "Hiring developers in Qatar: what an offshore pod removes",
      paragraphs: [
        "Hiring an expatriate engineer in Qatar means sponsoring a residency permit and work visa through the Ministry of Labour, enrolling in mandatory health insurance, and operating within Qatarization workforce-nationalization quotas that apply to many sectors. A B2B offshore pod with Konsilience sits outside all of this: no sponsorship, no Qatari work visa, and no quota impact on your headcount.",
        "On timezone, AST (UTC+3) is only 2.5 hours behind our India engineering centre, so the working day overlaps for almost your entire workday. Data handling can be aligned to Qatar's PDPPL (Law No. 13 of 2016). A typical engagement is a dedicated monthly pod billed in QAR or USD, with a short evaluation window before you commit. The figures below are market-typical, not a quote for your specific project.",
      ],
    },
    currency: "QAR",
    currencySymbol: "QAR ",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast talent matching"],
      ["Lower cost", "vs Doha hiring"],
      ["0", "Visa & quota overhead"],
    ],
    rateComparison: {
      localAgencyRate: "26,000 - 48,000 QAR/mo",
      konsilienceRate: "11,500 - 18,500 QAR/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why Doha CTOs hire dedicated developers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Skip local sponsorship & quota overhead",
        text: "Hiring in Doha involves visa sponsorship through the Ministry of Labour, mandatory health insurance, and Qatarization quota considerations. Konsilience provides pre-vetted senior engineers on a simple, transparent monthly invoice.",
      },
      {
        title: "2.5-hour timezone difference",
        text: "Our engineers in India work during your Qatar business hours, joining your morning standups and following your Jira sprint cycles live.",
      },
      {
        title: "Risk-free 2-week trial period",
        text: "Evaluate our engineer directly inside your codebase for 14 days. If you are not satisfied, you owe nothing or we provide an immediate replacement.",
      },
    ],
    deliverablesTitle: "Talent profiles available for dedicated deployment",
    deliverables: [
      { title: "Senior full-stack engineers", desc: "React, Next.js, Node.js, TypeScript, and Python developers with 6+ years experience.", icon: "code" },
      { title: "Mobile app specialists", desc: "Native iOS (Swift), Android (Kotlin), and cross-platform Flutter/React Native engineers.", icon: "smartphone" },
      { title: "Cloud & DevOps architects", desc: "AWS, Azure, Docker, and Kubernetes specialists maintaining zero-downtime CI/CD.", icon: "server" },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      { title: "100% intellectual property assignment", desc: "Every line of code produced is owned solely by your company under strict international IP assignment agreements." },
      { title: "NDA and security controls", desc: "Enforced NDAs, hardware disk encryption, multi-factor authentication, and secure VPN access." },
    ],
    localIntegrations: [
      { title: "Direct Slack & Microsoft Teams integration", text: "Engineers join your existing team channels." },
      { title: "Jira, GitHub & GitLab workflow sync", text: "Commits, pull requests, and code reviews directly into your repos." },
    ],
    techStack: ["React", "Next.js", "Node.js", "Golang", "Python", "Swift", "Kotlin", "Flutter", "PostgreSQL", "AWS"],
    // No case study: there is no verified client result for this market yet.
    caseStudies: [],
    deepDive: [
      {
        heading: "How a Qatar engagement typically starts",
        body: [
          "You do not need a full squad on day one. You can begin with one or two engineers, see how they work inside your own repositories during the two-week evaluation, and add people only when your roadmap calls for it.",
          "The aim of the first weeks is simple: get the engineer into your standups, agree on how code is reviewed, and ship something small enough for your Doha team to judge the quality for itself.",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly can a dedicated developer start on our Qatar project?",
        a: "We maintain a pre-vetted bench of senior developers ready to start within 3 to 7 business days following technical interviews and environment setup.",
      },
      {
        q: "Can we interview the developers before committing?",
        a: "Yes. You conduct direct technical and cultural interviews with candidates and make the final hiring decision. Nobody is assigned without your sign-off.",
      },
      {
        q: "What happens if a developer is not the right fit?",
        a: "We offer a 2-week risk-free evaluation. If an engineer doesn't meet your standards, we replace them immediately at no additional cost.",
      },
    ],
  },

  // --- OM / OMAN — HIRE DEDICATED DEVELOPERS ---
  {
    countryCode: "om",
    countryName: "Oman",
    cityName: "Muscat",
    region: "Middle East / GCC",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for Oman Companies",
    metaTitle: "Hire Dedicated Indian Developers for Oman | Konsilience OM",
    metaDescription: "Hire pre-vetted senior software engineers for Muscat and Oman companies. 1.5-hour timezone overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "Muscat • Oman Team Augmentation",
    tagline: "Augment your Muscat engineering team with pre-vetted, senior full-stack and mobile developers working on your exact Oman timezone.",
    regionalContext: {
      title: "Hiring developers in Oman: what an offshore pod removes",
      paragraphs: [
        "Hiring an expatriate engineer in Oman means sponsoring a labour card and residency through the Ministry of Labour, carrying Omanisation workforce-nationalization quota obligations, and arranging mandatory health insurance. A B2B offshore pod with Konsilience sits outside all of this: no labour card sponsorship and no quota impact on your Omani headcount.",
        "On timezone, GST (UTC+4) is only 1.5 hours behind our India engineering centre, so the working day overlaps almost end to end. Data handling can be aligned to Oman's Personal Data Protection Law (Royal Decree 6/2022), fully enforceable since February 2026. A typical engagement is a dedicated monthly pod billed in OMR or USD, with a short evaluation window before you commit. The figures below are market-typical, not a quote for your specific project.",
      ],
    },
    currency: "OMR",
    currencySymbol: "OMR ",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast talent matching"],
      ["Lower cost", "vs Muscat hiring"],
      ["0", "Labour card & quota overhead"],
    ],
    rateComparison: {
      localAgencyRate: "2,600 - 4,800 OMR/mo",
      konsilienceRate: "1,100 - 1,850 OMR/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why Muscat CTOs hire dedicated developers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Skip local labour card & quota overhead",
        text: "Hiring in Muscat involves labour card sponsorship, mandatory health insurance, and Omanisation quota considerations. Konsilience provides pre-vetted senior engineers on a simple, transparent monthly invoice.",
      },
      {
        title: "1.5-hour timezone difference",
        text: "Our engineers in India work during your Oman business hours, joining your morning standups and following your Jira sprint cycles live.",
      },
      {
        title: "Risk-free 2-week trial period",
        text: "Evaluate our engineer directly inside your codebase for 14 days. If you are not satisfied, you owe nothing or we provide an immediate replacement.",
      },
    ],
    deliverablesTitle: "Talent profiles available for dedicated deployment",
    deliverables: [
      { title: "Senior full-stack engineers", desc: "React, Next.js, Node.js, TypeScript, and Python developers with 6+ years experience.", icon: "code" },
      { title: "ERP & Odoo specialists", desc: "Engineers experienced in ERP customization and Odoo implementations for Omani businesses.", icon: "server" },
      { title: "Cloud & DevOps architects", desc: "AWS, Azure, Docker, and Kubernetes specialists maintaining zero-downtime CI/CD.", icon: "cpu" },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      { title: "100% intellectual property assignment", desc: "Every line of code produced is owned solely by your company under strict international IP assignment agreements." },
      { title: "NDA and security controls", desc: "Enforced NDAs, hardware disk encryption, multi-factor authentication, and secure VPN access." },
    ],
    localIntegrations: [
      { title: "Direct Slack & Microsoft Teams integration", text: "Engineers join your existing team channels." },
      { title: "Jira, GitHub & GitLab workflow sync", text: "Commits, pull requests, and code reviews directly into your repos." },
    ],
    techStack: ["React", "Next.js", "Node.js", "Golang", "Python", "Odoo", "PostgreSQL", "AWS"],
    // No case study: there is no verified client result for this market yet.
    caseStudies: [],
    deepDive: [
      {
        heading: "Growing your Muscat team step by step",
        body: [
          "Start with the role that is holding your project up, whether that is a full-stack developer, an Odoo specialist, or a DevOps engineer. You interview the candidate and make the final decision before any work begins.",
          "If the fit is right after the two-week evaluation, further roles can be added around the same workflow. The goal is a team that grows with your backlog, not a fixed headcount decided before the work is understood.",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly can a dedicated developer start on our Oman project?",
        a: "We maintain a pre-vetted bench of senior developers ready to start within 3 to 7 business days following technical interviews and environment setup.",
      },
      {
        q: "Can we interview the developers before committing?",
        a: "Yes. You conduct direct technical and cultural interviews with candidates and make the final hiring decision. Nobody is assigned without your sign-off.",
      },
      {
        q: "What happens if a developer is not the right fit?",
        a: "We offer a 2-week risk-free evaluation. If an engineer doesn't meet your standards, we replace them immediately at no additional cost.",
      },
    ],
  },

  // --- BH / BAHRAIN — HIRE DEDICATED DEVELOPERS ---
  {
    countryCode: "bh",
    countryName: "Bahrain",
    cityName: "Manama",
    region: "Middle East / GCC",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for Bahrain Companies",
    metaTitle: "Hire Dedicated Indian Developers for Bahrain | Konsilience",
    metaDescription: "Hire pre-vetted senior software engineers for Manama and Bahrain companies. 2.5-hour timezone overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "Manama • Bahrain Team Augmentation",
    tagline: "Augment your Manama engineering team with pre-vetted, senior full-stack and mobile developers working on your exact Bahrain timezone.",
    regionalContext: {
      title: "Hiring developers in Bahrain: what an offshore pod removes",
      paragraphs: [
        "Hiring an expatriate engineer in Bahrain means sponsoring a work permit through the Labour Market Regulatory Authority (LMRA), registering with the Social Insurance Organisation (SIO), and carrying Bahrainisation workforce-nationalization quota obligations. A B2B offshore pod with Konsilience sits outside all of this: no LMRA permit, no SIO enrolment, and no quota impact on your Bahraini headcount.",
        "On timezone, AST (UTC+3) is only 2.5 hours behind our India engineering centre, so the working day overlaps for roughly 90% of your workday. Data handling can be aligned to Bahrain's Personal Data Protection Law (Law No. 30 of 2018), including its restrictions on transferring personal data outside Bahrain. A typical engagement is a dedicated monthly pod billed in BHD or USD, with a short evaluation window before you commit. The figures below are market-typical, not a quote for your specific project.",
      ],
    },
    currency: "BHD",
    currencySymbol: "BHD ",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast talent matching"],
      ["Lower cost", "vs Manama hiring"],
      ["0", "LMRA permit & quota overhead"],
    ],
    rateComparison: {
      localAgencyRate: "1,650 - 3,000 BHD/mo",
      konsilienceRate: "700 - 1,150 BHD/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why Manama CTOs hire dedicated developers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Skip local LMRA permit & quota overhead",
        text: "Hiring in Manama involves LMRA work-permit sponsorship, SIO registration, and Bahrainisation quota considerations. Konsilience provides pre-vetted senior engineers on a simple, transparent monthly invoice.",
      },
      {
        title: "2.5-hour timezone difference",
        text: "Our engineers in India work during your Bahrain business hours, joining your morning standups and following your Jira sprint cycles live.",
      },
      {
        title: "Risk-free 2-week trial period",
        text: "Evaluate our engineer directly inside your codebase for 14 days. If you are not satisfied, you owe nothing or we provide an immediate replacement.",
      },
    ],
    deliverablesTitle: "Talent profiles available for dedicated deployment",
    deliverables: [
      { title: "Senior full-stack engineers", desc: "React, Next.js, Node.js, TypeScript, and Python developers with 6+ years experience.", icon: "code" },
      { title: "Mobile app specialists", desc: "Native iOS (Swift), Android (Kotlin), and cross-platform Flutter/React Native engineers, including open-banking and fintech flows.", icon: "smartphone" },
      { title: "Cloud & DevOps architects", desc: "AWS, Azure, Docker, and Kubernetes specialists maintaining zero-downtime CI/CD.", icon: "server" },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      { title: "100% intellectual property assignment", desc: "Every line of code produced is owned solely by your company under strict international IP assignment agreements." },
      { title: "NDA and security controls", desc: "Enforced NDAs, hardware disk encryption, multi-factor authentication, and secure VPN access." },
    ],
    localIntegrations: [
      { title: "Direct Slack & Microsoft Teams integration", text: "Engineers join your existing team channels." },
      { title: "Jira, GitHub & GitLab workflow sync", text: "Commits, pull requests, and code reviews directly into your repos." },
    ],
    techStack: ["React", "Next.js", "Node.js", "Golang", "Python", "Swift", "Kotlin", "Flutter", "PostgreSQL", "AWS"],
    // No case study: there is no verified client result for this market yet.
    caseStudies: [],
    deepDive: [
      {
        heading: "What to expect in the first weeks in Bahrain",
        body: [
          "An engagement usually opens with access and working agreements: NDA signed, repositories and Jira boards shared, and any limits on moving personal data outside Bahrain agreed before development starts.",
          "From there, the engineer joins your Manama team's standups and takes tickets from your sprint. The two-week evaluation gives you real pull requests to review before you decide whether to continue or expand the team.",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly can a dedicated developer start on our Bahrain project?",
        a: "We maintain a pre-vetted bench of senior developers ready to start within 3 to 7 business days following technical interviews and environment setup.",
      },
      {
        q: "Can we interview the developers before committing?",
        a: "Yes. You conduct direct technical and cultural interviews with candidates and make the final hiring decision. Nobody is assigned without your sign-off.",
      },
      {
        q: "What happens if a developer is not the right fit?",
        a: "We offer a 2-week risk-free evaluation. If an engineer doesn't meet your standards, we replace them immediately at no additional cost.",
      },
    ],
  },

  // --- KW / KUWAIT — HIRE DEDICATED DEVELOPERS ---
  {
    countryCode: "kw",
    countryName: "Kuwait",
    cityName: "Kuwait City",
    region: "Middle East / GCC",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for Kuwait Companies",
    metaTitle: "Hire Dedicated Indian Developers for Kuwait | Konsilience KW",
    metaDescription: "Hire pre-vetted senior software engineers for Kuwait City companies. 2.5-hour timezone overlap, English fluent, IP ownership, and major cost savings.",
    eyebrow: "Kuwait City • Kuwait Team Augmentation",
    tagline: "Augment your Kuwait City engineering team with pre-vetted, senior full-stack and mobile developers working on your exact Kuwait timezone.",
    regionalContext: {
      title: "Hiring developers in Kuwait: what an offshore pod removes",
      paragraphs: [
        "Hiring an expatriate engineer in Kuwait means sponsoring a residency and work permit through the Public Authority for Manpower (PAM), and carrying Kuwaitisation workforce-nationalization quota obligations that apply to many private-sector roles. A B2B offshore pod with Konsilience sits outside all of this: no PAM permit sponsorship and no quota impact on your Kuwaiti headcount.",
        "On timezone, AST (UTC+3) is only 2.5 hours behind our India engineering centre, so the working day overlaps for roughly 90% of your workday. Data handling can be aligned to CITRA's sector-specific Data Privacy Protection Regulations, the E-Transactions Law, and the Cybercrime Law. A typical engagement is a dedicated monthly pod billed in KWD or USD, with a short evaluation window before you commit. The figures below are market-typical, not a quote for your specific project.",
      ],
    },
    currency: "KWD",
    currencySymbol: "KWD ",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast talent matching"],
      ["Lower cost", "vs Kuwait City hiring"],
      ["0", "PAM permit & quota overhead"],
    ],
    rateComparison: {
      localAgencyRate: "1,900 - 3,400 KWD/mo",
      konsilienceRate: "800 - 1,300 KWD/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why Kuwait City CTOs hire dedicated developers through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Skip local PAM permit & quota overhead",
        text: "Hiring in Kuwait City involves PAM permit sponsorship and Kuwaitisation quota considerations. Konsilience provides pre-vetted senior engineers on a simple, transparent monthly invoice.",
      },
      {
        title: "2.5-hour timezone difference",
        text: "Our engineers in India work during your Kuwait business hours, joining your morning standups and following your Jira sprint cycles live.",
      },
      {
        title: "Risk-free 2-week trial period",
        text: "Evaluate our engineer directly inside your codebase for 14 days. If you are not satisfied, you owe nothing or we provide an immediate replacement.",
      },
    ],
    deliverablesTitle: "Talent profiles available for dedicated deployment",
    deliverables: [
      { title: "Senior full-stack engineers", desc: "React, Next.js, Node.js, TypeScript, and Python developers with 6+ years experience.", icon: "code" },
      { title: "ERP & logistics systems specialists", desc: "Engineers experienced in enterprise ERP and logistics platform builds for Kuwaiti businesses.", icon: "server" },
      { title: "Cloud & DevOps architects", desc: "AWS, Azure, Docker, and Kubernetes specialists maintaining zero-downtime CI/CD.", icon: "cpu" },
    ],
    complianceBadge: "Legally Protected IP & NDA",
    complianceList: [
      { title: "100% intellectual property assignment", desc: "Every line of code produced is owned solely by your company under strict international IP assignment agreements." },
      { title: "NDA and security controls", desc: "Enforced NDAs, hardware disk encryption, multi-factor authentication, and secure VPN access." },
    ],
    localIntegrations: [
      { title: "Direct Slack & Microsoft Teams integration", text: "Engineers join your existing team channels." },
      { title: "Jira, GitHub & GitLab workflow sync", text: "Commits, pull requests, and code reviews directly into your repos." },
    ],
    techStack: ["React", "Next.js", "Node.js", "Golang", "Python", "PostgreSQL", "AWS"],
    // No case study: there is no verified client result for this market yet.
    caseStudies: [],
    deepDive: [
      {
        heading: "Planning a development team for Kuwait",
        body: [
          "The right team size depends on your scope, so we begin by going through your backlog with you. A focused product may need a single senior engineer; an ERP or logistics platform may need backend, frontend, and DevOps skills together.",
          "You can start small, review the work during the two-week evaluation, and scale from there. Timelines are agreed with you once the scope is clear, not promised in advance.",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly can a dedicated developer start on our Kuwait project?",
        a: "We maintain a pre-vetted bench of senior developers ready to start within 3 to 7 business days following technical interviews and environment setup.",
      },
      {
        q: "Can we interview the developers before committing?",
        a: "Yes. You conduct direct technical and cultural interviews with candidates and make the final hiring decision. Nobody is assigned without your sign-off.",
      },
      {
        q: "What happens if a developer is not the right fit?",
        a: "We offer a 2-week risk-free evaluation. If an engineer doesn't meet your standards, we replace them immediately at no additional cost.",
      },
    ],
  },

  // --- DE / GERMANY & DACH ---
  {
    countryCode: "de",
    countryName: "Germany & DACH",
    cityName: "Berlin & Munich",
    region: "Europe",
    serviceType: "software",
    serviceSlug: "software-development-company-germany",
    h1: "Enterprise Software Development Company in Germany",
    metaTitle: "Software Development Company Germany | Konsilience DE",
    metaDescription: "Software development partner for German enterprises. We engineer industrial IoT, enterprise cloud platforms & SaaS architectures built to EU GDPR.",
    eyebrow: "Germany • Enterprise Software Engineering",
    tagline: "Architecture to German standards and agile delivery from India, for Mittelstand companies and scaleups, at offshore rates.",
    currency: "EUR",
    currencySymbol: "€",
    heroStats: [
      ["Built to", "EU GDPR & ISO 27001"],
      ["Lower cost", "vs German consultancies"],
      ["3.5 hours", "Daily working time overlap"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "€110 - €190 EUR/hr",
      konsilienceRate: "€32 - €50 EUR/hr",
      savingsPct: "offshore rates",
      turnaround: "Bi-Weekly Agile Sprints",
    },
    whyChooseUsTitle: "Why German companies outsource software engineering to Konsilience India",
    whyChooseUsPoints: [
      {
        title: "Engineering standards & clean code standards",
        text: "German enterprises demand verifiable software quality. We enforce strict test-driven development (TDD), full API documentation, and clean modular architectures.",
      },
      {
        title: "Built to EU GDPR and BSI IT-Grundschutz",
        text: "Zero-retention architectures, privacy by design, end-to-end data encryption, and local hosting in AWS Frankfurt (eu-central-1) to ensure full compliance.",
      },
      {
        title: "Lower cost than German IT consultancies",
        text: "German IT consultancies charge €120–€190/hr. Konsilience delivers senior software architects and full-stack engineers at €32–€50/hr.",
      },
    ],
    deliverablesTitle: "German enterprise software capabilities",
    deliverables: [
      { title: "Industrial IoT & edge computing", desc: "Data ingestion, telemetry processing, and edge device coordination platforms.", icon: "cpu" },
      { title: "Multi-tenant cloud platforms", desc: "Reliable SaaS architectures built with modern TypeScript, Go, and Python.", icon: "cloud" },
      { title: "European payment rails (SEPA, Giropay)", desc: "Integration with SEPA Direct Debit, Giropay, SOFORT, and Klarna.", icon: "credit-card" },
    ],
    complianceBadge: "Built to EU GDPR & BSI IT-Grundschutz",
    complianceList: [
      { title: "EU General Data Protection Regulation (GDPR)", desc: "Full architectural compliance with strict EU data privacy mandates." },
      { title: "BSI IT-Grundschutz & ISO 27001", desc: "Baseline security protection protocols embedded into deployment pipelines." },
    ],
    localIntegrations: [
      { title: "SEPA Direct Debit & Giropay", text: "Automated European account payments and recurring billing." },
      { title: "Klarna & SOFORT", text: "Instant European consumer payment checkouts." },
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "Golang", "Python", "PostgreSQL", "AWS Frankfurt", "Docker", "Kubernetes"],
    caseStudies: [
      {
        slug: "visual-inventory-tracker",
        title: "Industrial inventory & telemetry platform",
        client: "European Logistics Operator",
        outcome: "Real-time warehouse inventory tracking with automated ERP sync.",
        tags: ["Golang", "React", "PostgreSQL", "Docker"],
      },
    ],
    faqs: [
      {
        q: "How does Konsilience build to EU GDPR?",
        a: "We architect all systems with strict privacy-by-design principles, deploy code to AWS Frankfurt (eu-central-1), enforce data minimization, and sign formal EU Standard Contractual Clauses (SCC) and Data Processing Agreements (DPA).",
      },
    ],
  },
  {
    countryCode: "de",
    countryName: "Germany & DACH",
    cityName: "Berlin",
    region: "Europe",
    serviceType: "dedicated-developers",
    serviceSlug: "hire-dedicated-developers",
    h1: "Hire Dedicated Developers for German Companies",
    metaTitle: "Hire Dedicated Indian Developers, Germany | Konsilience",
    metaDescription: "Hire pre-vetted senior engineers for German startups and Mittelstand. 3.5-hour timezone overlap, English fluent, IP ownership, and cost savings.",
    eyebrow: "Germany • Engineering Staff Augmentation",
    tagline: "Augment your German engineering team with vetted senior developers working on your timezone with zero German employment overhead.",
    regionalContext: {
      title: "Germany's engineering shortage and the DACH offshore model",
      paragraphs: [
        "Germany faces a structural shortage of senior engineers and long hiring timelines. A local hire carries substantial employer social contributions across pension, health, unemployment and long-term-care insurance, strong dismissal protection under the Kündigungsschutzgesetz, and works-council obligations at scale. German law polices Scheinselbstständigkeit (false self-employment) strictly, so engaging local freelancers is risky; a B2B offshore pod removes that exposure.",
        "On timezone, CET/CEST gives around five hours of daily overlap. Because India is not on the EU adequacy list, transfers run on standard contractual clauses plus a data-processing agreement, aligned to EU GDPR and the BDSG, with BSI IT-Grundschutz or ISO 27001 controls and EU-region hosting. The DACH scope also covers Austria and Switzerland, whose FADP applies. The usual model is dedicated monthly engineers billed in EUR.",
      ],
    },
    currency: "EUR",
    currencySymbol: "€",
    heroStats: [
      ["Senior", "Vetted engineering talent"],
      ["48 hours", "Fast talent matching"],
      ["Lower cost", "vs German salaries"],
      ["Yours", "EU DPA & IP protection"],
    ],
    rateComparison: {
      localAgencyRate: "€9,000 - €16,000 EUR/mo",
      konsilienceRate: "€3,500 - €6,000 EUR/mo",
      savingsPct: "offshore rates",
      turnaround: "Start in 5 Days",
    },
    whyChooseUsTitle: "Why German engineering leaders hire through Konsilience",
    whyChooseUsPoints: [
      {
        title: "Hire despite Germany's tech talent shortage",
        text: "Germany faces an acute shortage of senior software engineers, with average hiring times exceeding 6 months. Konsilience provides pre-vetted senior developers ready to start within days.",
      },
      {
        title: "3.5 hours of daily overlapping working time",
        text: "Our engineers overlap with your German business day throughout your morning and early afternoon for standups, code reviews, and live Slack communication.",
      },
    ],
    deliverablesTitle: "Senior roles available for deployment",
    deliverables: [
      { title: "Senior full-stack developers", desc: "React, Next.js, Node.js, TypeScript, Go, and Python architects.", icon: "code" },
      { title: "Mobile app developers", desc: "Native Swift, Kotlin, and Flutter specialists.", icon: "smartphone" },
      { title: "Cloud & DevOps engineers", desc: "AWS, Azure, Docker, Kubernetes, and CI/CD specialists.", icon: "server" },
    ],
    complianceBadge: "EU DPA & Legally Protected IP",
    complianceList: [
      { title: "IP assigned to you", desc: "Code and intellectual property assigned to you under the contract." },
      { title: "EU data processing agreement (DPA)", desc: "Standard Contractual Clauses (SCC) to meet GDPR requirements." },
    ],
    localIntegrations: [
      { title: "Slack & Microsoft Teams sync", text: "Daily communication directly in your workspace." },
      { title: "GitHub & Jira integration", text: "Pull requests, code reviews, and sprint tracking." },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "Golang", "Python", "Swift", "Kotlin", "AWS", "Docker"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "Dedicated pod for European SaaS platform",
        client: "SaaS Scaleup",
        outcome: "Scaled engineering capacity with senior engineers to ship the client's core integration engine.",
        tags: ["Staff Augmentation", "Next.js", "PostgreSQL", "Tailwind"],
      },
    ],
    faqs: [
      {
        q: "What is the English proficiency level of the developers?",
        a: "All our senior engineers possess fluent professional English proficiency and have extensive experience working directly with international technical leaders.",
      },
    ],
  },
  // --- AE: DIGITAL MARKETING & SEO DUBAI ---
  {
    countryCode: "ae",
    countryName: "United Arab Emirates",
    cityName: "Dubai",
    region: "Middle East / GCC",
    serviceType: "digital-marketing",
    serviceSlug: "digital-marketing-agency-dubai",
    h1: "Digital Marketing & Performance Agency in Dubai, UAE",
    metaTitle: "Digital Marketing Agency Dubai, UAE | Konsilience AE",
    metaDescription: "Digital marketing & performance agency for Dubai & UAE. AI-driven PPC, bilingual Arabic/English SEO, social growth, and full-funnel CRO.",
    eyebrow: "Dubai • UAE Growth & Performance Studio",
    tagline: "Data-driven performance marketing, multi-channel customer acquisition, and conversion engineering for brands in Dubai.",
    currency: "AED",
    currencySymbol: "AED ",
    heroStats: [
      ["ROAS-led", "UAE campaigns"],
      ["90 min", "Timezone sync (GST vs IST)"],
      ["Lower cost", "vs Dubai studios"],
      ["Bilingual", "Arabic RTL & English fluent"],
    ],
    rateComparison: {
      localAgencyRate: "250 - 450 AED/hr",
      konsilienceRate: "90 - 150 AED/hr",
      savingsPct: "offshore rates",
      turnaround: "Weekly Growth Sprints",
    },
    whyChooseUsTitle: "Why Dubai brands choose Konsilience for digital marketing & growth",
    whyChooseUsPoints: [
      {
        title: "Bilingual GCC audience fluency (Arabic & English)",
        text: "We write Arabic copy and localized ads for Emirati nationals, GCC citizens, and UAE expats.",
      },
      {
        title: "Engineers who know marketing",
        text: "Unlike traditional agencies that only tweak keywords, our team integrates custom server-side CAPI tracking, Next.js page speed optimization, and automated conversion funnels.",
      },
      {
        title: "Full transparency & client ad account ownership",
        text: "You retain administrative ownership of your Google Ads, Meta Business Manager, TikTok Ads, and Google Analytics 4 properties with zero hidden markups.",
      },
      {
        title: "Small timezone difference (GST vs IST)",
        text: "With only 90 minutes of difference between Dubai and India, our growth strategists and ad managers sync live throughout your workday on Slack and Google Meet.",
      },
    ],
    deliverablesTitle: "Digital marketing deliverables for the UAE",
    deliverables: [
      { title: "Bilingual paid ads management", desc: "Google Search, Performance Max, Meta Ads, and TikTok/Snapchat campaigns targeted across the GCC.", icon: "target" },
      { title: "Arabic & English technical SEO", desc: "Enterprise on-page and programmatic SEO driving first-page rankings on Google.ae.", icon: "search" },
      { title: "Conversion rate optimization (CRO)", desc: "A/B testing, Arabic RTL audits, and checkout funnel optimization.", icon: "chart" },
      { title: "Executive social & LinkedIn ABM", desc: "High-authority B2B lead generation and executive thought leadership targeting UAE decision-makers.", icon: "share" },
      { title: "Server-side GA4 & attribution", desc: "First-party data tracking pipelines that recover attribution lost to iOS privacy constraints.", icon: "code" },
      { title: "Lifecycle email & SMS flows", desc: "Automated retention, cart recovery, and VIP nurture cadences in Arabic and English via Klaviyo and HubSpot.", icon: "mail" },
    ],
    complianceBadge: "Built to UAE PDPL & GCC ad standards",
    complianceList: [
      { title: "UAE Personal Data Protection Law (PDPL)", desc: "Strict adherence to Federal Decree-Law No. 45 regarding consumer consent, cookie opt-ins, and data localization." },
      { title: "National Media Council (NMC) advertising guidelines", desc: "Ad copy and influencer creatives aligned with UAE digital media advertising regulations." },
      { title: "PCI-DSS-aware conversion tracking", desc: "Zero sensitive customer financial data captured in conversion tracking or analytics pixels." },
    ],
    localIntegrations: [
      { title: "Snapchat & TikTok GCC ad managers", text: "Mobile ad channels with high youth reach in the Gulf." },
      { title: "Telr, PayTabs & Network International", text: "Accurate conversion event telemetry mapped to UAE payment gateways." },
    ],
    techStack: ["Google Ads", "Meta Ads", "TikTok Ads", "Semrush", "GA4", "Klaviyo", "HubSpot", "Microsoft Clarity"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "D2C luxury brand UAE growth scale",
        client: "GCC Retail Group",
        outcome: "Full-funnel paid media across Dubai and Abu Dhabi built to grow monthly revenue and blended return on ad spend.",
        tags: ["Performance Marketing", "Meta Ads", "Arabic Copy", "CRO"],
      },
    ],
    faqs: [
      {
        q: "Do you run campaigns in both Arabic and English?",
        a: "Yes. Every campaign structure, ad variant, and landing page is localized for dual-language consumption with native Arabic phrasing and English targeting.",
      },
      {
        q: "What ad channels perform best for consumer brands in Dubai?",
        a: "In the UAE, a multi-channel mix of Instagram/Meta, TikTok, and Snapchat paired with high-intent Google Search reaches people browsing and people ready to buy.",
      },
      {
        q: "How much does a digital marketing retainer cost in Dubai?",
        a: "Market-typical monthly retainers in Dubai commonly range from roughly AED 10,000 to AED 50,000+ depending on channel mix and ad spend managed. These are market-typical figures, not a Konsilience quote. We scope a retainer to your goals and budget rather than a fixed package.",
      },
      {
        q: "Who owns our ad accounts and data if we switch agencies?",
        a: "You do. Ad accounts, pixels, and campaign data are set up under your ownership from day one, so you keep full control and portability if you ever change agencies.",
      },
    ],
  },
  {
    countryCode: "ae",
    countryName: "United Arab Emirates",
    cityName: "Dubai",
    region: "Middle East / GCC",
    serviceType: "seo",
    serviceSlug: "seo-agency-dubai",
    h1: "Enterprise SEO Company in Dubai, UAE",
    metaTitle: "SEO Company in Dubai, UAE | Konsilience AE",
    metaDescription: "SEO agency in Dubai. Rank on Google.ae with technical SEO, Arabic & English keyword architecture, programmatic pages, and high-authority digital PR.",
    eyebrow: "Dubai • UAE Organic Search Studio",
    tagline: "Engineering sustainable first-page organic rankings and AI search visibility for high-growth UAE enterprises.",
    currency: "AED",
    currencySymbol: "AED ",
    heroStats: [
      ["Organic growth", "Target keywords on Google.ae"],
      ["SEO + GEO", "Organic & AI-search visibility"],
      ["Arabic & EN", "Dual-language search authority"],
      ["GEO ready", "Optimized for Perplexity & ChatGPT"],
    ],
    rateComparison: {
      localAgencyRate: "200 - 350 AED/hr",
      konsilienceRate: "80 - 130 AED/hr",
      savingsPct: "offshore rates",
      turnaround: "Monthly Milestone Deliverables",
    },
    whyChooseUsTitle: "Why UAE enterprises trust Konsilience for enterprise SEO",
    whyChooseUsPoints: [
      {
        title: "Technical SEO first",
        text: "We fix core site architecture, crawl bloat, JavaScript hydration, and Core Web Vitals to earn algorithmic trust that survives Google core updates.",
      },
      {
        title: "Arabic keyword and search intent research",
        text: "Direct targeting of local regional dialects, Arabic transliterations, and GCC consumer commercial search queries.",
      },
      {
        title: "Generative engine optimization (GEO)",
        text: "We structure your web entities and schema markup so AI search tools like ChatGPT, Perplexity, and Google AI Overviews cite your brand as the definitive authority.",
      },
      {
        title: "White-hat high-authority backlink acquisition",
        text: "Strict editorial placements and regional digital PR across reputable Middle Eastern and global technology publications.",
      },
    ],
    deliverablesTitle: "Enterprise SEO deliverables for Dubai enterprises",
    deliverables: [
      { title: "Technical SEO & Core Web Vitals audit", desc: "Diagnosis of indexability, mobile usability, and speed bottlenecks.", icon: "code" },
      { title: "Arabic & English keyword mapping", desc: "Intent-clustered keyword architecture driving commercial conversions on Google.ae.", icon: "search" },
      { title: "Programmatic SEO architecture", desc: "Landing pages for long-tail buyer searches across UAE cities.", icon: "layers" },
      { title: "High-authority digital PR & backlinks", desc: "White-hat contextual links from trusted regional and international publications.", icon: "award" },
      { title: "Generative AI search optimization (GEO)", desc: "Structured knowledge graphs ensuring presence in Perplexity and ChatGPT search answers.", icon: "spark" },
      { title: "Google Business Profile & local 3-pack", desc: "Optimization for Dubai, Abu Dhabi, and Sharjah map pack rankings.", icon: "pin" },
    ],
    complianceBadge: "Built to Google Search guidelines",
    complianceList: [
      { title: "Google Webmaster Guidelines", desc: "No spam, PBNs, or cloaking." },
      { title: "WCAG 2.2 accessibility", desc: "Accessible heading structures and contrast supporting inclusive digital experiences." },
    ],
    localIntegrations: [
      { title: "Google Search Console (MENA)", text: "Geocoding for Google.ae and United Arab Emirates regional indices." },
      { title: "Semrush & Ahrefs Middle East data", text: "Localized search volume tracking across Dubai and the Gulf." },
    ],
    techStack: ["Next.js", "Schema.org", "Semrush", "Ahrefs", "Screaming Frog", "Google Search Console"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "FinTech SEO in Dubai",
        client: "UAE FinTech Startup",
        outcome: "SEO programme targeting primary commercial keywords on Google.ae to grow qualified inbound demos.",
        tags: ["SEO", "Technical SEO", "Arabic SEO", "FinTech"],
      },
    ],
    faqs: [
      {
        q: "How long does it take to rank on Google.ae in Dubai?",
        a: "Technical fixes and initial rank improvements appear within 4 to 8 weeks. Competitive commercial terms and sustainable first-page rankings typically mature between months 3 and 6.",
      },
      {
        q: "Do you optimize for Arabic search keywords?",
        a: "Yes. We conduct extensive native Arabic search research to account for regional dialect nuances, Arabic search intent, and dual-language URL structures.",
      },
      {
        q: "How much does SEO cost in Dubai?",
        a: "Market-typical monthly SEO retainers in Dubai commonly range from roughly AED 5,000 to AED 20,000+ depending on competitiveness and scope. These are market-typical figures, not a Konsilience quote. We scope a plan to your specific keywords and market before quoting.",
      },
      {
        q: "What happens in the first 90 days of an SEO engagement?",
        a: "The first phase fixes crawlability, indexation, and on-page issues, and starts content and keyword work. Competitive commercial terms and durable first-page rankings typically build over the following months as authority strengthens.",
      },
    ],
  },
  // --- US: DIGITAL MARKETING USA ---
  {
    countryCode: "us",
    countryName: "United States",
    cityName: "United States",
    region: "North America",
    serviceType: "digital-marketing",
    serviceSlug: "digital-marketing-agency-usa",
    h1: "B2B SaaS & Enterprise Digital Marketing Agency in the USA",
    metaTitle: "Digital Marketing Agency USA | Konsilience US",
    metaDescription: "Data-driven digital marketing agency for US B2B SaaS and enterprise brands. Full-funnel demand gen, Google Ads, LinkedIn ABM, and technical SEO.",
    eyebrow: "USA • B2B Demand Generation Studio",
    tagline: "Pipeline generation, performance marketing, and conversion engineering for American technology companies.",
    currency: "USD",
    currencySymbol: "$",
    heroStats: [
      ["ROAS-led", "Paid campaigns"],
      ["Lower", "Customer acquisition cost"],
      ["Lower cost", "vs US consultancies"],
      ["Yours", "Transparent ad accounts"],
    ],
    rateComparison: {
      localAgencyRate: "$175 - $325/hr",
      konsilienceRate: "$50 - $90/hr",
      savingsPct: "offshore rates",
      turnaround: "Bi-Weekly Agile Sprints",
    },
    whyChooseUsTitle: "Why US tech leaders partner with Konsilience for growth",
    whyChooseUsPoints: [
      {
        title: "Enterprise-caliber growth strategy",
        text: "Our marketing squads combine quantitative data analysis, full-funnel CRO, and multivariate creative testing to lower acquisition cost.",
      },
      {
        title: "Technical marketers who understand engineering",
        text: "We deploy server-side CAPI pipelines, optimize Next.js Core Web Vitals, and build programmatic SEO engines that conventional marketing agencies cannot touch.",
      },
      {
        title: "Follow-the-sun operations",
        text: "Our US client leads and India-based senior performance analysts work in the same sprints, so testing and campaign changes continue around the clock.",
      },
      {
        title: "Compliance & privacy standards",
        text: "Full compliance with CCPA, FTC advertising rules, CAN-SPAM, and HIPAA privacy rules for healthtech clients.",
      },
    ],
    deliverablesTitle: "Full-funnel growth deliverables for US enterprises",
    deliverables: [
      { title: "B2B account-based marketing (ABM)", desc: "LinkedIn and programmatic campaigns aimed at Fortune 500 buying committees.", icon: "target" },
      { title: "Google Search & Performance Max", desc: "High-intent search capture with disciplined negative keyword matrices and automated bidding.", icon: "search" },
      { title: "Full-funnel conversion rate optimization", desc: "A/B testing, simpler signup steps, and pricing page redesigns to raise signups.", icon: "chart" },
      { title: "Enterprise & programmatic SEO", desc: "Topical cluster architectures and automated landing pages for organic search.", icon: "layers" },
      { title: "Lifecycle email & retention engineering", desc: "Automated onboarding, behavioral activation, and churn reduction flows via HubSpot and Klaviyo.", icon: "mail" },
      { title: "Server-side GA4 & BigQuery analytics", desc: "First-party event streaming and multi-touch attribution reporting dashboards.", icon: "code" },
    ],
    complianceBadge: "Built to CCPA, CAN-SPAM & FTC rules",
    complianceList: [
      { title: "California Consumer Privacy Act (CCPA)", desc: "Opt-out telemetry controls and compliant data processing workflows." },
      { title: "CAN-SPAM Act", desc: "Strict transactional and commercial email compliance with one-click unsubscribe automation." },
      { title: "FTC advertising guidelines", desc: "Verifiable claims, disclosure transparency, and transparent sponsorship tagging." },
    ],
    localIntegrations: [
      { title: "Stripe & HubSpot integration", text: "Connecting closed-won revenue back to initial ad click sources to calculate CAC." },
      { title: "LinkedIn Campaign Manager & Sales Nav", text: "Direct sync between CRM target accounts and matched audience ad cohorts." },
    ],
    techStack: ["Google Ads", "LinkedIn Ads", "Meta Ads", "HubSpot", "GA4", "BigQuery", "Semrush", "VWO"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "B2B SaaS pipeline acceleration",
        client: "US Cloud Software Provider",
        outcome: "Demand-generation programme built to grow qualified pipeline while lowering cost per sales demo.",
        tags: ["B2B Marketing", "LinkedIn ABM", "Google Ads", "CRO"],
      },
    ],
    faqs: [
      {
        q: "How do you coordinate with our US team across time zones?",
        a: "We provide dedicated US-timezone account management during your standard working hours, paired with evening engineering and creative production cycles.",
      },
      {
        q: "What ad budget size is ideal to work with Konsilience?",
        a: "We work with growth-stage startups and enterprises investing anywhere from $10,000 to $250,000+ per month in paid acquisition.",
      },
    ],
  },
  // --- UK: DIGITAL MARKETING LONDON ---
  {
    countryCode: "uk",
    countryName: "United Kingdom",
    cityName: "London",
    region: "Europe",
    serviceType: "digital-marketing",
    serviceSlug: "digital-marketing-agency-london",
    h1: "Digital Marketing & Performance Agency in London, UK",
    metaTitle: "Digital Marketing Agency London, UK | Konsilience UK",
    metaDescription: "Digital marketing and performance agency for London & UK businesses. Data-led SEO, multi-channel PPC, CRO, and marketing built to UK GDPR.",
    eyebrow: "London • UK Growth & Performance Agency",
    tagline: "Data-driven digital marketing and revenue engineering for UK businesses.",
    currency: "GBP",
    currencySymbol: "£",
    heroStats: [
      ["ROAS-led", "Paid campaigns"],
      ["4.5 hours", "Overlapping daily sync with London"],
      ["Lower cost", "vs central London studios"],
      ["Built to", "UK GDPR & PECR"],
    ],
    rateComparison: {
      localAgencyRate: "£130 - £240/hr",
      konsilienceRate: "£40 - £75/hr",
      savingsPct: "offshore rates",
      turnaround: "Weekly Sprint Cycles",
    },
    whyChooseUsTitle: "Why London & UK enterprises choose Konsilience",
    whyChooseUsPoints: [
      {
        title: "London-standard work at offshore rates",
        text: "Central London marketing agencies charge £150+ per hour for overhead; Konsilience provides senior digital marketing strategists at lower cost.",
      },
      {
        title: "Generative engine optimization (GEO)",
        text: "Position your brand to be cited directly in AI search engines including Perplexity, ChatGPT, and Google AI Overviews across the UK market.",
      },
      {
        title: "Strict UK GDPR & PECR privacy adherence",
        text: "We implement cookie banner consent mode v2, server-side data anonymization, and compliant email marketing protocols.",
      },
      {
        title: "Live daily collaboration during UK afternoon hours",
        text: "With only 4.5 hours of difference between London (GMT/BST) and India (IST), our teams hold live sprint reviews and campaign updates every day.",
      },
    ],
    deliverablesTitle: "End-to-end digital marketing deliverables for UK brands",
    deliverables: [
      { title: "Multi-channel paid media (PPC)", desc: "Google Ads, Performance Max, and Meta campaigns managed to a target ROAS in the UK.", icon: "target" },
      { title: "Technical & enterprise SEO", desc: "Core Web Vitals tuning, semantic schema, and high-domain UK authority link building.", icon: "search" },
      { title: "Conversion rate optimization (CRO)", desc: "Checkout and landing page experiments for UK visitors.", icon: "chart" },
      { title: "B2B LinkedIn lead generation", desc: "Account-targeted outreach and executive thought leadership designed for UK enterprise buyers.", icon: "share" },
      { title: "Lifecycle marketing & nurture", desc: "Automated customer retention sequences configured in Klaviyo, HubSpot, and ActiveCampaign.", icon: "mail" },
      { title: "Server-side tracking & analytics", desc: "Consent Mode v2 compliant GA4 measurement ensuring data integrity under UK GDPR.", icon: "code" },
    ],
    complianceBadge: "Built to UK GDPR, PECR & ICO rules",
    complianceList: [
      { title: "UK General Data Protection Regulation", desc: "Full adherence to the Data Protection Act 2018 and ICO guidance regarding marketing consent." },
      { title: "PECR privacy & electronic communications", desc: "Strict opt-in compliance for email marketing, tracking cookies, and retargeting tags." },
    ],
    localIntegrations: [
      { title: "UK open banking & Stripe UK", text: "Accurate tracking of Faster Payments and British credit card transactions." },
      { title: "Google Consent Mode v2", text: "Dynamic tag firing aligned with explicit user cookie consent choices." },
    ],
    techStack: ["Google Ads", "Meta Ads", "LinkedIn Ads", "GA4", "Semrush", "Klaviyo", "HubSpot", "VWO"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "London FinTech scaleup customer acquisition",
        client: "UK FinTech App",
        outcome: "Acquisition programme across the UK and European Union built to lower cost per acquisition and grow active monthly signups.",
        tags: ["FinTech", "PPC", "SEO", "CRO"],
      },
    ],
    faqs: [
      {
        q: "How do you build to UK GDPR with advertising tags?",
        a: "We configure Google Consent Mode v2 and server-side tracking so that tracking pixels only activate when explicit user consent is recorded.",
      },
      {
        q: "Do you have experience marketing to UK enterprise decision-makers?",
        a: "Yes. We run targeted LinkedIn ABM campaigns and executive thought-leadership content written for British C-suite readers.",
      },
    ],
  },
  // --- CA: DIGITAL MARKETING CANADA ---
  {
    countryCode: "ca",
    countryName: "Canada",
    cityName: "Toronto & Vancouver",
    region: "North America",
    serviceType: "digital-marketing",
    serviceSlug: "digital-marketing-agency-canada",
    h1: "Digital Marketing & Growth Agency in Canada",
    metaTitle: "Digital Marketing Agency Canada | Konsilience CA",
    metaDescription: "Digital marketing agency for Canadian businesses in Toronto, Vancouver, and Montreal. PIPEDA & CASL compliant SEO, Google Ads, and full-funnel CRO.",
    eyebrow: "Canada • Growth & Demand Generation",
    tagline: "Digital marketing and conversion engineering for Canadian businesses.",
    currency: "CAD",
    currencySymbol: "C$",
    heroStats: [
      ["ROAS-led", "Paid campaigns"],
      ["Bilingual", "English & French Canadian campaigns"],
      ["Lower cost", "vs local Canadian agencies"],
      ["Built to", "PIPEDA & CASL anti-spam"],
    ],
    rateComparison: {
      localAgencyRate: "C$160 - C$280/hr",
      konsilienceRate: "C$50 - C$95/hr",
      savingsPct: "offshore rates",
      turnaround: "Bi-Weekly Agile Sprints",
    },
    whyChooseUsTitle: "Why Canadian enterprises partner with Konsilience",
    whyChooseUsPoints: [
      {
        title: "Bilingual Canadian market competence",
        text: "Full capability to produce dual-language English and French Canadian marketing assets aligned with provincial requirements.",
      },
      {
        title: "Full PIPEDA & CASL Anti-Spam compliance",
        text: "Strict adherence to Canada's Anti-Spam Legislation (CASL) and federal/provincial privacy laws (Law 25).",
      },
      {
        title: "Engineering-grade digital marketing",
        text: "We combine code-level Core Web Vitals optimization, programmatic SEO, and server-side analytics with creative ad design.",
      },
      {
        title: "Lower rates for Canadian scaleups",
        text: "Save $80,000+ annually compared to hiring boutique digital marketing agencies in downtown Toronto or Vancouver.",
      },
    ],
    deliverablesTitle: "Canadian enterprise digital marketing services",
    deliverables: [
      { title: "Google Ads & Performance Max", desc: "High-intent paid search targeted across Canadian metropolitan and provincial regions.", icon: "target" },
      { title: "Technical & programmatic SEO", desc: "Top-ranking keyword optimization across Google.ca for English and French searches.", icon: "search" },
      { title: "Conversion rate optimization (CRO)", desc: "UX testing, bilingual form optimization, and cart checkout lift.", icon: "chart" },
      { title: "B2B LinkedIn demand generation", desc: "Account-targeted campaigns reaching Canadian tech, financial, and industrial leaders.", icon: "share" },
      { title: "CASL-aware lifecycle email", desc: "Automated retention and onboarding email cadences with strict opt-in governance.", icon: "mail" },
      { title: "Analytics & server-side GA4", desc: "Attribution pipelines that tie revenue back to the campaign that produced it.", icon: "code" },
    ],
    complianceBadge: "Built to PIPEDA, Law 25 & CASL",
    complianceList: [
      { title: "Canada's Anti-Spam Legislation (CASL)", desc: "Explicit opt-in verification and automated subscriber management preventing regulatory fines." },
      { title: "PIPEDA & Quebec Law 25", desc: "Personal information governance and consent mechanisms." },
    ],
    localIntegrations: [
      { title: "Interac & Moneris conversion tracking", text: "E-commerce conversion tracking for Canadian native payment systems." },
      { title: "Google.ca geotargeting", text: "Localized search engine indexation across Ontario, BC, Quebec, and Alberta." },
    ],
    techStack: ["Google Ads", "Meta Ads", "LinkedIn Ads", "GA4", "Semrush", "Klaviyo", "HubSpot", "VWO"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "Canadian SaaS growth engine",
        client: "Toronto SaaS Platform",
        outcome: "Organic and paid search programme for the Canadian market built to grow inbound demo requests.",
        tags: ["SaaS Growth", "Google Ads", "SEO", "Canada"],
      },
    ],
    faqs: [
      {
        q: "Do you ensure CASL compliance for Canadian email campaigns?",
        a: "Yes. Every email workflow is configured to adhere strictly to CASL consent requirements, identification disclosures, and instant unsubscribe links.",
      },
      {
        q: "Can you run campaigns targeted specifically to Quebec?",
        a: "Yes. We create localized French Canadian copy and adhere to Bill 96 and Law 25 consumer language and privacy requirements.",
      },
    ],
  },
  // --- AU: DIGITAL MARKETING AUSTRALIA ---
  {
    countryCode: "au",
    countryName: "Australia",
    cityName: "Sydney & Melbourne",
    region: "Asia-Pacific",
    serviceType: "digital-marketing",
    serviceSlug: "digital-marketing-agency-australia",
    h1: "Digital Marketing & SEO Agency in Australia",
    metaTitle: "Digital Marketing Agency Australia | Konsilience AU",
    metaDescription: "Digital marketing and SEO agency for Australian businesses. Data-driven PPC, Google.com.au SEO, and conversion optimization for Sydney and Melbourne brands.",
    eyebrow: "Australia • Digital Growth Studio",
    tagline: "Performance marketing and customer acquisition for Australian enterprises.",
    currency: "AUD",
    currencySymbol: "A$",
    heroStats: [
      ["ROAS-led", "Paid campaigns"],
      ["Organic growth", "Target keywords on Google.com.au"],
      ["Lower cost", "vs Sydney agencies"],
      ["Built to", "Australian Privacy Principles"],
    ],
    rateComparison: {
      localAgencyRate: "A$160 - A$260/hr",
      konsilienceRate: "A$50 - A$90/hr",
      savingsPct: "offshore rates",
      turnaround: "Weekly Growth Sprints",
    },
    whyChooseUsTitle: "Why Australian brands partner with Konsilience",
    whyChooseUsPoints: [
      {
        title: "Morning timezone alignment with India",
        text: "India's working day starts during Australian business hours, so morning syncs and ad changes happen live.",
      },
      {
        title: "Lower cost than Sydney & Melbourne agencies",
        text: "Work with growth engineers, conversion designers, and performance marketers at a fraction of local agency retainers.",
      },
      {
        title: "Australian Privacy Principles (APPs)",
        text: "Full architectural alignment with the Privacy Act 1988, Spam Act 2003, and Consumer Data Right frameworks.",
      },
      {
        title: "Transparent reporting & direct channel access",
        text: "No hidden agency margins on media spend; you retain complete ownership of all ad accounts and conversion pixels.",
      },
    ],
    deliverablesTitle: "Australian enterprise digital marketing services",
    deliverables: [
      { title: "Google Search & Shopping Ads", desc: "High-intent paid search capturing buyers across Sydney, Melbourne, Brisbane, and Perth.", icon: "target" },
      { title: "Technical & programmatic SEO", desc: "White-hat SEO for competitive searches on Google.com.au.", icon: "search" },
      { title: "Conversion rate optimization (CRO)", desc: "A/B testing, user flow audits, and cart checkout optimization.", icon: "chart" },
      { title: "B2B LinkedIn demand generation", desc: "ABM campaigns that reach Australian C-suite decision-makers.", icon: "share" },
      { title: "Spam Act-aware email nurture", desc: "Automated customer retention, cart recovery, and loyalty flows in Klaviyo and HubSpot.", icon: "mail" },
      { title: "GA4 analytics & edge attribution", desc: "Server-side tracking pipelines measuring accurate customer acquisition cost and LTV.", icon: "code" },
    ],
    complianceBadge: "Built to Privacy Act 1988 & Spam Act 2003",
    complianceList: [
      { title: "Australian Privacy Principles (APPs)", desc: "Adherence to Schedule 1 of the Privacy Act 1988 regarding collection, use, and security of personal information." },
      { title: "Spam Act 2003", desc: "Strict commercial electronic messaging compliance with express consent protocols." },
    ],
    localIntegrations: [
      { title: "PayID & CommBank gateways", text: "Conversion events mapped to Australian domestic payment methods." },
      { title: "Google.com.au geocoding", text: "Targeted regional crawling and indexing for Australian capital cities." },
    ],
    techStack: ["Google Ads", "Meta Ads", "LinkedIn Ads", "GA4", "Semrush", "Klaviyo", "HubSpot", "VWO"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "Australian e-commerce revenue lift",
        client: "Melbourne Retailer",
        outcome: "Google Shopping and paid-search programme built to grow monthly online sales and return on ad spend.",
        tags: ["E-Commerce", "Google Shopping", "SEO", "Australia"],
      },
    ],
    faqs: [
      {
        q: "How does the timezone difference work between Australia and India?",
        a: "Australian business hours overlap with India's morning and afternoon for 4 to 5 hours every business day.",
      },
      {
        q: "Do you specialize in B2B marketing for Australian technology companies?",
        a: "Yes. We run LinkedIn ABM, high-intent Google Search, and conversion-focused content marketing for Australian SaaS and tech companies.",
      },
    ],
  },
  // --- SA: DIGITAL MARKETING SAUDI ARABIA ---
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh & Jeddah",
    region: "Middle East / GCC",
    serviceType: "digital-marketing",
    serviceSlug: "digital-marketing-agency-saudi-arabia",
    h1: "Digital Marketing Agency in Saudi Arabia (Riyadh)",
    metaTitle: "Digital Marketing Agency Saudi Arabia | Konsilience KSA",
    metaDescription: "Digital marketing agency for Saudi enterprises. Arabic-first SEO, Snapchat & TikTok ads, Google Search, and Vision 2030 digital growth strategies.",
    eyebrow: "Riyadh • KSA Performance Marketing Studio",
    tagline: "Arabic-first digital marketing and customer acquisition for Saudi brands, enterprises, and Vision 2030 initiatives.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["ROAS-led", "KSA campaigns"],
      ["Arabic first", "Native Arabic copy & visuals"],
      ["Lower cost", "vs Riyadh studios"],
      ["Built to", "KSA PDPL & CITC"],
    ],
    rateComparison: {
      localAgencyRate: "280 - 450 SAR/hr",
      konsilienceRate: "95 - 160 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Weekly Sprint Cycles",
    },
    whyChooseUsTitle: "Why Saudi enterprises choose Konsilience for digital marketing",
    whyChooseUsPoints: [
      {
        title: "Native Saudi dialect & cultural resonance",
        text: "We write Arabic ad copy that fits Saudi cultural norms and national holidays.",
      },
      {
        title: "Snapchat and TikTok advertising in the GCC",
        text: "Experience with the ad formats with the highest reach in Saudi Arabia: Snapchat Lens/Story ads, TikTok commercial campaigns, and Instagram Reels.",
      },
      {
        title: "Arabic technical SEO for Google.com.sa",
        text: "Optimizing Arabic search phrasing, transliterations, and local business citations across Riyadh, Jeddah, and Dammam.",
      },
      {
        title: "Full alignment with Vision 2030 digital directives",
        text: "Helping Saudi businesses modernize customer acquisition, scale e-commerce, and build domestic brand authority.",
      },
    ],
    deliverablesTitle: "Saudi Arabia enterprise digital marketing services",
    deliverables: [
      { title: "Snapchat & TikTok paid media", desc: "Short-form video ads and sponsored lenses for consumer products.", icon: "target" },
      { title: "Arabic & English Google Ads", desc: "Search and Performance Max campaigns capturing active high-intent queries across KSA.", icon: "search" },
      { title: "Arabic technical SEO", desc: "Top organic rankings on Google.com.sa for high-value commercial keywords.", icon: "layers" },
      { title: "Conversion rate optimization (CRO)", desc: "Arabic RTL checkout optimization, Mada payment flow tuning, and mobile UX refinement.", icon: "chart" },
      { title: "Executive social & B2B lead gen", desc: "Targeted LinkedIn presence and thought leadership reaching Saudi government and corporate executives.", icon: "share" },
      { title: "Lifecycle SMS & email automation", desc: "Bilingual SMS and email sequences that bring customers back to buy again.", icon: "mail" },
    ],
    complianceBadge: "Built to KSA PDPL & media rules",
    complianceList: [
      { title: "Saudi Personal Data Protection Law (PDPL)", desc: "Adherence to Royal Decree No. M/19 regarding consent management, data localization, and consumer rights." },
      { title: "General Authority for Media Regulation (GAMR)", desc: "Advertising copy and media assets conforming strictly to Saudi advertising licensing rules." },
    ],
    localIntegrations: [
      { title: "Mada & STC Pay telemetry", text: "Accurate tracking of domestic Saudi debit card transactions and mobile wallet purchases." },
      { title: "Google.com.sa geotargeting", text: "Dedicated search engine visibility tuned for the Kingdom of Saudi Arabia." },
    ],
    techStack: ["Snapchat Ads", "TikTok Ads", "Google Ads", "Meta Ads", "GA4", "Semrush", "Klaviyo", "Hotjar"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "Saudi e-commerce revenue surge",
        client: "Riyadh Retail Group",
        outcome: "Social-commerce campaigns across Snapchat and TikTok built to grow online orders around peak seasonal demand such as Saudi National Day.",
        tags: ["KSA Growth", "Snapchat Ads", "TikTok", "Arabic SEO"],
      },
    ],
    faqs: [
      {
        q: "Which social media platforms deliver the best return in Saudi Arabia?",
        a: "Snapchat and TikTok have large consumer audiences in Saudi Arabia, while LinkedIn and Google Search bring in most B2B and enterprise software leads.",
      },
      {
        q: "Do you write native Saudi Arabic copy?",
        a: "Yes. Our linguists and copywriters write Saudi Arabic that reflects local idioms and consumer preferences.",
      },
      {
        q: "How much does a digital marketing retainer cost in Saudi Arabia?",
        a: "Market-typical monthly retainers in Saudi Arabia commonly range from roughly SAR 10,000 to SAR 50,000+ depending on channel mix and ad spend managed. These are market-typical figures, not a Konsilience quote. We scope a retainer to your goals and budget rather than a fixed package.",
      },
      {
        q: "Who owns our ad accounts and data if we switch agencies?",
        a: "You do. Ad accounts, pixels, and campaign data are set up under your ownership from day one, so you keep full control and portability if you ever change agencies.",
      },
    ],
  },
  // --- DE: DIGITAL MARKETING GERMANY ---
  {
    countryCode: "de",
    countryName: "Germany & DACH",
    cityName: "Berlin & Munich",
    region: "Europe",
    serviceType: "digital-marketing",
    serviceSlug: "digital-marketing-agency-germany",
    h1: "Digital Marketing & B2B SEO Agency in Germany",
    metaTitle: "Digital Marketing Agency Germany | Konsilience DE",
    metaDescription: "Digital marketing agency for German enterprises, built to GDPR. Technical SEO, Google Ads, LinkedIn B2B lead generation, and conversion engineering.",
    eyebrow: "Germany • B2B Demand Generation Studio",
    tagline: "Digital marketing and conversion optimization built to German data privacy rules.",
    currency: "EUR",
    currencySymbol: "€",
    heroStats: [
      ["ROAS-led", "Paid campaigns"],
      ["Built to", "EU GDPR & TTDSG"],
      ["Lower cost", "vs German agencies"],
      ["B2B focus", "Enterprise & Mittelstand lead gen"],
    ],
    rateComparison: {
      localAgencyRate: "140 - 240 €/hr",
      konsilienceRate: "50 - 90 €/hr",
      savingsPct: "offshore rates",
      turnaround: "Bi-Weekly Agile Sprints",
    },
    whyChooseUsTitle: "Why German enterprises partner with Konsilience",
    whyChooseUsPoints: [
      {
        title: "Strict German data privacy discipline (GDPR & TTDSG)",
        text: "We implement Consent Mode v2, server-side data anonymization, and cookie-less tracking architectures that satisfy German data protection officers.",
      },
      {
        title: "Technical engineering marketers",
        text: "We fix Core Web Vitals, build programmatic SEO architectures, and resolve JavaScript hydration issues that conventional marketing agencies fail to diagnose.",
      },
      {
        title: "Over 5 hours of overlapping working time daily",
        text: "With only 3.5 hours difference between Germany (CET/CEST) and India (IST), our growth strategists collaborate live with your team every afternoon.",
      },
      {
        title: "Lower cost than Munich & Frankfurt agencies",
        text: "Reallocate excessive agency retainer fees directly into high-ROI media spend and conversion engineering experiments.",
      },
    ],
    deliverablesTitle: "German enterprise digital marketing services",
    deliverables: [
      { title: "B2B LinkedIn ABM campaigns", desc: "Targeted campaigns reaching German C-suite and Mittelstand engineering directors.", icon: "share" },
      { title: "Google Search & Shopping Ads", desc: "High-intent paid search management across Germany, Austria, and Switzerland.", icon: "target" },
      { title: "Technical & programmatic SEO", desc: "Top Google.de search rankings built on clean architecture, semantic schema, and speed.", icon: "search" },
      { title: "Conversion rate optimization (CRO)", desc: "User flow testing and form optimization for cautious European buyers.", icon: "chart" },
      { title: "GDPR-aware lifecycle marketing", desc: "Double opt-in email flows configured in HubSpot and ActiveCampaign with full privacy safeguards.", icon: "mail" },
      { title: "Server-side tracking & analytics", desc: "No unauthorized third-party telemetry, built to the German TTDSG.", icon: "code" },
    ],
    complianceBadge: "Built to EU GDPR & German TTDSG",
    complianceList: [
      { title: "EU General Data Protection Regulation (GDPR)", desc: "Strict adherence to privacy by design, data minimization, and standardized EU DPA agreements." },
      { title: "Telecommunications Telemedia Data Protection Act (TTDSG)", desc: "Zero tracking cookies activated without explicit, granular user consent." },
    ],
    localIntegrations: [
      { title: "SEPA & Klarna conversion telemetry", text: "Accurate tracking for German domestic bank debit and buy-now-pay-later checkouts." },
      { title: "Google.de geocoding & indexing", text: "Regional search campaigns across Berlin, Munich, Frankfurt, and Hamburg." },
    ],
    techStack: ["Google Ads", "LinkedIn Ads", "GA4", "Semrush", "HubSpot", "Matomo", "VWO"],
    caseStudies: [
      {
        slug: "shared-inbox-help-desk",
        title: "German B2B industrial scaleup growth",
        client: "German Industrial IoT Provider",
        outcome: "B2B demand-generation across the DACH region built to grow qualified sales leads while lowering cost per acquisition.",
        tags: ["B2B Marketing", "LinkedIn Ads", "SEO", "Germany"],
      },
    ],
    faqs: [
      {
        q: "How do you ensure GDPR and TTDSG compliance for digital campaigns in Germany?",
        a: "We configure server-side tracking, anonymize IP addresses, integrate with certified CMPs like Usercentrics, and strictly honor user cookie rejections.",
      },
      {
        q: "Do you offer marketing services in German and English?",
        a: "Yes. We manage bilingual German and English campaigns to address both domestic German buyers and international European markets.",
      },
    ],
  },
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh",
    region: "Middle East / GCC",
    serviceType: "fintech-app",
    serviceSlug: "fintech-app-development-saudi-arabia",
    h1: "Fintech App Development Company in Saudi Arabia",
    metaTitle: "Fintech App Development Company Saudi Arabia | Konsilience",
    metaDescription: "SAMA-aware, Sharia-ready fintech app development for Saudi Arabia. Wallets and BNPL built to the PDPL, with mada, SADAD and Nafath integration.",
    eyebrow: "Saudi Arabia • SAMA-Aware Fintech Engineering",
    tagline: "Digital wallets, BNPL, and open-banking platforms for Saudi Arabia, built around SAMA's licensing path, the PDPL, and Sharia-compliant architecture.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Built to", "SAMA rules & KSA PDPL"],
      ["Sharia-ready", "financial architecture"],
      ["mada · SADAD · sarie", "· Nafath integration"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "250 - 450 SAR/hr",
      konsilienceRate: "90 - 140 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
      localAgencyCons: [
        "High project minimums plus compliance-integration premiums",
        "SAMA/PDPL work subcontracted, not in-house",
        "Slow 4-6 month delivery cycles",
      ],
    },
    whyChooseUsTitle: "Why Saudi fintechs and banks partner with Konsilience",
    whyChooseUsPoints: [
      {
        title: "We build to SAMA's requirements",
        text: "We engineer wallets, BNPL, and open-banking products to satisfy the Saudi Central Bank's rules and support your licensing or Regulatory Sandbox application. The compliance architecture is part of the design.",
      },
      {
        title: "Sharia-compliant financial architecture by design",
        text: "We structure lending and BNPL flows to avoid riba, using Murabaha/Tawarruq-style models and compliant late-fee handling, ready for your Sharia board's review.",
      },
      {
        title: "Real KSA payment-rail & eKYC integration",
        text: "mada, SADAD, sarie instant payments, STC Pay, and gateways like HyperPay, Geidea and Moyasar. We also wire Nafath SSO and Yakeen identity verification into onboarding.",
      },
      {
        title: "PDPL-first data engineering with KSA hosting",
        text: "Architectures designed for data residency in Saudi cloud regions (AWS Riyadh, Oracle, STC Cloud) with consent, audit and breach-notification controls aligned to the PDPL.",
      },
    ],
    deliverablesTitle: "Saudi fintech solutions we build",
    deliverables: [
      { title: "Digital wallets (STC Pay-style)", desc: "Stored-value wallets with mada/SADAD top-up, P2P transfer, and sarie instant settlement.", icon: "credit-card" },
      { title: "BNPL & consumer finance (Tamara/Tabby-style)", desc: "Sharia-compliant instalment engines with eligibility, late-fee and settlement logic built to SAMA's BNPL rules.", icon: "layers" },
      { title: "Digital bank & neobank cores", desc: "Account, ledger, and payments cores with KYC onboarding and open-banking connectivity.", icon: "database" },
      { title: "SME lending & remittance apps", desc: "Underwriting workflows, disbursement, and cross-border remittance rails for Saudi businesses.", icon: "chart" },
      { title: "Open-banking aggregation", desc: "Account-information and payment-initiation flows against SAMA's Open Banking Framework and the Open Banking Lab.", icon: "cloud" },
    ],
    complianceBadge: "Built to SAMA rules & KSA PDPL",
    complianceList: [
      { title: "SAMA regulatory alignment", desc: "Products built to the Saudi Central Bank's payment, finance and open-banking rules, with support through the Regulatory Sandbox and licensing path." },
      { title: "KSA Personal Data Protection Law (PDPL)", desc: "Data-residency, consent, breach-notification and SDAIA registration controls designed into the platform." },
      { title: "Sharia compliance", desc: "Riba-free product structures ready for your Sharia board's certification." },
      { title: "NCA Essential Cybersecurity Controls (ECC)", desc: "Security architecture aligned to the National Cybersecurity Authority's controls." },
    ],
    localIntegrations: [
      { title: "mada & SADAD", text: "National card scheme and bill-payment rails for cards, top-ups and biller onboarding." },
      { title: "sarie instant payments", text: "Real-time transfers, including mobile-number-as-IBAN aliasing for wallets." },
      { title: "STC Pay & gateways", text: "Wallet interoperability plus HyperPay, Geidea and Moyasar payment gateways." },
      { title: "Nafath & Yakeen eKYC", text: "National-identity SSO and identity verification wired into onboarding and AML checks." },
    ],
    techStack: ["React Native", "Flutter", "Node.js", "NestJS", "Go", "PostgreSQL", "Kafka", "Kubernetes", "AWS (Riyadh)", "Terraform"],
    caseStudies: [],
    faqs: [
      {
        q: "Do I need a SAMA licence to launch a fintech app in Saudi Arabia?",
        a: "Usually yes, depending on the product. Payments, BNPL/consumer finance and open-banking services are licensed by the Saudi Central Bank (SAMA), and new entrants often start in SAMA's Regulatory Sandbox. We build your product to meet those requirements and support you through the sandbox and licensing process. You, the operator, hold the licence.",
      },
      {
        q: "Does the PDPL require hosting data inside Saudi Arabia?",
        a: "Saudi Arabia's Personal Data Protection Law sets data-residency, consent and cross-border-transfer rules, and financial data is treated sensitively. We default to Saudi cloud regions (AWS Riyadh, Oracle, STC Cloud) and design consent, audit and breach-notification controls to the PDPL, with SDAIA registration where required.",
      },
      {
        q: "How do you make a BNPL or lending app Sharia-compliant?",
        a: "We avoid interest (riba) by structuring the product around compliant models such as Murabaha or Tawarruq, handle late fees without them becoming interest, and keep the flows ready for your Sharia board's review and certification.",
      },
      {
        q: "Can you build an app like STC Pay or Tamara for the Saudi market?",
        a: "Yes. We can build a wallet like STC Pay or a BNPL product like Tamara/Tabby, with KSA rails (mada, SADAD, sarie), Nafath onboarding, Sharia-compliant structure, and an architecture built to SAMA's rules. We scope and price each build to your feature set rather than a fixed template.",
      },
    ],
    regionalContext: {
      title: "Building fintech in Saudi Arabia: regulation is the hard part",
      paragraphs: [
        "Saudi Arabia's fintech sector has grown rapidly under the National Fintech Strategy within Vision 2030, with the Saudi Central Bank (SAMA) moving BNPL, payments and open banking from its Regulatory Sandbox into formal licensing. For a founder or bank, the hard part is building a product that satisfies SAMA's rules, the PDPL, and Sharia requirements from day one.",
        "An offshore partner who designs the compliance architecture in advance saves rework later. AST (UTC+3) is only 2.5 hours behind our India engineering centre, with near-full-day overlap for the close collaboration a regulated build needs. We engage under a service agreement with full IP assignment, billed in SAR or USD.",
      ],
    },
    deepDive: [
      {
        heading: "The SAMA licensing & sandbox path",
        body: [
          "Which Saudi Central Bank track you need depends on the product. Payment services (wallets, acquiring) and consumer finance / BNPL each have their own SAMA licensing rules, while open-banking providers are licensed under SAMA's Open Banking Framework. Formal licensing began in 2026, with Lean Technologies as the first Major Payment Institution licensee. Many new entrants start in SAMA's Regulatory Sandbox to test a live product under supervision before a full licence.",
          "We build with that path in mind: the product is architected to the relevant rulebook, instrumented for the reporting SAMA expects, and documented so your licensing or sandbox application is straightforward. We are your engineering partner. The authorisation sits with you as the operator.",
        ],
      },
      {
        heading: "PDPL compliance for fintech",
        body: [
          "Saudi Arabia's Personal Data Protection Law, enforced by SDAIA, governs how personal and financial data is collected, stored and transferred. For fintech that means data-residency and localisation decisions, explicit consent, breach-notification processes, controls on cross-border transfer, and SDAIA registration where applicable.",
          "We build these in from the first sprint: data kept in Saudi cloud regions by default, consent and audit trails at the data layer, and documentation you can show to SAMA and SDAIA.",
        ],
      },
      {
        heading: "Integrating Saudi payment rails",
        body: [
          "We handle card and top-up flows through mada, biller onboarding and bill payments through SADAD, and real-time transfers through sarie, including mobile-number-as-IBAN aliasing for wallet experiences. Where you need a gateway or wallet interoperability, we integrate STC Pay, HyperPay, Geidea or Moyasar.",
          "Each rail has its own sandbox access, certification and settlement process, and we plan for them in the delivery timeline.",
        ],
      },
      {
        heading: "Nafath & Yakeen onboarding (eKYC)",
        body: [
          "Saudi fintech onboarding runs on national identity. We integrate Nafath single-sign-on for authentication and Yakeen for identity verification, wiring them into your KYC/AML onboarding so a user can be verified against government records rather than manual document checks. Each verification has a cost, and we help you budget for it.",
        ],
      },
      {
        heading: "Sharia-compliant architecture",
        body: [
          "A compliant Saudi lending or BNPL product cannot charge interest (riba). We structure the financial logic around accepted models, such as Murabaha (cost-plus) or Tawarwuq-style arrangements, and handle late payments through compliant fee structures rather than interest. The product is built so your Sharia board can review the actual flows and certify them. For a KSA fintech this is a core requirement.",
        ],
      },
      {
        heading: "What a Saudi fintech build typically costs",
        body: [
          "Published market guides for KSA fintech builds commonly range from roughly SAR 150,000 for a focused MVP to SAR 500,000+ for an enterprise platform. Those are market-typical figures, not a Konsilience quote, and vendor cost tables are often inconsistent. Cost depends on specifics: the SAMA integration and reporting your licence class requires, PDPL data-residency, the Sharia-compliance layer, the number of payment rails, and Nafath/Yakeen verification volumes.",
          "We scope and price each build to your actual feature set and give you a transparent SAR estimate before work starts, rather than a headline number that changes once compliance is added. Share your product and target licence and we will map it to a realistic cost and timeline.",
        ],
      },
    ],
  },
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh",
    region: "Middle East / GCC",
    serviceType: "healthcare-app",
    serviceSlug: "healthcare-app-development-saudi-arabia",
    h1: "Healthcare & Telemedicine App Development in Saudi Arabia",
    metaTitle: "Healthcare App Development Saudi Arabia | Konsilience",
    metaDescription: "Telemedicine & healthcare app development for Saudi Arabia. Built to MoH, SFDA and PDPL rules, with Nphies, Wasfaty, Sehhaty and Nafath integration.",
    eyebrow: "Saudi Arabia • MoH/SFDA-Aware Health Engineering",
    tagline: "Telemedicine, e-pharmacy and hospital platforms for Saudi Arabia, built to MoH and SFDA requirements, the PDPL, and the national health systems.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Built to", "MoH, SFDA & KSA PDPL"],
      ["Nphies · Wasfaty", "· Sehhaty integration"],
      ["Nafath", "patient onboarding"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "250 - 450 SAR/hr",
      konsilienceRate: "90 - 140 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
      localAgencyCons: [
        "High project minimums plus compliance-integration premiums",
        "MoH/SFDA/Nphies work subcontracted, not in-house",
        "Slow 4-6 month delivery cycles",
      ],
    },
    whyChooseUsTitle: "Why Saudi hospitals, clinics and health startups partner with Konsilience",
    whyChooseUsPoints: [
      {
        title: "We build to MoH & SFDA requirements",
        text: "Telemedicine entities in Saudi Arabia are licensed through the Telehealth Centre under Ministry of Health rules, and diagnostic software can fall under the SFDA's Software-as-a-Medical-Device regime. We design for both from day one.",
      },
      {
        title: "HIPAA and the KSA rules",
        text: "HIPAA is a US law, not the Saudi standard. We apply HIPAA-grade controls where useful, but build to the rules that govern KSA health data: the PDPL, MoH, SFDA and the NCA.",
      },
      {
        title: "Real national-system integration",
        text: "Nphies for eligibility, pre-authorisation and claims; Wasfaty for e-prescription; Sehhaty and Seha Virtual Hospital interoperability. Each one is integrated as a working flow.",
      },
      {
        title: "PDPL-first health data with KSA hosting",
        text: "Health data is sensitive under the PDPL. We default to Saudi cloud regions (AWS Riyadh, Oracle, STC Cloud) with consent, audit, and breach-notification controls, and SDAIA registration where required.",
      },
    ],
    deliverablesTitle: "Saudi healthcare solutions we build",
    deliverables: [
      { title: "Telemedicine / doctor-on-demand", desc: "Video consults, virtual waiting rooms and triage, built to the Telehealth Centre's licensing requirements.", icon: "video" },
      { title: "E-Pharmacy & E-Prescription", desc: "Prescription fulfilment integrated with Wasfaty and pharmacy workflows.", icon: "layers" },
      { title: "Hospital & clinic management (HMS)", desc: "Scheduling, EMR/EHR, billing and insurance claims via Nphies.", icon: "database" },
      { title: "Remote patient monitoring & IoT", desc: "Wearable and device data pipelines for chronic-care and post-discharge monitoring.", icon: "eye" },
      { title: "AI symptom checkers & clinical tools", desc: "AI features designed with SFDA Software-as-a-Medical-Device classification in mind where they influence diagnosis.", icon: "spark" },
    ],
    complianceBadge: "Built to MoH, SFDA & KSA PDPL",
    complianceList: [
      { title: "MoH telehealth licensing", desc: "Telemedicine built to the Ministry of Health's rules and the Telehealth Centre's licensing path for non-facility providers." },
      { title: "SFDA software-as-a-medical-device", desc: "Diagnostic and AI features assessed against SFDA MDS-G027 classification, with the licensing path factored into timeline and cost." },
      { title: "KSA Personal Data Protection Law (PDPL)", desc: "Sensitive-health-data handling, consent, residency, breach notification and SDAIA registration designed in." },
      { title: "NCA Essential Cybersecurity Controls (ECC)", desc: "Security architecture aligned to the National Cybersecurity Authority's controls." },
    ],
    localIntegrations: [
      { title: "Nphies", text: "National platform for insurance eligibility, pre-authorisation and claims exchange." },
      { title: "Wasfaty", text: "National e-prescription programme for prescription fulfilment." },
      { title: "Sehhaty & Seha Virtual Hospital", text: "Interoperability and positioning with the national patient apps and virtual-hospital services." },
      { title: "Nafath & Absher", text: "National-identity SSO and verification for patient onboarding." },
    ],
    techStack: ["React Native", "Flutter", "Node.js", "NestJS", "Python", "PostgreSQL", "FHIR", "Kubernetes", "AWS (Riyadh)", "Terraform"],
    caseStudies: [],
    faqs: [
      {
        q: "Is HIPAA required for a healthcare app in Saudi Arabia?",
        a: "No. HIPAA is a United States law. In Saudi Arabia health data is governed by the Personal Data Protection Law (enforced by SDAIA) together with Ministry of Health, SFDA and NCA requirements. We can apply HIPAA-grade controls where they help, but we engineer to the KSA framework that applies.",
      },
      {
        q: "Do I need SFDA approval for my health app?",
        a: "It depends on what the app does. Software that performs a medical function such as diagnosis can fall under the SFDA's Software-as-a-Medical-Device rules (MDS-G027). We assess your features early, tell you honestly whether SFDA classification applies, and factor the path into timeline and cost.",
      },
      {
        q: "How does Nphies integration work?",
        a: "Nphies is Saudi Arabia's national platform for health-insurance exchange: eligibility checks, pre-authorisation and claims. We integrate your platform with it so eligibility and claims flow digitally, which any app handling insured care needs.",
      },
      {
        q: "Can you build an app like Sehhaty for the Saudi market?",
        a: "Yes. We can build a patient-facing telehealth or health-services app in the spirit of Sehhaty, with Nafath onboarding, Nphies/Wasfaty integration, Arabic-first UX, and an architecture built to MoH, SFDA and PDPL requirements. We scope and price each build to your feature set.",
      },
    ],
    regionalContext: {
      title: "Building healthcare apps in Saudi Arabia: compliance comes first",
      paragraphs: [
        "Saudi Arabia's Vision 2030 Health Sector Transformation has made digital health a national priority, from the Seha Virtual Hospital, one of the world's largest, to the Sehhaty patient app and the Wasfaty e-prescription programme. For a hospital, clinic or health startup, the hard part is building something that satisfies the Ministry of Health's telehealth rules, the SFDA's medical-device regime, and the PDPL for sensitive health data, and that connects to national systems like Nphies.",
        "A partner who designs the compliance and integration architecture up front saves rework later. AST (UTC+3) is only 2.5 hours behind our India engineering centre, with near-full-day overlap for the close clinical and regulatory collaboration these builds need. We engage under a service agreement with full IP assignment, billed in SAR or USD.",
      ],
    },
    deepDive: [
      {
        heading: "The KSA digital-health regulatory map",
        body: [
          "Several bodies regulate a Saudi health app. The Ministry of Health (MoH) governs telehealth and health-facility licensing, and a telemedicine provider that is not already a licensed health facility must be licensed through the Telehealth Centre. The SFDA regulates medical devices, including software that acts as one. SDAIA enforces the PDPL over patient data. The NCA sets cybersecurity controls. We map your specific app type to the approvals it needs.",
        ],
      },
      {
        heading: "SFDA & software as a medical device",
        body: [
          "The moment a feature influences diagnosis or treatment, as an AI symptom checker, image analysis or a clinical decision tool does, it can become a regulated Software-as-a-Medical-Device under the SFDA's guidance (MDS-G027), which may place it in categories similar to in-vitro diagnostic software. That changes the compliance path, documentation and timeline. We assess SaMD exposure at design time and tell you whether it applies, so a diagnostic feature does not fail a later review.",
        ],
      },
      {
        heading: "PDPL for health data",
        body: [
          "Health data is among the most sensitive categories under Saudi Arabia's Personal Data Protection Law. That means explicit consent, data-residency and localisation decisions, breach-notification processes, strict access controls, and SDAIA registration where applicable. We build these in from the first sprint, defaulting to Saudi cloud regions and designing consent and audit at the data layer, with documentation you can show to a regulator.",
        ],
      },
      {
        heading: "Integrating the national health systems",
        body: [
          "A Saudi health app has to connect to the national systems. We integrate Nphies for insurance eligibility, pre-authorisation and claims; Wasfaty for e-prescription fulfilment; and design for interoperability with Sehhaty and the Seha Virtual Hospital where relevant. We build these as working clinical and claims flows, using standards like FHIR where appropriate.",
        ],
      },
      {
        heading: "Patient onboarding & Arabic-first UX",
        body: [
          "Patients onboard with national identity: we integrate Nafath single-sign-on and Absher-linked verification so a patient is identified against government records. The app also has to fit Saudi users: right-to-left Arabic UX, the Hijri calendar, gender-preference options in doctor matching, and scheduling that is aware of prayer times and Ramadan. We handle this as product design, before any translation.",
        ],
      },
      {
        heading: "What a Saudi healthcare app typically costs",
        body: [
          "Published market guides for KSA healthcare builds commonly range from roughly SAR 100,000 for a focused telemedicine MVP to SAR 300,000+ for an enterprise hospital or e-pharmacy platform. Those are market-typical figures, not a Konsilience quote, and vendor cost tables are often inconsistent even within a single page. Real cost depends on specifics: whether SFDA SaMD classification applies, the depth of Nphies and Wasfaty integration, PDPL data-residency, and the clinical scope.",
          "We scope and price each build to your actual feature set and give you a transparent SAR estimate before work starts. Tell us what the app does clinically and we will map it to a realistic cost, timeline and regulatory path.",
        ],
      },
    ],
  },
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh",
    region: "Middle East / GCC",
    serviceType: "voice-ai",
    serviceSlug: "voice-ai-agent-development-saudi-arabia",
    h1: "AI Voice Agent Development in Saudi Arabia",
    metaTitle: "AI Voice Agent Development Saudi Arabia | Konsilience",
    metaDescription: "Custom Arabic AI voice agent development for Saudi Arabia. Gulf/Khaleeji dialect tuning, PDPL-aligned KSA data residency and human handoff.",
    eyebrow: "Saudi Arabia • Arabic Voice-AI Engineering",
    tagline: "Custom Arabic AI voice agents for Saudi Arabia, tuned for Gulf/Khaleeji dialect and code-switching, integrated with your telephony and CRM, PDPL-aligned with KSA data residency and human handoff. Backed by our own production voice platform, AIVA.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Tuned for", "Gulf / Khaleeji Arabic"],
      ["Phone · IVR · WhatsApp", "voice channels"],
      ["PDPL-aligned", "KSA data residency"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "250 - 450 SAR/hr",
      konsilienceRate: "90 - 140 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
      localAgencyCons: [
        "High project minimums plus per-minute platform lock-in",
        "Dialect tuning and speech-model work subcontracted, not in-house",
        "Slow 4-6 month delivery cycles",
      ],
    },
    whyChooseUsTitle: "Why Saudi businesses partner with Konsilience for voice AI",
    whyChooseUsPoints: [
      {
        title: "Backed by our own production voice platform, AIVA",
        text: "We run [AIVA](/aiva) (aiva.konsilience.tech), our own AI voice agent that answers calls in under a second, books appointments, takes orders, answers from a business knowledge base without inventing prices, hands off to staff, and produces post-call summaries, sentiment and analytics. Your KSA build comes from the team that operates a live voice product.",
      },
      {
        title: "We tune for Gulf / Khaleeji Arabic & code-switching",
        text: "Spoken Arabic is not one language. Gulf, Egyptian and Levantine differ in vocabulary, phonology and rhythm, and Saudi callers routinely mix Arabic and English mid-sentence. We integrate and tune the best available regional Arabic speech models for your dialect and domain, because generic Modern Standard Arabic models mishear callers.",
      },
      {
        title: "Custom build and integration that you own",
        text: "We build an end-to-end agent (speech recognition, language model and text-to-speech) and wire it into your telephony/CCaaS, CRM and helpdesk, so you own the source code and are not trapped in a per-minute SaaS you cannot extend.",
      },
      {
        title: "PDPL-first with KSA data residency & human handoff",
        text: "Voice recordings are personal data under Saudi Arabia's PDPL. We default to Saudi cloud regions, design consent, retention and audit into the pipeline, align to NCA controls and SDAIA registration where required, and always build a clean escalation path to a human agent.",
      },
    ],
    deliverablesTitle: "Saudi voice-AI solutions we build",
    deliverables: [
      { title: "Inbound call-centre agent", desc: "An Arabic-speaking agent that answers 24/7, triages intent, resolves routine queries and routes the rest. Built to your telephony and knowledge base.", icon: "phone" },
      { title: "Outbound calls & reminders", desc: "Automated appointment reminders, confirmations, collections and follow-up campaigns with compliant opt-out handling.", icon: "bolt" },
      { title: "Conversational IVR automation", desc: "Replacing press-1 menus with natural Gulf-Arabic speech that understands what the caller wants and acts on it.", icon: "agent" },
      { title: "WhatsApp & voice bots", desc: "Voice and messaging agents for WhatsApp Business and voice channels, so customers reach you where they already are.", icon: "chat" },
      { title: "Customer-support & booking bots", desc: "Support, booking and order-taking agents that check live availability, confirm details and send SMS confirmations.", icon: "calendar" },
    ],
    complianceBadge: "Built to KSA PDPL, NCA & SDAIA",
    complianceList: [
      { title: "KSA Personal Data Protection Law (PDPL)", desc: "Voice recordings and transcripts treated as personal data, with consent, retention, residency and breach-notification controls designed in." },
      { title: "KSA data residency", desc: "Speech, model and recording data defaulted to Saudi cloud regions (AWS Riyadh, Oracle, STC Cloud), with in-Kingdom or on-prem options where residency is mandatory." },
      { title: "NCA Essential Cybersecurity Controls (ECC)", desc: "Security architecture aligned to the National Cybersecurity Authority's controls for voice data and integrations." },
      { title: "SDAIA registration & governance", desc: "SDAIA registration where applicable and alignment with national AI governance expectations for automated interactions." },
    ],
    localIntegrations: [
      { title: "Telephony & CCaaS", text: "SIP trunks and cloud telephony/CCaaS (e.g. Twilio, Genesys, Avaya) connected so the agent answers and places real calls." },
      { title: "CRM & helpdesk", text: "Salesforce, HubSpot, Zendesk, Freshdesk and custom CRMs wired in so the agent reads and writes real customer context." },
      { title: "Arabic ASR & TTS models", text: "We integrate and tune leading Arabic speech-to-text and text-to-speech models for Gulf dialect and natural KSA voices. These are models we integrate. We do not own them." },
      { title: "Human-agent handoff", text: "Warm transfer to live staff with full call context, plus callback logging when a person is needed." },
    ],
    techStack: ["Python", "Node.js", "NestJS", "WebRTC", "SIP / Twilio", "LiveKit", "FastAPI", "PostgreSQL", "Redis", "Kubernetes", "AWS (Riyadh)", "Terraform"],
    caseStudies: [],
    faqs: [
      {
        q: "Can it handle Gulf / Khaleeji dialect and Arabic-English code-switching?",
        a: "That is the core of the work. Spoken Arabic varies widely by region, and Saudi callers mix Arabic and English mid-sentence, which generic Modern Standard Arabic models mishear. We integrate and tune the best available regional Arabic speech models for your dialect and domain vocabulary, and test against real call recordings before go-live.",
      },
      {
        q: "Where is the data hosted, and is it built to PDPL?",
        a: "Voice recordings and transcripts are personal data under Saudi Arabia's PDPL, which SDAIA enforces. We default to Saudi cloud regions, with in-Kingdom or on-prem deployment where residency is mandatory, and design consent, retention, access controls and breach notification into the pipeline, plus SDAIA registration where required.",
      },
      {
        q: "Is this a platform I rent, or a custom build I own?",
        a: "A custom build you own. Unlike the Arabic voice SaaS products on the market, we build the agent end-to-end and integrate it with your own telephony, CRM and systems, and you keep the source code and IP. We do operate our own voice product, AIVA, but your KSA deployment belongs to you and is not locked to a per-minute platform.",
      },
      {
        q: "Can the agent hand off to a human?",
        a: "Yes. A clean escalation path is part of every build: the agent recognises when a query needs a person and performs a warm transfer with full call context to your live staff, or logs a callback request when no one is available. The AI handles volume; your team handles the cases that need judgement.",
      },
    ],
    regionalContext: {
      title: "Building voice AI in Saudi Arabia: dialect is the hard part",
      paragraphs: [
        "Saudi Arabia's Vision 2030 and the push toward AI (SDAIA, the National Strategy for Data & AI) have made Arabic voice automation a fast-growing market, with homegrown products like Lucidya, Maqsam, Ziwo, Wittify and the Hamsa/OmniOps stack all competing on Arabic dialect coverage and in-Kingdom hosting. For a contact centre, clinic, bank or retailer, the hard part is an agent that understands Gulf/Khaleeji speech and code-switching, keeps voice data inside PDPL boundaries, and hands over to a human when it should.",
        "A partner who builds and integrates the full stack saves rework later. We build on our own production voice platform, AIVA, so you work with a team that already operates a live voice agent. AST (UTC+3) is only 2.5 hours behind our India engineering centre, with near-full-day overlap for the close iteration dialect tuning needs. We engage under a service agreement with full IP assignment, billed in SAR or USD.",
      ],
    },
    deepDive: [
      {
        heading: "Why Gulf and Khaleeji dialect needs its own tuning",
        body: [
          "Arabic is not one spoken language. Gulf, Egyptian, Levantine and Maghrebi varieties differ in vocabulary, phonology and rhythm, a gap often compared to Portuguese versus Spanish. On top of that sits diglossia: most training data is formal Modern Standard Arabic, which almost no one speaks in a real phone call, so a model trained on broadcast MSA starts dropping words and particles the moment a conversation turns colloquial. Saudi callers also code-switch, naming a product, drug or term in English and finishing the sentence in Arabic.",
          "This is why generic voice bots struggle in the Kingdom and why vendors compete on dialect coverage. We start with dialect. We integrate and tune regional Arabic speech models for your specific dialect and domain vocabulary, and validate against your real call recordings. We tune and integrate these models. We have not trained a proprietary Arabic speech model of our own.",
        ],
      },
      {
        heading: "How we build a voice agent: the ASR → LLM → TTS pipeline",
        body: [
          "A voice agent is a real-time loop: speech-to-text (ASR) transcribes the caller, a language model decides what to say and which action to take, and text-to-speech (TTS) speaks the reply, all fast enough to feel like a conversation. The engineering difficulty is latency and turn-taking. Every hop adds delay, and a human notices a gap of even a second. We optimise streaming recognition, model response time and barge-in (letting the caller interrupt) to keep it natural.",
          "We connect that loop to real telephony, over SIP trunks or a CCaaS such as Twilio, so the agent answers and places calls, and we ground it in your knowledge base so it answers from your real services and prices rather than inventing them. Our own product, AIVA, answers in under a second with no hold music; we bring that same real-time engineering to your KSA build.",
        ],
      },
      {
        heading: "PDPL & KSA data residency for voice",
        body: [
          "A voice recording is personal data, and often sensitive, for example a patient describing symptoms or a customer reading a card number. Saudi Arabia's Personal Data Protection Law, enforced by SDAIA, governs how that data is captured, stored, retained and transferred, and cross-border processing triggers extra obligations. Those constraints push serious deployments toward in-Kingdom or on-prem processing.",
          "To meet those rules, speech, recordings and model data default to Saudi cloud regions, with on-prem or in-Kingdom options where residency is mandatory; consent and retention are handled at capture; and access, audit and breach-notification controls align to the PDPL and NCA, with SDAIA registration where it applies.",
        ],
      },
      {
        heading: "Human-in-the-loop & escalation",
        body: [
          "We build every agent with an escalation path: it detects low confidence, sensitive intents or an explicit request for a person, and performs a warm transfer with the full call context to your live staff, or logs a structured callback request when no one is available. Callbacks and follow-ups become a task queue your team can work, and each call produces a summary, caller sentiment and action items, so supervisors see what the AI handled and what needs a human. The agent takes routine volume, and your staff take the rest.",
        ],
      },
      {
        heading: "What voice agents we build",
        body: [
          "We build inbound call-centre agents that answer 24/7, triage intent and resolve routine queries; outbound agents for reminders, confirmations, collections and follow-up; conversational IVR that replaces press-1 menus with natural Gulf-Arabic speech; WhatsApp and voice bots that meet customers on the channels they use; and customer-support, booking and order-taking agents that check live availability and send confirmations. Common verticals are contact centres, clinics and hospitals, restaurants and hospitality, retail and banking support. Each is scoped to your call volume, systems and dialect rather than a fixed template.",
        ],
      },
      {
        heading: "Cost drivers for a Saudi voice agent",
        body: [
          "Market-typical budgets for a production Arabic voice agent commonly run from roughly SAR 90,000 for a focused single-use-case pilot to SAR 400,000+ for a multi-channel, multi-integration deployment. Those are market-typical ranges, not a Konsilience quote, and vendor figures vary widely. Real cost depends on specifics: the depth of dialect and domain tuning, call volume and concurrency, how many telephony/CRM systems we integrate, whether PDPL residency forces in-Kingdom or on-prem hosting, and ongoing per-minute speech-model and telephony usage, which is a running cost separate from the build.",
          "We scope and price each build to your actual use case and give you a transparent SAR estimate, separating one-time engineering from ongoing usage, before work starts. Tell us the use case, call volume and dialect and we will map it to a realistic cost, timeline and residency plan.",
        ],
      },
    ],
  },
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh",
    region: "Middle East / GCC",
    serviceType: "delivery-app",
    serviceSlug: "delivery-app-development-saudi-arabia",
    h1: "Delivery App Development Company in Saudi Arabia",
    metaTitle: "Delivery App Development Saudi Arabia | Konsilience",
    metaDescription: "Delivery and q-commerce apps for Saudi Arabia: multi-vendor marketplaces and last-mile dispatch, built to the PDPL with mada and National Address integration.",
    eyebrow: "Saudi Arabia • Courier, Q-Commerce & Multi-Vendor Delivery",
    tagline: "Multi-vendor marketplaces, dark-store q-commerce and last-mile courier platforms for Saudi Arabia, with mada/STC Pay rails, National Address geocoding, live driver dispatch, and PDPL-first data handling.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Built to", "KSA PDPL & logistics rules"],
      ["mada · STC Pay · Urpay", "· BNPL integration"],
      ["Live dispatch", "routing & tracking"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "250 - 450 SAR/hr",
      konsilienceRate: "90 - 140 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
      localAgencyCons: [
        "High project minimums plus logistics-integration premiums",
        "Payment, maps and dispatch work subcontracted, not in-house",
        "Slow 4-6 month delivery cycles",
      ],
    },
    whyChooseUsTitle: "Why Saudi retailers, marketplaces and logistics startups partner with Konsilience",
    whyChooseUsPoints: [
      {
        title: "Dispatch and last-mile delivery, plus the menu",
        text: "We build the logistics core: automated driver allocation, zone and geofence logic, live tracking, route optimization and settlement.",
      },
      {
        title: "Courier and q-commerce, as well as food",
        text: "The food-delivery clone market is crowded with Jahez and HungerStation incumbents. We help you build where there is still room: multi-vendor marketplaces, dark-store quick-commerce, grocery and pharmacy, and peer-to-peer courier. We also build food delivery when that is your market.",
      },
      {
        title: "Real KSA payment-rail & identity integration",
        text: "mada and Mada Pay, STC Pay, Urpay, Apple Pay and SAMA-regulated gateways, plus Tabby/Tamara BNPL and cash-on-delivery. Nafath SSO and Iqama/Absher-based driver verification are wired into onboarding.",
      },
      {
        title: "PDPL-first data engineering with KSA hosting",
        text: "Customer, location and payment data designed for data residency in Saudi cloud regions (AWS Riyadh, Oracle, STC Cloud), with consent, audit and breach-notification controls aligned to the PDPL and NCA ECC.",
      },
    ],
    deliverablesTitle: "Saudi delivery solutions we build",
    deliverables: [
      { title: "Food & restaurant delivery", desc: "Menu, basket and ordering with VAT-correct invoicing, restaurant onboarding and courier hand-off.", icon: "food" },
      { title: "Grocery & Q-commerce (dark store)", desc: "Dark-store inventory, batch picking, slot/instant delivery and fast fulfilment logic.", icon: "cart" },
      { title: "Courier & last-mile delivery", desc: "Peer-to-peer parcels, concierge and personal-shopping flows with proof-of-delivery.", icon: "truck" },
      { title: "Multi-vendor delivery marketplace", desc: "Many stores sharing one courier fleet, with vendor dashboards, commissions, payouts and catalog management.", icon: "cloud" },
      { title: "Driver app + dispatch & live tracking", desc: "Automated driver allocation, turn-by-turn navigation, geofenced zones, surge pricing and real-time map tracking.", icon: "pin" },
    ],
    complianceBadge: "Built to KSA PDPL & NCA ECC",
    complianceList: [
      { title: "KSA Personal Data Protection Law (PDPL)", desc: "Customer, location and payment data with residency, consent, breach-notification and SDAIA registration controls designed in." },
      { title: "SAMA-regulated payments & PCI-DSS", desc: "Payment handled through SAMA-regulated gateways with card tokenization and PCI-DSS-aligned architecture." },
      { title: "Saudi National Address formatting", desc: "Deliveries built around the Saudi national addressing format and accurate geocoding." },
      { title: "NCA Essential Cybersecurity Controls (ECC)", desc: "Security architecture aligned to the National Cybersecurity Authority's controls." },
    ],
    localIntegrations: [
      { title: "mada, STC Pay & BNPL", text: "mada/Mada Pay cards, STC Pay and Urpay wallets, Apple Pay, SAMA-regulated gateways, plus Tabby/Tamara BNPL and cash-on-delivery." },
      { title: "Maps, geocoding & National Address", text: "Google Maps or Mapbox routing and geofencing, aligned to the Saudi National Address format for reliable last-mile delivery." },
      { title: "SMS & WhatsApp notifications", text: "Order, dispatch and ETA updates over SMS and WhatsApp Business, with Arabic-first message templates." },
      { title: "Driver app & dispatch engine", text: "Automated allocation, route optimization, live location and status milestones, with Iqama/Absher-based driver verification." },
    ],
    techStack: ["React Native", "Flutter", "Node.js", "NestJS", "Go", "PostgreSQL", "PostGIS", "Redis", "Kafka", "Kubernetes", "AWS (Riyadh)", "Terraform"],
    caseStudies: [],
    faqs: [
      {
        q: "How much does it cost to build a delivery app in Saudi Arabia?",
        a: "Published market guides for KSA delivery builds commonly run from roughly SAR 75,000 for a focused MVP to SAR 400,000+ for an enterprise multi-vendor or q-commerce platform with live dispatch. Those are market-typical figures, not a Konsilience quote, and vendor cost tables vary widely. Real cost depends on scope: number of apps, logistics complexity, payment rails and real-time tracking. We scope and price each build to your feature set and give you a transparent SAR estimate before work starts.",
      },
      {
        q: "Do you build the driver, customer, admin and dispatch apps together?",
        a: "Yes. A delivery business is usually four parts: a customer app, a driver/courier app, an admin and vendor dashboard, and a dispatch engine that matches orders to nearby drivers in real time. We build them as one connected system and put the most work into dispatch, routing and live tracking.",
      },
      {
        q: "Can the app work offline or on a poor signal?",
        a: "Driver apps have to survive patchy coverage. We design the courier app to queue status updates and GPS pings locally and sync when the connection returns, so a dropped signal does not lose an order or a proof-of-delivery.",
      },
      {
        q: "Which payment rails and methods do you integrate?",
        a: "The methods Saudi customers use: mada and Mada Pay, STC Pay and Urpay wallets, Apple Pay, SAMA-regulated gateways, BNPL via Tabby and Tamara, and cash-on-delivery where your segment still needs it. All of it runs with card tokenization and a PCI-DSS-aligned architecture.",
      },
    ],
    regionalContext: {
      title: "Building a delivery app in Saudi Arabia: logistics first",
      paragraphs: [
        "Saudi Arabia has one of the world's most active on-demand delivery markets, with Jahez, HungerStation, Mrsool, Talabat, ToYou and newer entrants competing hard on speed and fees. For a new entrant, the hard part is the logistics: dispatch, last-mile routing, dark-store q-commerce and multi-vendor operations. Saudi payments, addressing and driver onboarding also have to work from launch.",
        "An offshore partner who designs the dispatch and integration architecture up front saves rework later. AST (UTC+3) is only 2.5 hours behind our India engineering centre, with near-full-day overlap for the close collaboration a real-time logistics build needs. We engage under a service agreement with full IP assignment, billed in SAR or USD.",
      ],
    },
    deepDive: [
      {
        heading: "The KSA delivery market & where the opportunity is",
        body: [
          "Food delivery in Saudi Arabia is saturated. Jahez, HungerStation, Talabat, Mrsool and ToYou compete on thin margins, and a plain 'food app like Jahez' competes with all of them from day one. The room to build is adjacent: quick-commerce from dark stores, multi-vendor marketplaces that let many stores share one courier fleet, and peer-to-peer courier in the Mrsool mould are all less crowded and lean on logistics strength rather than brand spend.",
          "We help you pick the angle and build the operations core behind it. We also build food delivery if that is your market.",
        ],
      },
      {
        heading: "Multi-vendor & Q-commerce vs plain food delivery",
        body: [
          "A single-restaurant food app and a multi-vendor q-commerce platform are different engineering problems. Multi-vendor means vendor onboarding, per-store catalogs and pricing, commission and payout logic, and splitting a basket across stores. Q-commerce adds dark-store inventory, batch picking, slot and instant-delivery windows, and fast fulfilment SLAs that your dispatch system has to meet. We build these features for the platform from the start.",
        ],
      },
      {
        heading: "Payments & Saudi addressing integration",
        body: [
          "Naming mada is easy; wiring the real Saudi payment mix is the work. We integrate mada and Mada Pay, STC Pay and Urpay wallets, Apple Pay, BNPL via Tabby and Tamara, and cash-on-delivery, through SAMA-regulated gateways with card tokenization and a PCI-DSS-aligned flow.",
          "Last-mile reliability depends on addressing, and a map pin is not an address in Saudi Arabia. We build around the Saudi national addressing format and accurate geocoding so couriers reach the right door, paired with geofenced delivery zones and surge rules.",
        ],
      },
      {
        heading: "Driver/dispatch, routing & live tracking",
        body: [
          "The dispatch engine is the heart of a delivery platform. We build automated driver allocation that matches a confirmed order to the nearest available courier, geofenced zones with surge pricing, route optimization and ETA prediction, and a live map that follows an order from vendor to customer with turn-by-turn navigation.",
          "The driver app is built for use on the road: document-based onboarding, glanceable high-contrast screens, and offline-tolerant status and GPS syncing so a dropped signal never loses an order or a proof-of-delivery.",
        ],
      },
      {
        heading: "What we build",
        body: [
          "A complete delivery platform is four connected parts, and we build all of them: a customer app, a driver/courier app, an admin and vendor dashboard, and the real-time dispatch engine that ties them together. On top of that we add what Saudi users need: right-to-left Arabic UX, local payment rails, national addressing, Nafath and Iqama/Absher verification, and data handling built to PDPL in Saudi cloud regions. Where logistics licensing applies, you hold it as the operator, and we build the platform to fit it.",
        ],
      },
      {
        heading: "Cost drivers (market-typical figures)",
        body: [
          "Published KSA delivery-app guides commonly range from roughly SAR 75,000 for a focused MVP to SAR 400,000+ for an enterprise multi-vendor or q-commerce platform. Those are market-typical figures, not a Konsilience quote, and vendor cost tables are often inconsistent even within a single page.",
          "Cost depends on how many apps you need, the depth of your dispatch and routing logic, real-time tracking, the number of payment rails and BNPL providers, multi-vendor or dark-store inventory complexity, and Arabic/RTL localization. We scope and price each build to your actual feature set and give you a transparent SAR estimate before work starts.",
        ],
      },
    ],
  },
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh",
    region: "Middle East / GCC",
    serviceType: "ai",
    serviceSlug: "ai-development-company-saudi-arabia",
    h1: "AI Development Company in Saudi Arabia",
    metaTitle: "AI Development Company Saudi Arabia | Konsilience",
    metaDescription: "AI development company for Saudi enterprises. We build agentic AI, generative AI/RAG, computer vision & Arabic conversational AI aligned to SDAIA and PDPL.",
    eyebrow: "Saudi Arabia • Vision 2030 Applied AI",
    tagline: "Custom agentic and generative AI systems for Saudi enterprises. Arabic-fluent, data-resident, and aligned to SDAIA's national AI agenda under Vision 2030.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Arabic-first", "MSA & Gulf dialect models"],
      ["Built to", "PDPL (SDAIA) & NCA controls"],
      ["Data resident", "Local KSA cloud regions"],
      ["Yours", "Models, weights & IP"],
    ],
    rateComparison: {
      localAgencyRate: "220 - 380 SAR/hr",
      konsilienceRate: "90 - 130 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "PoC in 2-3 Weeks",
    },
    whyChooseUsTitle: "Why Saudi enterprises partner with Konsilience for AI development",
    whyChooseUsPoints: [
      { title: "Aligned to SDAIA & Vision 2030 AI priorities", text: "We build applied AI for Saudi organisations working toward the Kingdom's national AI agenda: document intelligence, automation, and Arabic language systems that fit Vision 2030 digital-transformation mandates." },
      { title: "Arabic language AI done properly", text: "We build on Arabic-capable foundation models with specialised tokenisation for Modern Standard Arabic and Gulf dialect, so chatbots and copilots read naturally to Saudi users." },
      { title: "Data residency & private deployment", text: "Your corporate data never trains public models. We deploy inside your private VPC in local Saudi cloud regions, or via zero-retention enterprise endpoints, aligned to the PDPL and NCA cybersecurity controls." },
      { title: "Agentic systems and chatbots", text: "We build autonomous agents that act on your systems. They query ERPs, parse documents, and trigger downstream workflows." },
    ],
    deliverablesTitle: "Saudi enterprise AI capabilities",
    deliverables: [
      { title: "Agentic AI workflows", desc: "Multi-step autonomous agents that plan, execute, and verify enterprise tasks across your systems.", icon: "bolt" },
      { title: "Generative AI & enterprise RAG", desc: "Retrieval-augmented generation over corporate documents, policies, and contracts using hybrid vector-keyword search.", icon: "spark" },
      { title: "Arabic conversational AI", desc: "Customer-facing and internal copilots fluent in Modern Standard Arabic and Gulf dialect, for text and voice channels.", icon: "chat" },
      { title: "Computer vision & document OCR", desc: "Automated extraction and classification of national IDs, commercial registrations, invoices, and contracts in Arabic and English.", icon: "eye" },
      { title: "Custom machine learning models", desc: "Forecasting, classification, and recommendation models trained on your operational data and deployed to your cloud.", icon: "chart" },
    ],
    complianceBadge: "Built to KSA PDPL (SDAIA) & NCA Controls",
    complianceList: [
      { title: "KSA Personal Data Protection Law (PDPL)", desc: "Data handling aligned to the PDPL enforced by SDAIA, with local tokenisation and zero-retention model endpoints." },
      { title: "NCA Essential Cybersecurity Controls", desc: "Cybersecurity baseline controls embedded across model-serving, data pipelines, and deployment." },
      { title: "Data residency in KSA", desc: "Models and sensitive data kept in local Saudi cloud regions where residency is required." },
    ],
    localIntegrations: [
      { title: "Arabic foundation models", text: "Work with Arabic-optimised open-weight and commercial foundation models for Modern Standard Arabic and Gulf dialect." },
      { title: "Saudi cloud regions", text: "Deployment to AWS and Microsoft Azure Saudi Arabia regions for national data residency." },
    ],
    techStack: ["Python", "LangChain", "LangGraph", "Llama 3", "Anthropic", "OpenAI", "Qdrant", "PostgreSQL pgvector", "FastAPI", "Docker"],
    caseStudies: [],
    faqs: [
      { q: "Will our data be used to train public AI models?", a: "Never. We deploy models inside your private VPC in Saudi cloud regions, or via zero-data-retention enterprise endpoints with end-to-end encryption, so corporate data stays under your control." },
      { q: "How well do your AI systems handle Arabic?", a: "We build on Arabic-capable foundation models and apply specialised tokenisation to handle both Modern Standard Arabic and Gulf dialect accurately." },
      { q: "Can you keep AI systems compliant with Saudi data regulations?", a: "Yes. We align data handling to the PDPL enforced by SDAIA and to NCA Essential Cybersecurity Controls, and keep sensitive data in local Saudi cloud regions where residency is required." },
      { q: "Do you build agentic AI or only chatbots?", a: "Both. Besides conversational copilots, we build autonomous agents that query ERP databases, extract data from documents, and trigger downstream business workflows." },
    ],
    regionalContext: {
      title: "Building applied AI for Saudi Arabia's Vision 2030",
      paragraphs: [
        "Saudi Arabia has made AI a national priority through SDAIA, the Saudi Data and AI Authority, which both regulates data under the PDPL and has driven Arabic model development. For Saudi enterprises this means two practical requirements on every AI project: Arabic language quality, in both Modern Standard Arabic and Gulf dialect, and data handling that satisfies PDPL and NCA cybersecurity expectations.",
        "Konsilience delivers full custom AI systems against those requirements: agentic and generative AI, enterprise RAG, computer vision, and Arabic conversational AI built on Arabic-capable foundation models. Deployments run in local Saudi cloud regions or your own private VPC where data residency applies, with zero-retention endpoints so corporate data is never used to train public models. On timezone, AST (UTC+3) is only 2.5 hours behind India, with near end-to-end working-day overlap.",
      ],
    },
  },
  {
    countryCode: "sa",
    countryName: "Saudi Arabia",
    cityName: "Riyadh",
    region: "Middle East / GCC",
    serviceType: "seo",
    serviceSlug: "seo-company-saudi-arabia",
    h1: "SEO Company in Saudi Arabia",
    metaTitle: "SEO Company Saudi Arabia | Konsilience KSA",
    metaDescription: "SEO company for Saudi Arabia. Rank on Google.com.sa with native Arabic keyword research, technical SEO, local SEO in Riyadh & Jeddah, and AI-search (GEO).",
    eyebrow: "Saudi Arabia • Arabic & English Organic Search",
    tagline: "First-page organic rankings and AI-search visibility for Saudi brands, built on native Arabic keyword research, technical SEO, and local search across Riyadh and Jeddah.",
    currency: "SAR",
    currencySymbol: "SAR ",
    heroStats: [
      ["Arabic & EN", "Dual-language search authority"],
      ["Riyadh & Jeddah", "Local map-pack focus"],
      ["Technical-first", "Core Web Vitals & crawl health"],
      ["GEO ready", "AI Overviews, ChatGPT & Perplexity"],
    ],
    rateComparison: {
      localAgencyRate: "180 - 320 SAR/hr",
      konsilienceRate: "75 - 120 SAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Monthly Milestone Deliverables",
    },
    whyChooseUsTitle: "Why Saudi brands trust Konsilience for SEO",
    whyChooseUsPoints: [
      { title: "Native Arabic SEO", text: "Arabic search depends on dialect, transliteration, and local intent. We research how Saudi users search in Arabic and build dual-language URL and content architecture around it." },
      { title: "Technical SEO that survives core updates", text: "We fix crawl bloat, indexability, JavaScript rendering, and Core Web Vitals so your rankings rest on a healthy site." },
      { title: "Local SEO for Riyadh, Jeddah & beyond", text: "Google Business Profile optimisation, local citations, and city-level landing pages to compete in the Saudi map pack across major cities." },
      { title: "Generative engine optimisation (GEO)", text: "We structure entities and schema so AI search tools such as Google AI Overviews, ChatGPT, and Perplexity cite your brand as an authority, in both Arabic and English." },
    ],
    deliverablesTitle: "SEO deliverables for Saudi brands",
    deliverables: [
      { title: "Arabic & English keyword mapping", desc: "Native Arabic keyword and content research clustered by intent, with dual-language targeting for Google.com.sa.", icon: "search" },
      { title: "Technical SEO & Core Web Vitals", desc: "Crawlability, indexation, rendering, and page-speed fixes that build lasting algorithmic trust.", icon: "code" },
      { title: "Local SEO & Google Business Profile", desc: "Map-pack optimisation, citations, and city pages for Riyadh, Jeddah, and other Saudi markets.", icon: "pin" },
      { title: "Arabic content & on-page SEO", desc: "RTL-correct Arabic content and metadata written to rank and convert.", icon: "doc" },
      { title: "High-authority link building", desc: "White-hat editorial placements and regional digital PR across reputable Gulf and global publications.", icon: "award" },
      { title: "AI-search optimisation (GEO)", desc: "Structured schema and entity signals for visibility in AI Overviews, ChatGPT, and Perplexity answers.", icon: "spark" },
    ],
    complianceBadge: "Built to Google Search guidelines",
    complianceList: [
      { title: "Google Search Essentials", desc: "Strictly white-hat: no PBNs, cloaking, or spam." },
      { title: "WCAG 2.2 accessibility", desc: "Accessible heading structure, RTL layout, and contrast supporting inclusive Arabic and English experiences." },
    ],
    localIntegrations: [
      { title: "Google Search Console (Google.com.sa)", text: "Targeting for the Saudi Arabia regional index in Arabic and English." },
      { title: "Semrush & Ahrefs Gulf data", text: "Localised Arabic and English search-volume tracking across Riyadh, Jeddah, and the Kingdom." },
    ],
    techStack: ["Next.js", "Schema.org", "Semrush", "Ahrefs", "Screaming Frog", "Google Search Console"],
    caseStudies: [],
    faqs: [
      { q: "Do you do SEO in Arabic?", a: "Yes. We conduct native Arabic keyword and intent research that accounts for dialect, transliteration, and local search behaviour, and we build dual-language Arabic and English content and URL structures." },
      { q: "Can you help us rank locally in Riyadh and Jeddah?", a: "Yes. We optimise Google Business Profiles, build local citations, and create city-level landing pages to compete in the Saudi map pack across Riyadh, Jeddah, and other major cities." },
      { q: "How long does SEO take to show results in Saudi Arabia?", a: "Technical fixes and early movement typically appear within 4 to 8 weeks. Competitive commercial terms and sustainable first-page rankings generally mature between months 3 and 6." },
      { q: "Do you optimise for AI search like ChatGPT and AI Overviews?", a: "Yes. Through Generative Engine Optimisation we structure entities and schema so AI search tools such as Google AI Overviews, ChatGPT, and Perplexity can cite your brand, in both Arabic and English." },
    ],
    regionalContext: {
      title: "Arabic SEO as a distinct discipline in Saudi Arabia",
      paragraphs: [
        "Ranking in Saudi Arabia is not the same as ranking in English. Arabic search depends on dialect, multiple valid transliterations of the same term, diacritics, and right-to-left layout, and Saudi users frequently mix Arabic and English in the same query. Agencies that merely translate an English keyword list miss how the market searches.",
        "Our Arabic SEO covers native Arabic keyword and intent research, RTL-correct on-page content, dual-language architecture for Google.com.sa, and local optimisation for Riyadh and Jeddah. Technical SEO and AI-search (GEO) work are included. On timezone, AST (UTC+3) is only 2.5 hours behind India, with near full working-day overlap for reporting and collaboration.",
      ],
    },
  },
  {
    countryCode: "qa",
    countryName: "Qatar",
    cityName: "Doha",
    region: "Middle East / GCC",
    serviceType: "mobile-app",
    serviceSlug: "mobile-app-development-company-doha",
    h1: "Mobile App Development Company in Doha, Qatar",
    metaTitle: "Mobile App Development Company Doha | Konsilience",
    metaDescription: "Mobile app development company for Doha and Qatar. Arabic-first iOS, Android & Flutter apps with NAPS/Fawran payments and PDPPL compliance.",
    eyebrow: "Doha • Qatar Mobile Product Studio",
    tagline: "Arabic-first consumer and enterprise mobile apps for businesses in Doha, in line with Qatar National Vision 2030.",
    currency: "QAR",
    currencySymbol: "QAR ",
    heroStats: [
      ["Built to", "Qatar PDPPL (Law 13/2016)"],
      ["Lower cost", "vs local Doha agencies"],
      ["2.5 hours", "Timezone overlap with India"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "230 - 400 QAR/hr",
      konsilienceRate: "95 - 140 QAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
      localAgencyCons: [
        "High project minimums plus Doha office overhead",
        "Payment and compliance work subcontracted, not in-house",
        "Slow 4-6 month delivery cycles",
      ],
    },
    whyChooseUsTitle: "Why Doha businesses partner with Konsilience for mobile apps",
    whyChooseUsPoints: [
      {
        title: "Arabic-first design for the Qatari market",
        text: "Right-to-left UI, Modern Standard and Gulf-dialect Arabic copy, and cultural details (Hijri calendar, prayer-time-aware scheduling) built in from the first sprint, not translated on afterward.",
      },
      {
        title: "Real Qatar payment & identity integration",
        text: "NAPS card payments and the Qatar Central Bank's Fawran instant-payment service, wired into checkout and wallet flows.",
      },
    ],
    deliverablesTitle: "Doha mobile app capabilities",
    deliverables: [
      { title: "Consumer & enterprise apps", desc: "Native iOS, Android and cross-platform apps for Qatari consumer brands and government-adjacent enterprises.", icon: "mobile" },
      { title: "Arabic-First UX", desc: "RTL layouts, Gulf-dialect copy, and cultural scheduling details designed in from day one.", icon: "layers" },
      { title: "Payments & identity", desc: "NAPS and Fawran payment integration, with identity and KYC flows built to Qatar PDPPL requirements.", icon: "credit-card" },
    ],
    complianceBadge: "Built to Qatar PDPPL",
    complianceList: [
      { title: "Qatar Personal Data Privacy Protection Law", desc: "Lawful processing, data retention, and cross-border-transfer controls designed to Law No. 13 of 2016." },
      { title: "NAPS & Fawran payment standards", desc: "Integration built to the Qatar Central Bank's national card and instant-payment rail requirements." },
    ],
    localIntegrations: [
      { title: "NAPS & Fawran", text: "Qatar's national card switch and the Qatar Central Bank's instant-payment service, wired into checkout and wallet flows." },
      { title: "Arabic & RTL localization", text: "Right-to-left layouts and Gulf-dialect Arabic copy for the Doha consumer and enterprise market." },
    ],
    techStack: ["React Native", "Flutter", "Node.js", "NestJS", "PostgreSQL", "AWS", "Docker"],
    caseStudies: [],
    faqs: [
      {
        q: "Do you build apps in Arabic for the Qatari market?",
        a: "Yes. We design right-to-left layouts and write Gulf-dialect Arabic copy natively rather than translating English content, and account for cultural details like the Hijri calendar and prayer-time-aware scheduling.",
      },
      {
        q: "Can you integrate NAPS and Fawran payments?",
        a: "Yes. We integrate Qatar's national card switch (NAPS) and the Qatar Central Bank's Fawran instant-payment service into checkout, wallet and transfer flows.",
      },
      {
        q: "Is the app built to Qatar's data protection law?",
        a: "Yes. We design lawful processing, retention and cross-border-transfer controls to Qatar's Personal Data Privacy Protection Law (Law No. 13 of 2016).",
      },
    ],
    regionalContext: {
      title: "Building mobile apps for Qatar: Arabic and payments done right",
      paragraphs: [
        "Qatar's digital economy is growing fast under the National Vision 2030, and Doha's consumer and enterprise app market increasingly expects Arabic-first design and local payment rails rather than a translated international app. Getting NAPS and Fawran integration right, and localising for Gulf Arabic rather than Modern Standard Arabic alone, is what separates a usable app from a generic template.",
        "On timezone, AST (UTC+3) is only 2.5 hours behind our India engineering centre, with near-full-day overlap for the close collaboration a localized build needs. We engage under a service agreement with full IP assignment, billed in QAR or USD.",
      ],
    },
  },
  {
    countryCode: "qa",
    countryName: "Qatar",
    cityName: "Doha",
    region: "Middle East / GCC",
    serviceType: "software",
    serviceSlug: "software-development-company-qatar",
    h1: "Custom Software Development Company in Qatar",
    metaTitle: "Software Development Company Qatar | Konsilience",
    metaDescription: "Custom software development company for Qatar. We engineer scalable ERPs, cloud platforms and SaaS architectures aligned to Qatar PDPPL.",
    eyebrow: "Qatar • National Vision 2030 Enterprise Software",
    tagline: "Enterprise software, cloud-native ERPs, and digital platforms for businesses working toward Qatar's National Vision 2030.",
    currency: "QAR",
    currencySymbol: "QAR ",
    heroStats: [
      ["Built to", "Qatar PDPPL (Law 13/2016)"],
      ["Lower cost", "vs local IT consultancies"],
      ["2.5 hours", "Timezone overlap with India"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "230 - 400 QAR/hr",
      konsilienceRate: "95 - 140 QAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
    },
    whyChooseUsTitle: "Why Qatari enterprises partner with Konsilience for custom software",
    whyChooseUsPoints: [
      {
        title: "Enterprise rigor for Vision 2030 diversification",
        text: "We design reliable microservices and cloud-native backends for enterprises and government-adjacent entities pursuing Qatar's economic-diversification agenda.",
      },
      {
        title: "Qatar PDPPL-aligned data engineering",
        text: "Lawful processing, retention and cross-border-transfer controls designed to Law No. 13 of 2016 from the first sprint.",
      },
    ],
    deliverablesTitle: "Qatar enterprise software capabilities",
    deliverables: [
      { title: "Custom enterprise ERP & CRM", desc: "Custom operational software that replaces manual workflows with automated systems.", icon: "db" },
      { title: "Multi-tenant cloud platforms", desc: "SaaS platforms with role-based access, provisioning and billing.", icon: "cloud" },
      { title: "PDPPL-aligned data architecture", desc: "Data residency, consent and retention controls designed to Qatar's data protection law.", icon: "shield" },
    ],
    complianceBadge: "Built to Qatar PDPPL",
    complianceList: [
      { title: "Qatar Personal Data Privacy Protection Law", desc: "Lawful processing, retention and cross-border-transfer controls designed to Law No. 13 of 2016." },
    ],
    localIntegrations: [
      { title: "NAPS & Fawran", text: "National card switch and the Qatar Central Bank's instant-payment service, for enterprise platforms that need billing or payments." },
    ],
    techStack: ["Node.js", "NestJS", "React", "PostgreSQL", "Redis", "Kubernetes", "AWS", "Terraform"],
    caseStudies: [],
    faqs: [
      {
        q: "Do you build software aligned to Qatar's data protection law?",
        a: "Yes. We design lawful processing, data retention and cross-border-transfer controls to Qatar's Personal Data Privacy Protection Law (Law No. 13 of 2016) from the first sprint.",
      },
      {
        q: "Can you integrate Qatar's national payment rails?",
        a: "Yes, where your platform needs payments or billing we integrate NAPS and the Qatar Central Bank's Fawran instant-payment service.",
      },
      {
        q: "Do you work with Qatari government-adjacent entities?",
        a: "Yes. We build enterprise software for private businesses and government-adjacent organisations pursuing Qatar's National Vision 2030 diversification goals.",
      },
    ],
    regionalContext: {
      title: "Building enterprise software for Qatar's Vision 2030 economy",
      paragraphs: [
        "Qatar's National Vision 2030 is driving economic diversification beyond hydrocarbons, and enterprises across finance, logistics and government-adjacent sectors increasingly need custom software rather than off-the-shelf tools that don't fit local workflows or compliance requirements. Qatar's Personal Data Privacy Protection Law (Law No. 13 of 2016) applies broadly to organisations operating in or targeting Qatar, so data handling has to be part of the design.",
        "On timezone, AST (UTC+3) is only 2.5 hours behind our India engineering centre, with near-full-day overlap for close collaboration. We engage under a service agreement with full IP assignment, billed in QAR or USD.",
      ],
    },
  },
  {
    countryCode: "qa",
    countryName: "Qatar",
    cityName: "Doha",
    region: "Middle East / GCC",
    serviceType: "seo",
    serviceSlug: "seo-company-qatar",
    h1: "SEO Company in Qatar",
    metaTitle: "SEO Company Qatar | Konsilience",
    metaDescription: "SEO company for Qatar. Rank in Doha with native Arabic keyword research, technical SEO, local SEO, and AI-search (GEO) visibility.",
    eyebrow: "Qatar • Arabic & English Organic Search",
    tagline: "First-page organic rankings and AI-search visibility for Qatari brands, built on native Arabic keyword research, technical SEO, and local search in Doha.",
    currency: "QAR",
    currencySymbol: "QAR ",
    heroStats: [
      ["Arabic & EN", "Dual-language search authority"],
      ["Doha", "Local map-pack focus"],
      ["Technical-first", "Core Web Vitals & crawl health"],
      ["GEO ready", "AI Overviews, ChatGPT & Perplexity"],
    ],
    rateComparison: {
      localAgencyRate: "180 - 320 QAR/hr",
      konsilienceRate: "75 - 120 QAR/hr",
      savingsPct: "offshore rates",
      turnaround: "Monthly Milestone Deliverables",
    },
    whyChooseUsTitle: "Why Qatari brands trust Konsilience for SEO",
    whyChooseUsPoints: [
      {
        title: "Native Arabic SEO",
        text: "We research how Qatari users search in Gulf-dialect Arabic and build dual-language content and URL architecture around it, rather than translating an English keyword list.",
      },
      {
        title: "Local SEO for Doha",
        text: "Google Business Profile optimisation and local citations to compete in Doha's map pack.",
      },
    ],
    deliverablesTitle: "SEO deliverables for Qatari brands",
    deliverables: [
      { title: "Arabic & English keyword mapping", desc: "Native Arabic keyword research clustered by intent, with dual-language targeting.", icon: "search" },
      { title: "Technical SEO & Core Web Vitals", desc: "Crawlability, indexation, rendering, and page-speed fixes.", icon: "code" },
      { title: "Local SEO & Google Business Profile", desc: "Map-pack optimisation and citations for Doha.", icon: "pin" },
      { title: "AI-search optimisation (GEO)", desc: "Structured schema and entity signals for AI Overviews, ChatGPT, and Perplexity.", icon: "spark" },
    ],
    complianceBadge: "Built to Google Search guidelines",
    complianceList: [
      { title: "Google Search Essentials", desc: "Strictly white-hat: no PBNs, cloaking, or spam." },
    ],
    localIntegrations: [
      { title: "Google Search Console", text: "Targeting for the Qatar regional index in Arabic and English." },
    ],
    techStack: ["Next.js", "Schema.org", "Semrush", "Ahrefs", "Screaming Frog", "Google Search Console"],
    caseStudies: [],
    faqs: [
      {
        q: "Do you do SEO in Arabic for Qatar?",
        a: "Yes. We conduct native Gulf-dialect Arabic keyword and intent research and build dual-language Arabic and English content and URL structures.",
      },
      {
        q: "Can you help us rank locally in Doha?",
        a: "Yes. We optimise Google Business Profiles and build local citations to compete in Doha's map pack.",
      },
      {
        q: "How long does SEO take to show results in Qatar?",
        a: "Technical fixes and early movement typically appear within 4 to 8 weeks. Competitive commercial terms and sustainable first-page rankings generally mature between months 3 and 6.",
      },
    ],
    regionalContext: {
      title: "What ranking in Qatar takes",
      paragraphs: [
        "Qatar is a small, affluent and highly connected market with one of the world's highest smartphone and internet penetration rates and a large expatriate population. Search splits across two audiences. Qatari nationals search in Arabic, and expat residents and businesses search in English, so a site that ranks here has to answer both.",
        "We run native Arabic keyword and intent research rather than translated English lists, RTL-correct on-page content, and entity and brand-authority work so Google.com.qa and AI answer engines treat your business as the local reference. We map it to the sectors that drive Qatar's economy, from government services and energy to real estate, hospitality and retail. AST (UTC+3) is 2.5 hours behind our India team, so reporting and sign-off happen inside your working day.",
      ],
    },
  },
  {
    countryCode: "kw",
    countryName: "Kuwait",
    cityName: "Kuwait City",
    region: "Middle East / GCC",
    serviceType: "software",
    serviceSlug: "software-development-company-kuwait",
    h1: "Custom Software Development Company in Kuwait",
    metaTitle: "Software Development Company Kuwait | Konsilience",
    metaDescription: "Custom software development company for Kuwait. We engineer scalable ERPs, cloud platforms and SaaS architectures with KNET payment integration.",
    eyebrow: "Kuwait • Enterprise Software Engineering",
    tagline: "Enterprise software, cloud-native ERPs, and digital platforms for Kuwait's growing business and government-adjacent sectors.",
    currency: "KWD",
    currencySymbol: "KWD ",
    heroStats: [
      ["KNET", "Payment integration"],
      ["Lower cost", "vs local IT consultancies"],
      ["2.5 hours", "Timezone overlap with India"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "230 - 400 KWD/hr",
      konsilienceRate: "35 - 55 KWD/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
      localAgencyCons: [
        "High project minimums plus Kuwait City office overhead",
        "Payment and compliance work subcontracted, not in-house",
        "Slow 4-6 month delivery cycles",
      ],
    },
    whyChooseUsTitle: "Why Kuwaiti enterprises partner with Konsilience for custom software",
    whyChooseUsPoints: [
      {
        title: "Enterprise rigor for Kuwait's growing digital economy",
        text: "We design reliable microservices and cloud-native backends for Kuwaiti enterprises and government-adjacent organisations digitising manual processes.",
      },
      {
        title: "Accurate compliance scope",
        text: "Kuwait has no single comprehensive data-protection statute. We align data handling to CITRA's sector-specific Data Privacy Protection Regulations, the E-Transactions Law and the Cybercrime Law, which are the laws that apply.",
      },
    ],
    deliverablesTitle: "Kuwait enterprise software capabilities",
    deliverables: [
      { title: "Custom enterprise ERP & CRM", desc: "Custom operational software that replaces manual workflows with automated systems.", icon: "db" },
      { title: "Multi-tenant cloud platforms", desc: "SaaS platforms with role-based access, provisioning and billing.", icon: "cloud" },
      { title: "KNET payment integration", desc: "Card payment flows integrated with KNET, Kuwait's national payment network.", icon: "credit-card" },
    ],
    complianceBadge: "Aligned to CITRA & Kuwait E-Transactions Law",
    complianceList: [
      { title: "CITRA Data Privacy Protection Regulations", desc: "Kuwait has no comprehensive data-protection law; we align handling to CITRA's sector-specific regulation for telecom/internet-adjacent services where it applies." },
      { title: "Kuwait E-Transactions & Cybercrime Law", desc: "Data handling and security practices aligned to Law No. 20 of 2014 and Law No. 63 of 2015." },
    ],
    localIntegrations: [
      { title: "KNET", text: "Kuwait's national payment network for card transactions, integrated into checkout and billing flows." },
    ],
    techStack: ["Node.js", "NestJS", "React", "PostgreSQL", "Redis", "Kubernetes", "AWS", "Terraform"],
    caseStudies: [],
    faqs: [
      {
        q: "Does Kuwait have a data protection law like PDPL?",
        a: "Not a single comprehensive one. Kuwait's main instrument is a sector-specific regulation from CITRA (the telecom regulator) covering telecom and internet-adjacent providers, alongside the E-Transactions Law and the Cybercrime Law. We align data handling to whichever of these applies to your platform.",
      },
      {
        q: "Can you integrate KNET payments?",
        a: "Yes. We integrate KNET, Kuwait's national payment network, into checkout, billing and subscription flows.",
      },
      {
        q: "Do you build software for Kuwaiti government-adjacent organisations?",
        a: "Yes, alongside private enterprises. We design to the data-handling and security expectations that apply to the sector in question.",
      },
    ],
    regionalContext: {
      title: "Building enterprise software for Kuwait: which laws apply",
      paragraphs: [
        "Kuwait's digital economy is growing, and enterprises increasingly need custom software rather than off-the-shelf tools that don't fit local workflows. Unlike Saudi Arabia, the UAE or Qatar, Kuwait does not yet have a single, comprehensive data-protection law. Its CITRA Data Privacy Protection Regulations apply specifically to telecom and internet-adjacent providers. The E-Transactions Law and Cybercrime Law also apply. We design to whichever of these applies to your platform.",
        "On timezone, AST (UTC+3) is only 2.5 hours behind our India engineering centre, with near-full-day overlap for close collaboration. We engage under a service agreement with full IP assignment, billed in KWD or USD.",
      ],
    },
  },
  {
    countryCode: "kw",
    countryName: "Kuwait",
    cityName: "Kuwait City",
    region: "Middle East / GCC",
    serviceType: "seo",
    serviceSlug: "seo-company-kuwait",
    h1: "SEO Company in Kuwait",
    metaTitle: "SEO Company Kuwait | Konsilience",
    metaDescription: "SEO company for Kuwait. Rank in Kuwait City with native Arabic keyword research, technical SEO, local SEO, and AI-search (GEO) visibility.",
    eyebrow: "Kuwait • Arabic & English Organic Search",
    tagline: "First-page organic rankings and AI-search visibility for Kuwaiti brands, built on native Arabic keyword research, technical SEO, and local search in Kuwait City.",
    currency: "KWD",
    currencySymbol: "KWD ",
    heroStats: [
      ["Arabic & EN", "Dual-language search authority"],
      ["Kuwait City", "Local map-pack focus"],
      ["Technical-first", "Core Web Vitals & crawl health"],
      ["GEO ready", "AI Overviews, ChatGPT & Perplexity"],
    ],
    rateComparison: {
      localAgencyRate: "180 - 320 KWD/hr",
      konsilienceRate: "28 - 45 KWD/hr",
      savingsPct: "offshore rates",
      turnaround: "Monthly Milestone Deliverables",
    },
    whyChooseUsTitle: "Why Kuwaiti brands trust Konsilience for SEO",
    whyChooseUsPoints: [
      {
        title: "Native Arabic SEO",
        text: "We research how Kuwaiti users search in Gulf-dialect Arabic and build dual-language content and URL architecture around it, rather than translating an English keyword list.",
      },
      {
        title: "Local SEO for Kuwait City",
        text: "Google Business Profile optimisation and local citations to compete in Kuwait City's map pack.",
      },
    ],
    deliverablesTitle: "SEO deliverables for Kuwaiti brands",
    deliverables: [
      { title: "Arabic & English keyword mapping", desc: "Native Arabic keyword research clustered by intent, with dual-language targeting.", icon: "search" },
      { title: "Technical SEO & Core Web Vitals", desc: "Crawlability, indexation, rendering, and page-speed fixes.", icon: "code" },
      { title: "Local SEO & Google Business Profile", desc: "Map-pack optimisation and citations for Kuwait City.", icon: "pin" },
      { title: "AI-search optimisation (GEO)", desc: "Structured schema and entity signals for AI Overviews, ChatGPT, and Perplexity.", icon: "spark" },
    ],
    complianceBadge: "Built to Google Search guidelines",
    complianceList: [
      { title: "Google Search Essentials", desc: "Strictly white-hat: no PBNs, cloaking, or spam." },
    ],
    localIntegrations: [
      { title: "Google Search Console", text: "Targeting for the Kuwait regional index in Arabic and English." },
    ],
    techStack: ["Next.js", "Schema.org", "Semrush", "Ahrefs", "Screaming Frog", "Google Search Console"],
    caseStudies: [],
    faqs: [
      {
        q: "Do you do SEO in Arabic for Kuwait?",
        a: "Yes. We conduct native Gulf-dialect Arabic keyword and intent research and build dual-language Arabic and English content and URL structures.",
      },
      {
        q: "Can you help us rank locally in Kuwait City?",
        a: "Yes. We optimise Google Business Profiles and build local citations to compete in Kuwait City's map pack.",
      },
      {
        q: "How long does SEO take to show results in Kuwait?",
        a: "Technical fixes and early movement typically appear within 4 to 8 weeks. Competitive commercial terms and sustainable first-page rankings generally mature between months 3 and 6.",
      },
    ],
    regionalContext: {
      title: "What ranking in Kuwait takes",
      paragraphs: [
        "Kuwait's buyers use their phones and social platforms heavily. Discovery often starts on Instagram or Snapchat and finishes on Google, and shoppers routinely switch between Arabic and English mid-search. Ranking here means being found in both places.",
        "We work in Arabic from the start, with native keyword and intent research in the Kuwaiti dialect, RTL-correct content, and local optimisation for Kuwait City. We tune it for the sectors with the most local search demand, such as retail, food delivery, automotive and real estate, and for the digital-economy goals of Kuwait Vision 2035. AST (UTC+3) is only 2.5 hours behind our India team, with near full working-day overlap for reporting and collaboration.",
      ],
    },
  },
  {
    countryCode: "bh",
    countryName: "Bahrain",
    cityName: "Manama",
    region: "Middle East / GCC",
    serviceType: "mobile-app",
    serviceSlug: "mobile-app-development-company-bahrain",
    h1: "Mobile App Development Company in Manama, Bahrain",
    metaTitle: "Mobile App Development Company Bahrain | Konsilience",
    metaDescription: "Mobile app development company for Bahrain. Arabic-first iOS, Android & Flutter apps with BenefitPay integration and Bahrain PDPL-aligned engineering.",
    eyebrow: "Manama • Bahrain Mobile Product Studio",
    tagline: "Arabic-first consumer and financial-sector mobile apps for Manama, built to Bahrain's data protection law.",
    currency: "BHD",
    currencySymbol: "BHD ",
    heroStats: [
      ["Built to", "Bahrain PDPL (Law 30/2018)"],
      ["BenefitPay", "Payment integration"],
      ["2.5 hours", "Timezone overlap with India"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "230 - 400 BHD/hr",
      konsilienceRate: "35 - 55 BHD/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
      localAgencyCons: [
        "High project minimums plus Manama office overhead",
        "Payment and compliance work subcontracted, not in-house",
        "Slow 4-6 month delivery cycles",
      ],
    },
    whyChooseUsTitle: "Why Bahraini businesses partner with Konsilience for mobile apps",
    whyChooseUsPoints: [
      {
        title: "Arabic-first design for the Bahraini market",
        text: "Right-to-left UI, Gulf-dialect Arabic copy, and cultural details built in from the first sprint, not translated on afterward.",
      },
      {
        title: "Bahrain PDPL-aware data engineering",
        text: "Bahrain's Personal Data Protection Law (Law No. 30 of 2018) restricts transferring personal data outside the Kingdom unless the destination is on an approved list. We design data flows and hosting with that restriction in mind from day one.",
      },
      {
        title: "Real BenefitPay integration",
        text: "BenefitPay, Bahrain's national mobile payment service, wired into checkout and wallet flows.",
      },
    ],
    deliverablesTitle: "Manama mobile app capabilities",
    deliverables: [
      { title: "Consumer & financial-sector apps", desc: "Native iOS, Android and cross-platform apps for Bahraini consumer brands and financial-sector businesses.", icon: "mobile" },
      { title: "Arabic-First UX", desc: "RTL layouts and Gulf-dialect copy designed in from day one.", icon: "layers" },
      { title: "BenefitPay & identity", desc: "BenefitPay payment integration and identity flows designed around Bahrain's PDPL data-transfer restrictions.", icon: "credit-card" },
    ],
    complianceBadge: "Built to Bahrain PDPL (Law 30/2018)",
    complianceList: [
      { title: "Bahrain Personal Data Protection Law", desc: "Data handling, consent and cross-border-transfer controls designed to Law No. 30 of 2018, including its approved-country list for transfers outside Bahrain." },
    ],
    localIntegrations: [
      { title: "BenefitPay", text: "Bahrain's national mobile payment service, integrated into checkout and wallet flows." },
    ],
    techStack: ["React Native", "Flutter", "Node.js", "NestJS", "PostgreSQL", "AWS", "Docker"],
    caseStudies: [],
    faqs: [
      {
        q: "Do you build apps in Arabic for the Bahraini market?",
        a: "Yes. We design right-to-left layouts and write Gulf-dialect Arabic copy natively rather than translating English content.",
      },
      {
        q: "Can you integrate BenefitPay?",
        a: "Yes. We integrate BenefitPay, Bahrain's national mobile payment service, into checkout and wallet flows.",
      },
      {
        q: "Is the app built to Bahrain's data protection law?",
        a: "Yes. We design consent and data-handling controls to Bahrain's Personal Data Protection Law (Law No. 30 of 2018), and account for its restriction on transferring personal data outside Bahrain to destinations not on its approved list.",
      },
    ],
    regionalContext: {
      title: "Building mobile apps for Bahrain: data transfer rules matter early",
      paragraphs: [
        "Bahrain's Personal Data Protection Law (Law No. 30 of 2018) took effect in August 2019 and applies broadly to businesses operating in the Kingdom. One detail matters for offshore builds. The PDPL restricts transferring personal data outside Bahrain unless the destination is on the regulator's approved-country list, so hosting and data-flow decisions need to account for that from day one.",
        "On timezone, AST (UTC+3) is only 2.5 hours behind our India engineering centre, with near-full-day overlap for close collaboration. We engage under a service agreement with full IP assignment, billed in BHD or USD.",
      ],
    },
  },
  {
    countryCode: "om",
    countryName: "Oman",
    cityName: "Muscat",
    region: "Middle East / GCC",
    serviceType: "software",
    serviceSlug: "software-development-company-oman",
    h1: "Custom Software Development Company in Oman",
    metaTitle: "Software Development Company Oman | Konsilience",
    metaDescription: "Custom software development company for Oman. ERP and Odoo implementations, cloud platforms, and OmanNet/Thawani payment integration, built to Oman's PDPL.",
    eyebrow: "Oman • ERP & Enterprise Software",
    tagline: "Enterprise ERPs, Odoo implementations, and cloud platforms for Muscat's businesses, built to Oman's data protection law.",
    currency: "OMR",
    currencySymbol: "OMR ",
    heroStats: [
      ["Built to", "Oman PDPL (Royal Decree 6/2022)"],
      ["OmanNet · Thawani", "Payment integration"],
      ["1.5 hours", "Timezone overlap with India"],
      ["Yours", "Source code & IP"],
    ],
    rateComparison: {
      localAgencyRate: "220 - 380 OMR/hr",
      konsilienceRate: "35 - 55 OMR/hr",
      savingsPct: "offshore rates",
      turnaround: "Agile 2-Week Sprints",
      localAgencyCons: [
        "High project minimums plus Muscat office overhead",
        "ERP and payment-integration work subcontracted, not in-house",
        "Slow 4-6 month delivery cycles",
      ],
    },
    whyChooseUsTitle: "Why Omani businesses partner with Konsilience for custom software",
    whyChooseUsPoints: [
      {
        title: "ERP & Odoo specialists",
        text: "Omani businesses show strong demand for ERP and Odoo implementations over generic custom builds. We specialise in both, tailoring workflows to how your business operates rather than forcing a template.",
      },
      {
        title: "Built to Oman's PDPL, now fully enforceable",
        text: "Oman's Personal Data Protection Law (Royal Decree 6/2022) entered its full enforcement phase in February 2026. We design data residency, consent and retention controls to the law and its executive regulations from the first sprint.",
      },
    ],
    deliverablesTitle: "Oman enterprise software capabilities",
    deliverables: [
      { title: "Custom ERP & Odoo implementation", desc: "Custom ERP builds and Odoo implementations that replace manual workflows with automated systems.", icon: "db" },
      { title: "Multi-tenant cloud platforms", desc: "SaaS platforms with role-based access, provisioning and billing.", icon: "cloud" },
      { title: "OmanNet & Thawani payment integration", desc: "Payment flows integrated with OmanNet, Oman's national payment switch, and Thawani Pay digital wallets.", icon: "credit-card" },
    ],
    complianceBadge: "Built to Oman PDPL (Royal Decree 6/2022)",
    complianceList: [
      { title: "Oman Personal Data Protection Law", desc: "Data residency, consent and retention controls designed to Royal Decree 6/2022 and its 2024 executive regulations, now in full enforcement as of February 2026." },
    ],
    localIntegrations: [
      { title: "OmanNet & Thawani", text: "Oman's national payment switch and the Thawani Pay digital wallet, integrated into checkout and billing flows." },
    ],
    techStack: ["Node.js", "NestJS", "React", "PostgreSQL", "Odoo", "Python", "AWS", "Docker"],
    caseStudies: [],
    faqs: [
      {
        q: "Do you build or customise ERP and Odoo systems for Omani businesses?",
        a: "Yes, this is a core focus for Oman. We implement and customise Odoo, and build custom ERPs where an off-the-shelf system doesn't fit your workflows.",
      },
      {
        q: "Is the software built to Oman's data protection law?",
        a: "Yes. Oman's Personal Data Protection Law (Royal Decree 6/2022) is now in full enforcement as of February 2026. We design data residency, consent and retention controls to the law and its executive regulations from the first sprint.",
      },
      {
        q: "Can you integrate Oman's payment systems?",
        a: "Yes. We integrate OmanNet, Oman's national payment switch, and Thawani Pay for digital wallet and online payment flows.",
      },
    ],
    regionalContext: {
      title: "Building enterprise software for Oman: ERP is the real demand",
      paragraphs: [
        "Oman's software market leans heavily toward ERP and Odoo implementation rather than fully custom builds. Local businesses are digitising operations and increasingly choosing Odoo for its flexibility and lower total cost. Oman's Personal Data Protection Law (Royal Decree 6/2022) entered its original transition period in February 2023 and reached full enforcement in February 2026, so data residency and consent now need to be designed in from the start.",
        "On timezone, Oman runs GST (UTC+4), only 1.5 hours behind our India engineering centre. We engage under a service agreement with full IP assignment, billed in OMR or USD.",
      ],
    },
  },
];

// Helper functions
export function getCountryHub(code: string): CountryHub | undefined {
  return countryHubs[code.toLowerCase()];
}

export function getAllCountryCodes(): string[] {
  return Object.keys(countryHubs);
}

export function getRegionalService(countryCode: string, serviceSlug: string): RegionalService | undefined {
  return regionalServicesList.find(
    (item) => item.countryCode.toLowerCase() === countryCode.toLowerCase() && item.serviceSlug === serviceSlug
  );
}

export function getServicesForCountry(countryCode: string): RegionalService[] {
  return regionalServicesList.filter((item) => item.countryCode.toLowerCase() === countryCode.toLowerCase());
}

export function getAllRegionalServiceParams(): { country: string; service: string }[] {
  return regionalServicesList.map((item) => ({
    country: item.countryCode,
    service: item.serviceSlug,
  }));
}

// --- Hreflang (international SEO) ---------------------------------------------
// Each country hub targets a different COUNTRY in English, so hreflang uses
// en-<ISO 3166-1 region>. Note: the /uk path maps to en-GB ("uk" is not a valid
// region code). These meshes are identical across peer pages, so bidirectional
// return tags and self-references are satisfied automatically.
export const REGION_CODE: Record<string, string> = {
  ae: "en-AE",
  uk: "en-GB",
  us: "en-US",
  au: "en-AU",
  ca: "en-CA",
  de: "en-DE",
  sa: "en-SA",
  qa: "en-QA",
  kw: "en-KW",
  bh: "en-BH",
  om: "en-OM",
};

/** hreflang alternates for the country hubs: all 7 hubs + a global-English x-default. */
export function hubHreflangLanguages(baseUrl: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const [code, region] of Object.entries(REGION_CODE)) {
    map[region] = `${baseUrl}/${code}`;
  }
  map["x-default"] = baseUrl;
  return map;
}

/** hreflang alternates for a country x service page: only the countries that offer the same serviceType. */
export function serviceHreflangLanguages(serviceType: RegionalService["serviceType"], baseUrl: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const item of regionalServicesList) {
    if (item.serviceType === serviceType) {
      const region = REGION_CODE[item.countryCode.toLowerCase()];
      if (region) map[region] = `${baseUrl}/${item.countryCode}/${item.serviceSlug}`;
    }
  }
  // No x-default here on purpose: the only candidate was /services, a global page that does not list
  // these country pages back, so Google dropped the whole set for lack of return tags. x-default is
  // optional, and the sibling country pages already form a complete, reciprocal set.
  return map;
}

/**
 * Adds this ONE page's own ar-<REGION> entry to an already-built hreflang map, when it has a
 * genuine Arabic version. Deliberately not inside serviceHreflangLanguages: that function
 * returns one shared map reused identically by every country offering the same serviceType, so
 * inserting ar-AE there would leak onto the Canada/US/UK/AU pages too, which don't declare a
 * return tag back to it — exactly the "missing return tag" bug this is meant to avoid.
 */
export function withOwnArabicAlternate(service: RegionalService, languages: Record<string, string>, baseUrl: string): Record<string, string> {
  if (!service.arabic) return languages;
  const region = REGION_CODE[service.countryCode.toLowerCase()]?.split("-")[1];
  if (!region) return languages;
  return { ...languages, [`ar-${region}`]: `${baseUrl}/${service.countryCode}/${service.serviceSlug}/ar` };
}

/** hreflang alternates for a genuine Arabic page: itself and a return tag to its English parent. */
export function arabicServiceHreflangLanguages(service: RegionalService, baseUrl: string): Record<string, string> {
  const region = REGION_CODE[service.countryCode.toLowerCase()]?.split("-")[1];
  const map: Record<string, string> = {};
  if (region) map[`ar-${region}`] = `${baseUrl}/${service.countryCode}/${service.serviceSlug}/ar`;
  const enRegion = REGION_CODE[service.countryCode.toLowerCase()];
  if (enRegion) map[enRegion] = `${baseUrl}/${service.countryCode}/${service.serviceSlug}`;
  return map;
}
