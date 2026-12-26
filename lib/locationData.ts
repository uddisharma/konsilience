import { projects } from "./catalog";

export type LocationFaq = {
  q: string;
  a: string;
};

export type LocationDetail = {
  slug: string;
  name: string;
  country: string;
  region: string;
  h1: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroStats: [string, string][];
  whyOutsourceTitle: string;
  whyOutsourceText: string;
  outsourcingPoints: { title: string; text: string }[];
  complianceBadge: string;
  localCompliance: { title: string; text: string }[];
  localIntegrations: { title: string; text: string }[];
  featuredServices: string[];
  featuredIndustries: string[];
  featuredCaseStudies: string[];
  faqs: LocationFaq[];
};

export const locationsList: LocationDetail[] = [
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East / GCC",
    h1: "Mobile App & Software Development Company in Dubai, UAE",
    eyebrow: "Dubai & UAE Digital Engineering",
    tagline: "Custom iOS, Android, and AI-driven enterprise platforms built for startups and enterprises in Dubai.",
    metaTitle: "Mobile App & Software Development Company in Dubai, UAE | Konsilience",
    metaDescription: "Mobile app and software development company in Dubai, UAE. We engineer scalable iOS, Android, and AI platforms with UAE PASS and Arabic RTL, built to Dubai PDPL.",
    complianceBadge: "Dubai PDPL & UAE PASS Ready",
    heroStats: [
      ["Built to", "Dubai PDPL"],
      ["90 min", "Timezone difference (GST vs IST)"],
      ["Lower cost", "vs local UAE agencies"],
      ["100%", "Source code & IP ownership"],
    ],
    whyOutsourceTitle: "Why Dubai enterprises outsource software engineering to Konsilience India",
    whyOutsourceText: "Dubai is the digital capital of the Middle East, driven by the D33 economic agenda and rapid AI adoption. Partnering with Konsilience gives UAE founders and CTOs senior engineers in India who work to London and Dubai standards, at offshore rates.",
    outsourcingPoints: [
      {
        title: "Small timezone difference (1.5-hour difference)",
        text: "Dubai (GST / UTC+4) and our India development center (IST / UTC+5:30) have only a 90-minute time difference. Your UAE team and our senior engineers share a 95% identical working day for live Slack sync, daily agile standups, and instant support.",
      },
      {
        title: "Senior engineers, no junior handoffs",
        text: "At Konsilience, you work directly with senior architects and full-stack engineers with 8+ years experience.",
      },
      {
        title: "UAE compliance and Arabic RTL",
        text: "From native right-to-left (RTL) Arabic typography to UAE PASS biometric authentication and UAE Personal Data Protection Law (PDPL) encryption, we engineer regional compliance into core codebases.",
      },
      {
        title: "Faster launches for GITEX & UAE launches",
        text: "Our dedicated agile pods ship production-ready MVPs in 8 to 12 weeks, in time for investor demos, regulatory sandboxes, and market launch.",
      },
    ],
    localCompliance: [
      {
        title: "UAE Personal Data Protection Law (PDPL)",
        text: "End-to-end data encryption at rest (AES-256) and in transit (TLS 1.3), granular consent workflows, and strict role-based access control complying with federal UAE data residency mandates.",
      },
      {
        title: "UAE PASS & digital identity verification",
        text: "Direct integration with UAE PASS APIs, so citizens and residents sign up with biometrics and skip manual document uploads.",
      },
      {
        title: "Arabic RTL UX/UI typography & semantics",
        text: "Native right-to-left layout mirroring, responsive Arabic typography (Almarai, Cairo), bilingual Arabic/English toggling, and regional cultural navigation patterns.",
      },
      {
        title: "Central Bank (CBUAE) FinTech standards",
        text: "Architecture built to PCI-DSS Level 1 requirements, hosted tokenization gateways, and encrypted audit logs aligned with Central Bank of the UAE regulatory sandboxes.",
      },
    ],
    localIntegrations: [
      {
        title: "Regional payment gateways",
        text: "Integration with Network International, Telr, PayTabs, Checkout.com, Stripe UAE, and local Buy-Now-Pay-Later (BNPL) providers Tabby and Tamara.",
      },
      {
        title: "Government & municipal APIs",
        text: "Direct connectivity with Dubai Municipality, RTA transit services, Dubai Economy & Tourism (DET), and local trade licensing registries.",
      },
      {
        title: "GCC cloud infrastructure",
        text: "Deployment on AWS UAE (Middle East) Region and Microsoft Azure UAE North / Central for ultra-low latency (<20ms) and national data sovereignty compliance.",
      },
      {
        title: "SMS & WhatsApp Business Middle East",
        text: "High-deliverability regional OTP pipelines via Unifonic, Twilio ME, and official WhatsApp Business Cloud API for customer notifications.",
      },
    ],
    featuredServices: [
      "web-and-mobile-apps",
      "saas-and-mvp-development",
      "cloud-migration",
    ],
    featuredIndustries: [
      "travel",
      "real-estate",
      "finance",
      "retail-and-ecommerce",
      "logistics",
      "food-delivery",
    ],
    featuredCaseStudies: [
      "bus-operator-platform",
      "property-management-cloud",
      "omnichannel-helpdesk",
    ],
    faqs: [
      {
        q: "How much does custom mobile app development cost in Dubai, UAE?",
        a: "A production mobile app in Dubai typically ranges from AED 35,000 to AED 95,000 ($9,500 to $26,000 USD) depending on complexity, third-party integrations (UAE PASS, payment gateways), and whether native iOS/Android or cross-platform Flutter is chosen. Outsourcing to Konsilience typically delivers major savings compared to local Dubai boutique agencies while delivering enterprise code quality.",
      },
      {
        q: "How do you handle the timezone difference between Dubai and India?",
        a: "Dubai is only 1.5 hours behind India (GST is UTC+4; IST is UTC+5:30). This allows an almost 100% overlapping workday: our engineers are online throughout your Dubai business hours for real-time Slack communication, code reviews, and sprint planning.",
      },
      {
        q: "Do you build bilingual English and Arabic apps with native RTL support?",
        a: "Yes. We engineer complete Arabic Right-to-Left (RTL) user interfaces with responsive layout mirroring, localized typography, and automated bidirectional translation workflows.",
      },
      {
        q: "Will our company own the intellectual property (IP) and source code?",
        a: "Yes. Upon milestone completion, the proprietary source code, design assets, and infrastructure blueprints are transferred to you under strict non-disclosure agreements (NDAs) and international IP assignment clauses.",
      },
      {
        q: "Can you integrate UAE PASS and regional payment gateways?",
        a: "Yes. We have hands-on experience integrating UAE PASS for identity verification and local payment gateways such as Network International, Telr, PayTabs, Tabby, and Tamara.",
      },
      {
        q: "What engagement models do you offer for UAE clients?",
        a: "We offer three flexible models: Fixed-Price Milestone Delivery (best for defined MVPs), Dedicated Agile Pods (senior developers, designers, and QA working exclusively for you), and Staff Augmentation.",
      },
    ],
  },
  {
    slug: "uae",
    name: "UAE",
    country: "United Arab Emirates",
    region: "Middle East / GCC",
    h1: "Custom Software & App Development Company in UAE",
    eyebrow: "Emirates-Wide Engineering",
    tagline: "Enterprise software, cloud platforms, and mobile apps built for corporations and fast-growing ventures across Abu Dhabi, Dubai, and Sharjah.",
    metaTitle: "Software & Mobile App Development Company in UAE | Konsilience",
    metaDescription: "Software and mobile app development partner in the UAE. We deliver AI solutions, enterprise SaaS, and iOS/Android apps compliant with UAE PDPL and sovereign cloud standards.",
    complianceBadge: "UAE Federal PDPL & Sovereign Cloud Ready",
    heroStats: [
      ["100%", "UAE sovereign cloud ready"],
      ["1.5h", "Timezone alignment"],
      ["Tier-1", "Senior engineering talent"],
      [`${projects.length}+`, "Digital platforms delivered"],
    ],
    whyOutsourceTitle: "Why UAE companies outsource digital engineering to Konsilience India",
    whyOutsourceText: "As the UAE advances its Vision 2031 digital economy, enterprises require scalable cloud architectures and custom AI systems delivered without local recruitment overheads. Konsilience provides dedicated pods from India that work inside your in-house teams.",
    outsourcingPoints: [
      {
        title: "Access to niche AI and cloud talent",
        text: "Recruiting senior Golang, Python, React Native, and AI specialists locally in the UAE involves high visa costs and lengthy notice periods. Konsilience deploys ready-to-code pods within 1 to 2 weeks.",
      },
      {
        title: "Shared GCC business calendar & hours",
        text: "With only a 90-minute difference, our teams coordinate during standard UAE working hours, so critical deployments and live support happen during your day.",
      },
      {
        title: "Sovereign cloud deployment (AWS UAE & Azure UAE)",
        text: "We configure multi-tenant and single-tenant applications deployed directly to regional UAE cloud datacenters, satisfying local public sector and banking data residency mandates.",
      },
      {
        title: "Predictable agile sprints & budget transparency",
        text: "Fixed-rate dedicated pods remove staffing overages and give you predictable, senior-led engineering capacity for your technology budget.",
      },
    ],
    localCompliance: [
      {
        title: "UAE Federal Decree Law on data protection",
        text: "Architected around UAE PDPL provisions for lawful data processing, international transfer safeguards, and user privacy rights.",
      },
      {
        title: "Abu Dhabi Global Market (ADGM) & DIFC alignment",
        text: "Compliance engineering for FinTech startups operating within DIFC Innovation Hub and ADGM regulatory sandboxes.",
      },
      {
        title: "Enterprise multi-factor authentication",
        text: "Zero-trust identity layers integrating SAML, OAuth 2.0, Okta, and UAE PASS for enterprise staff and customer portals.",
      },
      {
        title: "Bilingual localization architecture",
        text: "Dynamic string catalogs and CDN-cached localization bundles ensuring instant Arabic/English switching with sub-millisecond overhead.",
      },
    ],
    localIntegrations: [
      {
        title: "UAE cloud regions",
        text: "Zero-latency hosting on AWS Middle East (UAE) and Azure UAE North (Dubai) with automated multi-zone failover.",
      },
      {
        title: "Regional payment gateways",
        text: "Integration with Network International, Telr, PayTabs, Stripe, and Apple Pay for multi-currency GCC transactions.",
      },
      {
        title: "ERP & legacy enterprise connectors",
        text: "Custom middleware connecting modern frontends with legacy Oracle, SAP, and Microsoft Dynamics instances.",
      },
      {
        title: "Omnichannel customer support",
        text: "Automated WhatsApp Business and voice bot customer support channels integrated with local telephony trunking.",
      },
    ],
    featuredServices: [
      "saas-and-mvp-development",
      "web-and-mobile-apps",
      "cloud-migration",
      "legacy-modernization",
      "managed-devops",
    ],
    featuredIndustries: [
      "travel",
      "aviation",
      "finance",
      "logistics",
      "real-estate",
      "healthcare",
    ],
    featuredCaseStudies: [
      "bus-operator-platform",
      "omnichannel-helpdesk",
      "trasys-ai",
    ],
    faqs: [
      {
        q: "What types of software do you engineer for UAE clients?",
        a: "We engineer enterprise SaaS products, custom mobile apps (iOS and Android), internal workflow automation portals, AI copilots, customer support helpdesks, and booking platforms.",
      },
      {
        q: "How does outsourcing to India compare with hiring local developers in the UAE?",
        a: "Hiring a full-time senior engineer in Dubai or Abu Dhabi typically costs AED 30,000–50,000 per month plus recruitment fees, visas, and office overheads. With Konsilience, you access an entire cross-functional team (senior architect, frontend, backend, and QA) for comparable or lower investment, with no hiring paperwork on your side.",
      },
      {
        q: "Can our software be hosted inside the UAE?",
        a: "Yes. We deploy to AWS UAE (me-central-1) or Microsoft Azure UAE North, so customer data stays inside the country.",
      },
      {
        q: "What security measures protect our code and confidential data?",
        a: "We sign enforceable bilateral NDAs, conduct automated SAST/DAST code security audits, enforce least-privilege repository access, and assign intellectual property to you in writing.",
      },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    country: "Canada",
    region: "North America",
    h1: "Software & Mobile App Development Outsourcing Partner in Canada",
    eyebrow: "Canadian Technology Partner",
    tagline: "SaaS platforms, mobile applications, and AI systems built for Canadian startups and enterprises in Toronto, Vancouver, and Montreal.",
    metaTitle: "Software & Mobile App Development Company for Canada | Konsilience",
    metaDescription: "Software and mobile app development outsourcing company for Canadian businesses. Senior dedicated engineering teams, data handling built to PIPEDA, and a strong cost advantage.",
    complianceBadge: "Built to PIPEDA; CAD billing",
    heroStats: [
      ["PIPEDA", "Built to its rules"],
      ["Lower cost", "vs Canadian agencies"],
      ["EST / PST", "Daily timezone overlap"],
      ["100%", "Source code & IP ownership"],
    ],
    whyOutsourceTitle: "Why Canadian companies outsource engineering to Konsilience India",
    whyOutsourceText: "Canadian tech hubs like Toronto, Vancouver, and Montreal face high competition for senior engineering talent and escalating local agency rates ($120–$180 CAD/hr). Konsilience provides Canadian founders and CTOs with senior offshore pods that review and test every change and release on a regular cycle.",
    outsourcingPoints: [
      {
        title: "Overnight development & rapid release cycles",
        text: "The 9.5 to 12.5 hour timezone difference creates a 24-hour development cycle: your Canadian team reviews requirements during the day, our India engineers build and test overnight, and new builds are ready for your morning standup.",
      },
      {
        title: "PIPEDA and Canadian privacy compliance",
        text: "We architect applications compliant with the Personal Information Protection and Electronic Documents Act (PIPEDA) and provincial frameworks (such as Quebec's Law 25), with secure data residency on AWS Canada Central.",
      },
      {
        title: "Canadian banking & Interac integrations",
        text: "Hands-on experience integrating Canadian payment rails: Interac e-Transfer, Stripe Canada, Moneris, and Bambora for CAD payments.",
      },
      {
        title: "Savings on engineering overhead",
        text: "Eliminate expensive domestic recruiting fees, Canadian payroll taxes, and inflated local agency billings while working with senior developers who write clean, documented code.",
      },
    ],
    localCompliance: [
      {
        title: "PIPEDA & Law 25 compliance",
        text: "Automated encryption of personal identifying information (PII), granular user consent tracking, and zero-leakage database architectures meeting federal and Quebec standards.",
      },
      {
        title: "Canadian data sovereignty (AWS Canada Central)",
        text: "Hosting configuration on AWS Montreal or Azure Canada Central for organizations that require data residency within Canadian borders.",
      },
      {
        title: "Accessibility standards (AODA)",
        text: "WCAG 2.1 AA compliant UI/UX design and frontend implementations ensuring accessibility for Canadian public and private sector web portals.",
      },
      {
        title: "SOC 2 architecture principles",
        text: "Continuous audit logging, immutable CI/CD pipelines, and vulnerability scanning integrated into all software build cycles.",
      },
    ],
    localIntegrations: [
      {
        title: "Canadian payment rails",
        text: "Direct integration with Interac e-Transfer, Moneris, Stripe Canada, and Helcim for domestic CAD transactions.",
      },
      {
        title: "Cloud infrastructure (Canada)",
        text: "Low-latency hosting on AWS Canada Central (Montreal) and Google Cloud Montreal/Toronto.",
      },
      {
        title: "Bilingual English/French UX",
        text: "Bilingual localization, so users can switch between English and Canadian French.",
      },
      {
        title: "Telehealth & FinTech APIs",
        text: "Experience interfacing with Canadian provincial healthcare APIs and open banking aggregation services.",
      },
    ],
    featuredServices: [
      "saas-and-mvp-development",
      "web-and-mobile-apps",
      "cloud-migration",
      "managed-devops",
    ],
    featuredIndustries: [
      "finance",
      "healthcare",
      "real-estate",
      "retail-and-ecommerce",
      "logistics",
      "startups",
    ],
    featuredCaseStudies: [
      "browser-telehealth",
      "property-management-cloud",
      "legal-practice-suite",
    ],
    faqs: [
      {
        q: "Why do Canadian tech companies outsource software development to India?",
        a: "Hiring senior developers in Canada carries high salary costs ($120,000–$160,000+ CAD) plus benefits, equity, and recruitment fees. Partnering with Konsilience gives Canadian companies senior engineers with equal technical capability at major cost reduction, with transparent CAD billing and no long-term liabilities.",
      },
      {
        q: "How do you coordinate with Canadian teams across EST and PST time zones?",
        a: "We maintain 3 to 4 hours of synchronized overlap every day for standups, sprint reviews, and live Slack communication. Furthermore, the timezone offset enables a 24-hour development cycle where features are coded overnight in India and tested by Canadian stakeholders during the morning.",
      },
      {
        q: "Are your platforms compliant with Canadian PIPEDA regulations?",
        a: "Yes. We engineer strict data privacy protections built to PIPEDA, including encryption at rest and in transit, user data access controls, and data residency configurations on AWS Canada Central.",
      },
      {
        q: "Can you build Canadian French and English bilingual platforms?",
        a: "Yes. We develop fully localized bilingual applications compliant with AODA accessibility standards and Quebec language regulations.",
      },
    ],
  },
  {
    slug: "usa",
    name: "USA",
    country: "United States",
    region: "North America",
    h1: "Enterprise Software & Mobile App Development Offshore Partner in USA",
    eyebrow: "USA Technology Partner",
    tagline: "Product engineering, custom SaaS, and mobile apps built for American startups and enterprises in New York, California, Texas, and across the nation.",
    metaTitle: "Software & App Development Outsourcing Company for USA | Konsilience",
    metaDescription: "Software and mobile app development partner for US companies. Senior pods with SOC 2 and HIPAA-aligned delivery and 4-hour daily US overlap.",
    complianceBadge: "Built to SOC 2 & HIPAA controls",
    heroStats: [
      ["SOC 2 & HIPAA", "Architecture ready"],
      ["$0", "Recruitment or overhead fees"],
      ["4–5 hours", "Daily US timezone overlap"],
      ["Yours", "IP assigned by contract"],
    ],
    whyOutsourceTitle: "Why US founders and CTOs choose Konsilience as their offshore engineering studio",
    whyOutsourceText: "US domestic agency rates now exceed $150–$250/hour, while local hiring cycles in Silicon Valley, Austin, and New York stretch into months. Konsilience provides venture-backed startups and enterprises with dedicated senior agile squads at much lower rates.",
    outsourcingPoints: [
      {
        title: "Guaranteed 4+ hour daily US timezone sync",
        text: "Our dedicated engineering pods align their working schedule to ensure 4 to 5 hours of direct overlap with US Eastern (EST) and Pacific (PST) business hours for daily standups and live Slack collaboration.",
      },
      {
        title: "24-hour delivery cycle",
        text: "While your US product team sleeps, our engineers build, test, and push code. By 9 AM EST, sprint deliverables are staged and ready for your product managers to test and approve.",
      },
      {
        title: "Enforceable US IP protection & NDAs",
        text: "We sign standard US mutual non-disclosure agreements with complete IP assignment. All code repositories, patents, and documentation remain 100% your proprietary property from commit one.",
      },
      {
        title: "Experience with US regulated stacks (HIPAA, SOC 2, FinTech)",
        text: "We have architected healthcare platforms meeting strict HIPAA Business Associate standards, financial ledgers built to PCI-DSS Level 1 requirements, and cloud systems with SOC 2 audit readiness.",
      },
    ],
    localCompliance: [
      {
        title: "HIPAA & HITECH healthcare compliance",
        text: "Signed BAAs, immutable audit trails, AES-256 encrypted Protected Health Information (PHI), and role-based access controls for US healthcare providers.",
      },
      {
        title: "SOC 2 security controls",
        text: "Automated vulnerability scanning, least-privilege AWS IAM policies, encrypted CI/CD pipelines, and penetration testing support.",
      },
      {
        title: "CCPA / CPRA California data privacy",
        text: "Consumer data deletion APIs, opt-out workflows, and automated personal data mapping conforming to California and state privacy laws.",
      },
      {
        title: "FinTech & banking security (PCI-DSS)",
        text: "Tokenized payment gateways (Stripe, Plaid, Adyen) so raw credit card numbers and bank credentials never touch your core application databases.",
      },
    ],
    localIntegrations: [
      {
        title: "US payment & FinTech rails",
        text: "Direct integration with Stripe, Plaid, ACH transfers, Apple Pay, Google Pay, and modern card issuing APIs.",
      },
      {
        title: "US cloud datacenters",
        text: "Architected for AWS US-East (N. Virginia), US-West (Oregon), and Google Cloud Iowa with multi-region redundancy.",
      },
      {
        title: "Enterprise CRM & MarTech stacks",
        text: "Integrations with Salesforce, HubSpot, Segment, Mixpanel, and Zendesk for end-to-end data pipelines.",
      },
      {
        title: "Communication & messaging APIs",
        text: "Twilio voice/SMS, SendGrid email delivery, and Sendbird in-app chat systems for high-volume customer interaction.",
      },
    ],
    featuredServices: [
      "saas-and-mvp-development",
      "web-and-mobile-apps",
      "ai-agents-and-workflow-automation",
      "cloud-migration",
      "managed-devops",
    ],
    featuredIndustries: [
      "healthcare",
      "finance",
      "real-estate",
      "retail-and-ecommerce",
      "travel",
      "startups",
    ],
    featuredCaseStudies: [
      "browser-telehealth",
      "omnichannel-helpdesk",
      "legal-practice-suite",
      "trasys-ai",
    ],
    faqs: [
      {
        q: "How does Konsilience compare to hiring full-time US engineers or domestic agencies?",
        a: "Konsilience delivers senior-led engineering pods at offshore rates with no employment liabilities, so US companies can extend their runway while keeping senior engineering capacity.",
      },
      {
        q: "How do you manage communications across US timezones?",
        a: "We maintain dedicated US-shift pods providing 4 to 5 hours of synchronized daily overlap with New York (EST) and San Francisco (PST). Communication takes place inside your Slack, Linear, Jira, and GitHub just like an in-house team.",
      },
      {
        q: "Who owns the code, design assets, and intellectual property?",
        a: "You own the intellectual property, source code, commits, and assets from day one. All deliverables are governed by enforceable US non-disclosure agreements (NDAs) and IP assignment contracts.",
      },
      {
        q: "Do you have experience building software to HIPAA and SOC 2 requirements?",
        a: "Yes. We have built telehealth platforms, clinical communications tools, and financial ledgers to HIPAA, SOC 2 and PCI-DSS controls.",
      },
    ],
  },
  {
    slug: "uk",
    name: "United Kingdom",
    country: "United Kingdom",
    region: "Europe",
    h1: "Software & Mobile App Development Company for UK Businesses",
    eyebrow: "UK Technology Partner",
    tagline: "Digital products, web platforms, and mobile apps built for British startups and enterprises in London, Manchester, and across the UK.",
    metaTitle: "Software & App Development Outsourcing Partner in UK | Konsilience",
    metaDescription: "Software and mobile app development partner for UK businesses. Senior engineering pods, delivery built to UK GDPR, a 4.5h timezone difference, and offshore rates.",
    complianceBadge: "UK GDPR & FCA FinTech Ready",
    heroStats: [
      ["UK GDPR", "Built to its rules"],
      ["4.5 hours", "Timezone difference (BST vs IST)"],
      ["Lower cost", "vs London agencies"],
      ["Yours", "IP & GBP contracts"],
    ],
    whyOutsourceTitle: "Why British businesses partner with Konsilience India for digital engineering",
    whyOutsourceText: "London is a global fintech and enterprise hub, but local dev shop rates (£100–£180/hr) strain product budgets. With only a 4.5-hour timezone difference, UK companies and our India engineers share an entire afternoon working window.",
    outsourcingPoints: [
      {
        title: "4.5-hour timezone difference",
        text: "The UK (GMT/BST) is only 4.5 to 5.5 hours behind India (IST). Your London or UK team shares an entire afternoon working window with our engineers for live sprint planning, pair programming, and deployments.",
      },
      {
        title: "UK GDPR and Data Protection Act 2018",
        text: "Our software architectures implement strict data privacy safeguards, automated consent tracking, and localized European hosting complying with UK GDPR requirements.",
      },
      {
        title: "FCA open banking and FinTech standards",
        text: "Extensive experience interfacing with UK Open Banking APIs, TrueLayer, GoCardless, and Stripe UK for domestic payments and direct debit collection.",
      },
      {
        title: "Savings compared to central London rates",
        text: "Avoid inflated London overheads and recruitment fees while scaling engineering capacity with senior full-stack developers and AI practitioners.",
      },
    ],
    localCompliance: [
      {
        title: "UK General Data Protection Regulation (UK GDPR)",
        text: "Right-to-be-forgotten endpoints, encrypted personal data stores, and transparent data processing logs aligned with Information Commissioner's Office (ICO) guidelines.",
      },
      {
        title: "Financial Conduct Authority (FCA) security",
        text: "Cryptographic transaction audit trails and dual-control approval systems designed for UK FinTech and InsurTech platforms.",
      },
      {
        title: "EU & UK data residency (AWS London)",
        text: "Deployments hosted on AWS London (eu-west-2) or Azure UK South for regional compliance and sub-20ms latency.",
      },
      {
        title: "Strong customer authentication (SCA)",
        text: "Implementation of 3D Secure 2.0 and biometric authentication for compliant digital payments across the UK and Europe.",
      },
    ],
    localIntegrations: [
      {
        title: "UK payment & open banking rails",
        text: "Integration with GoCardless (Direct Debit), TrueLayer (Open Banking), Stripe UK, and BACS payment rails.",
      },
      {
        title: "UK cloud datacenters",
        text: "Hosted on AWS London (eu-west-2) and Microsoft Azure UK South (London) for low-latency national performance.",
      },
      {
        title: "Enterprise accounting & ERP systems",
        text: "Direct integration with Xero, Sage, QuickBooks UK, and custom corporate ERP backends.",
      },
      {
        title: "High-deliverability messaging",
        text: "Integration with localized SMS aggregators and WhatsApp Business Cloud API for UK customer notifications.",
      },
    ],
    featuredServices: [
      "saas-and-mvp-development",
      "web-and-mobile-apps",
      "cloud-migration",
      "managed-devops",
    ],
    featuredIndustries: [
      "finance",
      "real-estate",
      "travel",
      "retail-and-ecommerce",
      "healthcare",
      "logistics",
    ],
    featuredCaseStudies: [
      "legal-practice-suite",
      "omnichannel-helpdesk",
      "bus-operator-platform",
    ],
    faqs: [
      {
        q: "Why do UK companies outsource software development to India?",
        a: "Hiring senior developers in London or Manchester costs £75,000–£110,000+ base salary plus NI contributions and recruitment fees. Partnering with Konsilience gives UK businesses senior engineers at major cost savings, and a 4.5-hour timezone difference leaves the afternoon shared.",
      },
      {
        q: "How does the UK-India timezone difference work in practice?",
        a: "When UK teams start their day at 9:00 AM BST, it is 1:30 PM in India. This provides a guaranteed 4 to 5 hour daily overlap for agile standups, live Slack chats, and instant code reviews every single day.",
      },
      {
        q: "Are your applications compliant with UK GDPR regulations?",
        a: "Yes. We engineer every build to UK GDPR requirements, including automated data redaction, secure data encryption at rest and in transit, and hosting on AWS London (eu-west-2).",
      },
      {
        q: "Can we contract in British Pounds (GBP)?",
        a: "Yes. We provide clear, predictable billing in GBP with transparent milestone invoicing and zero currency conversion surprises.",
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    country: "Australia",
    region: "Asia-Pacific",
    h1: "Custom Software & App Development Partner in Australia",
    eyebrow: "Australia Technology Partner",
    tagline: "Scalable web applications, mobile platforms, and AI systems built for Australian startups and enterprises in Sydney, Melbourne, Brisbane, and Perth.",
    metaTitle: "Software & Mobile App Development Company for Australia | Konsilience",
    metaDescription: "Software and mobile app development partner for Australian companies. Daytime timezone overlap, delivery built to the Privacy Act, and offshore rates.",
    complianceBadge: "Australian Privacy Principles (APPs) Ready",
    heroStats: [
      ["Privacy Act", "Built to its rules"],
      ["4.5 hours", "Daytime timezone overlap"],
      ["Lower cost", "vs Sydney agencies"],
      ["100%", "AUD transparent contracts"],
    ],
    whyOutsourceTitle: "Why Australian businesses partner with Konsilience India for software delivery",
    whyOutsourceText: "Australian companies face severe domestic developer shortages and steep agency fees in Sydney and Melbourne ($140–$220 AUD/hr). Located just 4.5 to 5.5 hours behind Australian Eastern Standard Time (AEST), our India engineering pods work throughout the Australian business day.",
    outsourcingPoints: [
      {
        title: "Convenient daytime working overlap",
        text: "India (IST) is only 4.5 to 5.5 hours behind Sydney and Melbourne (AEST/AEDT). Your morning standups in Australia align with our early workday, so you work with us live for most of the day.",
      },
      {
        title: "Compliance with Australian Privacy Principles (APPs)",
        text: "We architect systems adhering to the Privacy Act 1988 and Australian Privacy Principles, with data sovereignty configurations on AWS Sydney.",
      },
      {
        title: "Australian payment rails & banking integrations",
        text: "Hands-on experience integrating PayID, BPAY, Stripe Australia, and local merchant payment processors for AUD payments.",
      },
      {
        title: "Engineering cost efficiency",
        text: "Scale from MVP to enterprise platform with senior full-stack developers at a fraction of domestic Australian recruitment and agency costs.",
      },
    ],
    localCompliance: [
      {
        title: "Australian Privacy Principles (APPs)",
        text: "Strict data privacy architectures conforming to APP guidelines regarding data collection, storage, and cross-border disclosure.",
      },
      {
        title: "Australian data sovereignty (AWS Sydney)",
        text: "Hosted in AWS Sydney (ap-southeast-2) or Azure Australia East for sovereign data retention and sub-30ms national response times.",
      },
      {
        title: "Essential Eight cybersecurity guidelines",
        text: "Application hardening principles aligned with the Australian Cyber Security Centre (ACSC) Essential Eight mitigation strategies.",
      },
      {
        title: "Consumer Data Right (CDR) ready",
        text: "Open API architectures compatible with Australian Consumer Data Right protocols for financial and utility data sharing.",
      },
    ],
    localIntegrations: [
      {
        title: "Australian payment systems",
        text: "Direct integration with PayID, BPAY, Stripe Australia, Tyro, and Square for AUD digital transactions.",
      },
      {
        title: "Cloud regions (Australia)",
        text: "Low-latency deployments on AWS Sydney and Google Cloud Sydney/Melbourne with high availability.",
      },
      {
        title: "Australian address & verification APIs",
        text: "Integration with G-NAF (Geocoded National Address File) and Australia Post APIs for validated address autocompletion.",
      },
      {
        title: "Local business management connectors",
        text: "Middleware connectors for MYOB, Xero Australia, and regional ERP databases.",
      },
    ],
    featuredServices: [
      "saas-and-mvp-development",
      "web-and-mobile-apps",
      "cloud-migration",
      "managed-devops",
    ],
    featuredIndustries: [
      "real-estate",
      "finance",
      "travel",
      "logistics",
      "healthcare",
      "retail-and-ecommerce",
    ],
    featuredCaseStudies: [
      "property-management-cloud",
      "bus-operator-platform",
      "omnichannel-helpdesk",
    ],
    faqs: [
      {
        q: "Why do Australian companies outsource software engineering to India?",
        a: "Australian senior developers command $130,000–$180,000+ AUD salaries plus superannuation and payroll taxes. Konsilience delivers senior agile pods at major cost savings, working during your business day.",
      },
      {
        q: "How does the Australia-India timezone overlap work?",
        a: "India is only 4.5 to 5.5 hours behind Sydney and Melbourne. When it is 1:00 PM in Sydney, it is 8:30 AM in India, so your afternoon overlaps with ours for standups, Slack, and releases.",
      },
      {
        q: "Are your platforms compliant with the Australian Privacy Act?",
        a: "Yes. We design systems adhering to the Australian Privacy Principles (APPs), with automated data encryption and hosting options on AWS Sydney (ap-southeast-2).",
      },
      {
        q: "Can we contract and pay in Australian Dollars (AUD)?",
        a: "Yes. We offer transparent contracts in AUD with predictable milestone billing and zero foreign exchange conversion fees.",
      },
    ],
  },
  {
    slug: "germany",
    name: "Germany & DACH",
    country: "Germany",
    region: "Europe",
    h1: "Software & App Development Outsourcing Partner in Germany & DACH",
    eyebrow: "Germany & DACH Technology Partner",
    tagline: "Industrial IoT platforms, enterprise cloud systems, and scalable mobile apps built for German, Austrian, and Swiss enterprises.",
    metaTitle: "Software & Mobile App Development Outsourcing in Germany | Konsilience",
    metaDescription: "Software and app development partner for German businesses. GDPR & EU AI Act compliance, clean code, ISO 27001 standards, and a strong cost advantage.",
    complianceBadge: "EU GDPR & EU AI Act Ready",
    heroStats: [
      ["EU GDPR", "Strict compliance"],
      ["ISO 27001", "Security architecture"],
      ["Clean code", "Test automation"],
      ["3.5h – 4.5h", "European timezone sync"],
    ],
    whyOutsourceTitle: "Why German & DACH enterprises outsource engineering to Konsilience India",
    whyOutsourceText: "Germany is celebrated for engineering precision, but face severe domestic shortages of modern cloud and AI developers. Konsilience provides German Mittelstand and tech startups with disciplined engineering teams that adhere to strict architectural standards, documentation, and European data privacy laws.",
    outsourcingPoints: [
      {
        title: "German engineering precision & clean architecture",
        text: "We follow Clean Code principles, automate unit, integration, and E2E tests, and use typed interfaces (TypeScript, Go, Java), as German engineering teams expect.",
      },
      {
        title: "EU GDPR & EU AI Act readiness",
        text: "Our systems are architected from the ground up to comply with GDPR, German Federal Data Protection Act (BDSG), and the emerging EU AI Act governance guidelines.",
      },
      {
        title: "Convenient 3.5 to 4.5 hour timezone overlap",
        text: "Germany (CET/CEST) is only 3.5 to 4.5 hours behind India (IST), so sprint reviews and planning calls fit into your working day.",
      },
      {
        title: "High-calibre cloud & IoT expertise",
        text: "Hands-on experience building telemetry, MQTT data ingestion pipelines, and industrial IoT monitoring systems for smart manufacturing and logistics.",
      },
    ],
    localCompliance: [
      {
        title: "EU General Data Protection Regulation (GDPR)",
        text: "Zero-knowledge encryption, explicit cookie and consent management, data minimization principles, and automated data portability endpoints.",
      },
      {
        title: "EU AI Act compliance frameworks",
        text: "Transparent model lineage, training data governance, and deterministic human-in-the-loop validation for enterprise AI deployments.",
      },
      {
        title: "German data sovereignty (AWS Frankfurt)",
        text: "Hosted on AWS Frankfurt (eu-central-1) or Azure Germany West Central for strict sovereign compliance and ultra-low latency.",
      },
      {
        title: "BSI IT-Grundschutz standards",
        text: "Security baselines and threat modeling aligned with German Federal Office for Information Security guidelines.",
      },
    ],
    localIntegrations: [
      {
        title: "European payment systems",
        text: "Integration with SEPA Direct Debit, Klarna, Sofort, Giropay, and Stripe Europe for EUR checkout.",
      },
      {
        title: "EU cloud datacenters",
        text: "High-availability deployment on AWS Frankfurt (eu-central-1) and Google Cloud Frankfurt.",
      },
      {
        title: "Industrial IoT & telematics protocols",
        text: "MQTT, OPC UA, and Modbus protocol connectors for smart industrial and fleet IoT hardware.",
      },
      {
        title: "Multilingual German & English UX",
        text: "Multilingual user interfaces with German localization and character encoding.",
      },
    ],
    featuredServices: [
      "saas-and-mvp-development",
      "cloud-migration",
      "web-and-mobile-apps",
      "legacy-modernization",
      "managed-devops",
    ],
    featuredIndustries: [
      "logistics",
      "aviation",
      "travel",
      "healthcare",
      "energy",
      "retail-and-ecommerce",
    ],
    featuredCaseStudies: [
      "bus-operator-platform",
      "omnichannel-helpdesk",
      "trasys-ai",
    ],
    faqs: [
      {
        q: "Why do German companies partner with software engineering studios in India?",
        a: "Germany faces a structural deficit of over 100,000 IT specialists, with local agency rates averaging €90–€150/hour. Partnering with Konsilience gives German companies access to senior software architects and full-stack engineers at major cost savings, with shared European timezone working hours and high English fluency.",
      },
      {
        q: "How do you build to EU GDPR requirements?",
        a: "We implement privacy-by-design architecture, including encrypted data at rest and in transit, strict access control, and complete deployment on AWS Frankfurt (eu-central-1). All client contracts include EU Standard Contractual Clauses (SCCs).",
      },
      {
        q: "What programming standards and documentation do you follow?",
        a: "We follow clean code conventions, automated test suites (unit, integration, E2E via Playwright), API documentation (OpenAPI/Swagger), and continuous code quality reviews via SonarQube.",
      },
      {
        q: "Can we contract and pay in Euros (EUR)?",
        a: "Yes. We offer transparent contracts in EUR with clear milestone-based invoicing and zero foreign currency complexity.",
      },
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia (KSA)",
    country: "Saudi Arabia",
    region: "Middle East / GCC",
    h1: "Custom Software & Mobile App Development in Saudi Arabia",
    eyebrow: "Saudi Arabia & GCC Digital Studio",
    tagline: "Enterprise platforms, sovereign cloud systems, and native mobile apps for organisations in Riyadh and Jeddah working toward Vision 2030.",
    metaTitle: "Software & Mobile App Development Company in Saudi Arabia | Konsilience",
    metaDescription: "Software and mobile app development partner in Saudi Arabia. ZATCA e-invoicing, Mada payments, Arabic RTL UX, and Vision 2030 digital solutions.",
    complianceBadge: "ZATCA e-Invoicing & NDMO Ready",
    heroStats: [
      ["Vision 2030", "Digital ready"],
      ["ZATCA", "Phase 2 e-Invoicing"],
      ["Arabic RTL", "Native UX"],
      ["2.5h", "Timezone alignment (AST vs IST)"],
    ],
    whyOutsourceTitle: "Why Saudi enterprises partner with Konsilience India for digital transformation",
    whyOutsourceText: "Saudi Arabia's Vision 2030 is pushing government, giga-projects, and private companies to digitise. Konsilience delivers agile software engineering pods that build platforms with in-Kingdom hosting, full Arabic localization and local regulatory compliance.",
    outsourcingPoints: [
      {
        title: "Convenient 2.5-hour timezone difference",
        text: "Riyadh (AST / UTC+3) is only 2.5 hours behind India (IST). Both teams share almost identical working hours for daily agile standups, live Slack chats, and instant production support.",
      },
      {
        title: "ZATCA phase 2 e-invoicing & compliance",
        text: "Hands-on experience implementing ZATCA (Zakat, Tax and Customs Authority) Phase 2 e-invoicing integration, XML invoice generation, and cryptographic stamps.",
      },
      {
        title: "Saudi payment gateway integration (Mada & STC Pay)",
        text: "Integration with Mada, STC Pay, Urpay, HyperPay, and Tap Payments for SAR payments.",
      },
      {
        title: "Arabic-first user experience & cultural nuance",
        text: "Complete Arabic right-to-left layout engineering, bilingual English/Arabic content switching, and regional UI patterns that Saudi users know.",
      },
    ],
    localCompliance: [
      {
        title: "Saudi Personal Data Protection Law (PDPL)",
        text: "Data architectures built to the National Data Management Office (NDMO) and Saudi PDPL standards, with strict local residency controls.",
      },
      {
        title: "ZATCA e-invoicing integration",
        text: "ZATCA-aligned cryptographic stamp generation, QR code encoding, and direct REST API reporting to ZATCA servers.",
      },
      {
        title: "Mada & SAMA regulatory standards",
        text: "Payment architectures conforming to Saudi Central Bank (SAMA) cyber security frameworks and card tokenization protocols.",
      },
      {
        title: "Sovereign in-Kingdom cloud hosting",
        text: "Deployments configured on Google Cloud Dammam and Oracle Cloud Riyadh for strict sovereign data residency compliance.",
      },
    ],
    localIntegrations: [
      {
        title: "Saudi payment systems",
        text: "Integration with Mada, STC Pay, Apple Pay, HyperPay, Tap, and Moyasar for domestic SAR checkout.",
      },
      {
        title: "Saudi cloud regions",
        text: "Low-latency hosting on Google Cloud Dammam (me-central2) and Microsoft Azure Saudi Arabia regions.",
      },
      {
        title: "National identity & logistics APIs",
        text: "Integration with Absher / Nafath verification workflows and Saudi Post (SPL) National Address lookup APIs.",
      },
      {
        title: "Regional communication services",
        text: "Integration with Unifonic and regional SMS gateways for instant OTP and transaction alerts.",
      },
    ],
    featuredServices: [
      "saas-and-mvp-development",
      "web-and-mobile-apps",
      "cloud-migration",
      "legacy-modernization",
    ],
    featuredIndustries: [
      "travel",
      "real-estate",
      "logistics",
      "finance",
      "retail-and-ecommerce",
      "food-delivery",
    ],
    featuredCaseStudies: [
      "bus-operator-platform",
      "property-management-cloud",
      "omnichannel-helpdesk",
    ],
    faqs: [
      {
        q: "What types of software do you develop for clients in Saudi Arabia?",
        a: "We engineer custom mobile apps (iOS & Android), multi-vendor marketplace platforms, enterprise ERP & CRM systems, booking engines, and AI customer support assistants designed specifically for the Saudi market.",
      },
      {
        q: "Do you support ZATCA Phase 2 e-invoicing compliance?",
        a: "Yes. We engineer automated ZATCA Phase 2 e-invoicing workflows, generating compliant UBL 2.1 XML invoices with cryptographic signatures, UUIDs, and automated API transmission to ZATCA servers.",
      },
      {
        q: "Can you build Arabic-first apps with Mada payment integration?",
        a: "Yes. We design native Arabic right-to-left (RTL) applications integrated with Mada, STC Pay, HyperPay, and Apple Pay for checkout in Saudi Riyals (SAR).",
      },
      {
        q: "How does your team coordinate with clients in Riyadh and Jeddah?",
        a: "Riyadh is only 2.5 hours behind India. Our engineering pods coordinate in real time during standard Saudi working hours via Slack, Microsoft Teams, and video standups.",
      },
    ],
  },
];
