export type ServiceFaq = { q: string; a: string };

export type ServiceDetailData = {
  heroStats: [string, string][];
  offeringsDescriptions?: Record<string, string>;
  faqs: ServiceFaq[];
  deliverables?: { title: string; text: string }[];
};

// Per-service metadata overrides, keyed by slug. Used to separate a service page from an adjacent
// /ai/* solution page that targets the same terms (cannibalization fix). The agentic-ai concept
// lives at /ai/agentic-ai; this service page owns the "AI workflow automation" engagement intent.
export const serviceMeta: Record<string, { title: string; description: string }> = {
  "ai-agents-and-workflow-automation": {
    title: "AI Workflow Automation Services",
    description:
      "We build AI agents that automate multi-step work across your tools, with human-in-the-loop controls and audit trails. Scoped to your workflows by senior engineers.",
  },
  // Separate from the Trasys AI product page (/trasys): that is our observability platform; this
  // service page owns the done-for-you "AI reliability engineering" intent (instrumenting your AI).
  "ai-reliability-and-observability": {
    title: "AI Reliability Engineering Services",
    description:
      "Done-for-you tracing, evaluation, cost control and alerting for your production AI. Senior engineers instrument your stack, often on our Trasys AI platform.",
  },
};

// Unique hero intro per service, keyed by slug. Replaces the single boilerplate sentence that
// used to render identically on every /services/* page (duplicate-content fix). Each keeps a
// senior-team / measurable-outcome claim, phrased differently and grounded in that service's work.
export const serviceIntros: Record<string, string> = {
  "ai-agents-and-workflow-automation":
    "Hand the repetitive, multi-step work that eats your team's week to AI agents that act across your real tools. Our senior engineers scope each workflow with you, keep a person in charge of the decisions that matter, and ship automation you can measure.",
  "rag-and-knowledge-assistants":
    "Turn your scattered documents, tickets and wikis into an assistant that answers in seconds and cites its sources. We design the retrieval, tune it on your own content, and prove the answers are accurate before anyone relies on them.",
  "ai-reliability-and-observability":
    "AI features behave differently in production than in a demo, and most teams are flying blind. We instrument tracing, evaluation and cost controls so you can see every model call, catch regressions early, and keep spend predictable.",
  "ai-compliance-engineering":
    "Shipping AI shouldn't mean crossing your fingers on privacy and policy. We build the guardrails, data controls and audit trails that keep each AI feature inside your legal and regulatory limits, documented the way auditors and customers expect.",
  "cloud-migration":
    "Moving to AWS, Azure or Google Cloud is only worth it if nothing breaks on the way. Our engineers plan the cutover workload by workload, rehearse every step with a rollback ready, and leave you on a cloud that is cheaper to run and easier to scale.",
  "ci-cd-and-infrastructure-as-code":
    "Manual deploys and hand-built servers are where releases go to stall. We wire up pipelines and version your infrastructure as code, so a commit reaches production the same way every time and a rollback is routine rather than an emergency.",
  "cloud-cost-optimization":
    "Most cloud bills carry a fifth to two-fifths of waste nobody has had time to chase. We audit yours line by line, right-size what is oversized, and put spend in front of the teams that create it so the savings actually stick.",
  "observability-and-sre":
    "The goal isn't more dashboards, it's knowing a problem is coming before your customers do. We bring your metrics, logs and traces together, set reliability targets with the business, and build on-call that points straight at the cause.",
  "managed-devops":
    "Not every team needs to hire a full platform group to ship reliably. Our senior DevOps engineers run your pipelines, infrastructure and releases on retainer, with agreed response times and a monthly report you can hand to leadership.",
  "application-security-audit":
    "You can't fix the weaknesses you can't see. Our engineers review your code, configuration and architecture the way an attacker would, then hand you findings ranked by real risk with clear, retested fixes.",
  "penetration-testing":
    "A real test is the only honest answer to \u201care we secure?\u201d. We run authorized attacks against your web apps, APIs, mobile apps and cloud, then give you reproducible findings, severity ratings, and a retest once the fixes land.",
  "compliance-readiness":
    "SOC 2, ISO 27001 and GDPR are won in the months before the audit, not the week of it. We close the gaps, write policies your team will actually follow, and collect evidence continuously, so the auditor's questions already have answers.",
  "managed-security-monitoring":
    "An alert nobody triages is the same as no alert at all. We bring your cloud, application and identity logs into one place, tune detection to your environment, and have security engineers investigate what matters so real threats stand out from the noise.",
  "saas-and-mvp-development":
    "The fastest way to learn whether an idea works is to put a real product in front of users. We take you from scope to a launched MVP with a working demo every week, then grow it into a multi-tenant SaaS that holds up as customers arrive.",
  "backend-and-api-development":
    "The backend is what everything else depends on, so it has to stay fast and predictable as usage climbs. We design APIs with clear contracts, databases built for your real traffic, and integrations that retry and recover instead of silently failing.",
  "legacy-modernization":
    "A rewrite that stops the business is a cure worse than the disease. We re-platform and refactor ageing systems in stages, keeping the application live throughout, and migrate your data with verified, zero-loss cutovers.",
  "web-and-mobile-apps":
    "Design and engineering work best when one team owns both. We research, prototype and build your web platform and your iOS and Android apps together, from a shared design system through to store release and QA.",
  "website-and-seo-audit":
    "Before spending on SEO, it's worth knowing exactly what is holding the site back. We check your technical foundations, speed and content gaps page by page, and hand you a plan ranked by impact and effort, ready for a developer to act on.",
  "seo-and-local-seo":
    "Ranking only pays off when it reaches the people ready to buy, nationally and in the places you serve. We fix the technical foundations, win the map pack, and structure content so answer engines can cite it, all tracked against the searches that bring customers.",
  "performance-marketing":
    "Paid media is only as good as the cost per lead it returns. We build search and social campaigns around buyer intent, test creative continuously, and run tracking you can trust, so budget flows to what actually converts.",
  "content-and-social-media":
    "Content earns trust long before it earns a lead. We choose topics from what your buyers actually search for and ask about, then write articles, case studies and posts for readers first, in a voice that sounds like the people behind your company.",
  "ai-marketing-automation":
    "Leads go cold while people sleep, and manual follow-up never keeps pace. We use AI and automation to capture, qualify and follow up around the clock, with a human editor in control of anything that goes out in your name.",
};

// Unique hero stats per service, keyed by slug, for services without a full serviceData entry.
// Replaces the single default set (Senior / 100% / Weekly / 24h) that used to render identically
// on every templated /services/* page. Capability and process facts only — no invented metrics.
export const serviceHeroStats: Record<string, [string, string][]> = {
  "ai-agents-and-workflow-automation": [
    ["Human-in-loop", "Controls on every agent"],
    ["Your tools", "CRM, ERP & internal APIs"],
    ["End-to-end", "Multi-step tasks"],
    ["Scoped", "Permissions & audit trails"],
  ],
  "rag-and-knowledge-assistants": [
    ["Cited", "Answers with sources"],
    ["Your data", "Docs, tickets & wikis"],
    ["Hybrid search", "Retrieval + re-ranking"],
    ["Evaluated", "Accuracy scored pre-release"],
  ],
  "ai-reliability-and-observability": [
    ["Full trace", "Every model & tool call"],
    ["Per-feature", "Token & cost tracking"],
    ["On change", "Automated evaluations"],
    ["Real-time", "Loop & incident alerts"],
  ],
  "ai-compliance-engineering": [
    ["Pre-build", "Risk assessment"],
    ["PII-safe", "Redaction & residency"],
    ["Guardrails", "Input & output filters"],
    ["Audit-ready", "Logged decisions"],
  ],
  "ci-cd-and-infrastructure-as-code": [
    ["Commit to prod", "No manual steps"],
    ["As code", "Terraform-defined infra"],
    ["Containerized", "Docker & Kubernetes"],
    ["Routine", "Blue-green & canary rollbacks"],
  ],
  "cloud-cost-optimization": [
    ["Line-by-line", "Bill audit"],
    ["Right-sized", "Compute & storage"],
    ["Committed", "Savings plans"],
    ["Visible", "Spend by team & service"],
  ],
  "observability-and-sre": [
    ["One view", "Metrics, logs & traces"],
    ["SLOs", "Error budgets tracked"],
    ["Actionable", "Alerts with runbooks"],
    ["Blameless", "Incident reviews"],
  ],
  "managed-devops": [
    ["On retainer", "Senior DevOps team"],
    ["Scheduled", "Patching & backups"],
    ["Agreed", "Response-time SLAs"],
    ["Monthly", "Uptime & cost report"],
  ],
  "application-security-audit": [
    ["Code to arch", "Full review"],
    ["Manual + tools", "Secure code review"],
    ["Ranked", "Findings by real risk"],
    ["Retested", "After every fix"],
  ],
  "penetration-testing": [
    ["Authorized", "Attack simulation"],
    ["Web to cloud", "Apps, APIs & network"],
    ["Severity-rated", "Reproducible findings"],
    ["Retest", "Once fixes land"],
  ],
  "compliance-readiness": [
    ["SOC 2 · ISO · GDPR", "Audit-ready"],
    ["Gap-mapped", "Controls vs standard"],
    ["Policies", "Your team will follow"],
    ["Continuous", "Evidence collection"],
  ],
  "managed-security-monitoring": [
    ["One place", "Cloud, app & identity logs"],
    ["Tuned", "Detection to your environment"],
    ["Triaged", "By security engineers"],
    ["Monthly", "Security report"],
  ],
  "backend-and-api-development": [
    ["Clear contracts", "REST & GraphQL"],
    ["Built for load", "Schemas & indexes"],
    ["Resilient", "Retries & monitoring"],
    ["Scales", "Caching & queues"],
  ],
  "web-and-mobile-apps": [
    ["One team", "Design + engineering"],
    ["Web + native", "iOS & Android"],
    ["Design system", "Engineers build from"],
    ["Shipped", "QA & store release"],
  ],
  "website-and-seo-audit": [
    ["Page by page", "Technical crawl"],
    ["Core Web Vitals", "Speed diagnosed"],
    ["Keyword gaps", "Searches you miss"],
    ["Ranked", "Plan by impact & effort"],
  ],
  "content-and-social-media": [
    ["Search-led", "Topics from real queries"],
    ["Readers first", "Articles & case studies"],
    ["Steady", "Social calendar"],
    ["Your voice", "Founder & brand"],
  ],
  "ai-marketing-automation": [
    ["24/7", "Capture & qualify leads"],
    ["Triggered", "Email & WhatsApp journeys"],
    ["No manual entry", "CRM automation"],
    ["Human-edited", "AI content workflows"],
  ],
};

export const serviceData: Record<string, ServiceDetailData> = {
  "saas-and-mvp-development": {
    heroStats: [
      ["Bespoke Code", "Clean Architecture"],
      ["Code reviews", "& Strict CI/CD Gates"],
      ["8–14 wks", "MVP Production Launch"],
      ["Yours", "Source code & IP"],
    ],
    faqs: [
      {
        q: "How do you structure bespoke software development projects?",
        a: "We work in agile two-week sprints with weekly working demos. We start with a technical discovery phase to define data models, API contracts, and non-functional requirements.",
      },
      {
        q: "Who owns the intellectual property and source code?",
        a: "You retain ownership of your source code, architecture documentation, database schemas, and intellectual property, assigned on delivery.",
      },
      {
        q: "How do you guarantee architectural scalability?",
        a: "We apply domain-driven design (DDD), asynchronous messaging with Kafka/RabbitMQ, and stateless container architectures capable of scaling horizontally.",
      },
      {
        q: "Can you work alongside our existing in-house developers?",
        a: "Yes. Our senior engineers frequently embed within client squads, pairing on complex features, establishing coding standards, and transferring domain knowledge.",
      },
    ],
  },
  "legacy-modernization": {
    heroStats: [
      ["Zero Downtime", "Strangler Fig Pattern"],
      ["CDC", "Change Data Capture Sync"],
      ["Microservices", "Domain-Driven Design"],
      ["Cloud Native", "Elastic Auto-Scaling"],
    ],
    faqs: [
      {
        q: "How do you modernize legacy systems without risking business downtime?",
        a: "We employ the Strangler Fig pattern: deploying an API gateway in front of the monolith and carving out microservices incrementally while the legacy application remains fully operational.",
      },
      {
        q: "How do you prevent data corruption during the migration phase?",
        a: "We use Change Data Capture (CDC) via Kafka or AWS Kinesis to stream database changes asynchronously between old and new stores with sub-second synchronization.",
      },
      {
        q: "What if our legacy codebase has minimal documentation and no tests?",
        a: "We reverse-engineer business logic through traffic shadowing, log analysis, and automated contract testing before refactoring code paths.",
      },
      {
        q: "How long does a legacy modernization engagement typically take?",
        a: "Initial domain extraction typically ships within 8 to 12 weeks, followed by phased iterative migrations over 6 to 18 months depending on estate complexity.",
      },
    ],
  },
  "cloud-migration": {
    heroStats: [
      ["Multi-Cloud", "AWS, GCP & Azure"],
      ["Well-Architected", "Framework Audits"],
      ["Zero Trust", "Identity Architecture"],
      ["30%+ Cost", "Reduction Guarantee"],
    ],
    faqs: [
      {
        q: "Which cloud provider is best suited for our application?",
        a: "We evaluate your workloads against cloud pricing, regional latency, compliance needs, and managed service ecosystems (AWS for depth, GCP for AI/data, Azure for enterprise Microsoft integration).",
      },
      {
        q: "How do you execute cloud migration without data loss?",
        a: "We use staged cutovers with continuous database replication, rehearsed dress rehearsals, and DNS cutovers with immediate fallback capabilities.",
      },
      {
        q: "What is your approach to serverless architectures?",
        a: "We leverage event-driven serverless architectures (AWS Lambda, Cloudflare Workers) for asynchronous processing, webhooks, and bursty workloads to reduce idle compute costs.",
      },
      {
        q: "Do you provide 24/7 cloud infrastructure management?",
        a: "Yes. We offer continuous monitoring, automated security vulnerability patching, backup verifications, and incident response SLAs.",
      },
    ],
  },
  "seo-and-local-seo": {
    heroStats: [
      ["Organic growth", "Target-keyword SERPs"],
      ["SEO + GEO", "Organic & AI-search visibility"],
      ["100%", "White-Hat Schema Architecture"],
      ["GEO Ready", "AI & Perplexity Ingestion"],
    ],
    deliverables: [
      { title: "Technical & Core Web Vitals Audits", text: "Deep crawl diagnosis covering indexation, crawl budget, JS hydration, and speed metrics." },
      { title: "Programmatic SEO Architecture", text: "Database-driven landing pages capturing thousands of long-tail high-intent queries." },
      { title: "Generative Engine Optimization (GEO)", text: "Optimizing content hierarchy and citations for ChatGPT, Perplexity, and Google AI Overviews." },
      { title: "Editorial Backlink Building", text: "Authoritative, white-hat digital PR and high-domain citation acquisition." },
    ],
    faqs: [
      {
        q: "How soon can we expect organic search ranking improvements?",
        a: "Technical fixes and on-page optimizations typically show indexation and crawl uplifts in 4 to 8 weeks. Competitive keyword movements and substantial organic revenue growth compound predictably between months 3 and 6.",
      },
      {
        q: "How do you optimize websites for AI search engines like ChatGPT and Perplexity?",
        a: "We implement Generative Engine Optimization (GEO): structuring content with direct factual answer syntax, JSON-LD knowledge graphs, entity relationships, and authoritative citations that LLMs ingest reliably.",
      },
      {
        q: "Do you specialize in programmatic SEO for SaaS and marketplaces?",
        a: "Yes. We engineer dynamic page generation engines that produce thousands of indexed, fast-loading, unique comparison and localized landing pages without duplicate content penalties.",
      },
      {
        q: "What is your approach to backlink acquisition?",
        a: "We strictly adhere to white-hat editorial outreach, digital PR, proprietary research asset publication, and industry contributor placements. We never engage in PBNs or link farms.",
      },
    ],
  },
  "performance-marketing": {
    heroStats: [
      ["ROAS-led", "Paid campaigns"],
      ["ROI-led", "Paid media management"],
      ["Lower", "CPA & CAC focus"],
      ["Omnichannel", "Google, Meta & LinkedIn"],
    ],
    deliverables: [
      { title: "Cross-Platform Campaign Architecture", text: "Segmented funnels across Google Search, Performance Max, YouTube, Meta, and LinkedIn." },
      { title: "High-Converting Creative Sprints", text: "Ad copy, motion graphics, and video variations continuously tested against benchmarks." },
      { title: "Server-Side Conversion Tracking", text: "First-party CAPI and server-side GA4 pipelines that bypass cookie loss and ad blockers." },
      { title: "Bid Automation & Budget Allocation", text: "Algorithmic bidding rules tuned for customer acquisition cost (CAC) and customer lifetime value (LTV)." },
    ],
    faqs: [
      {
        q: "Which ad networks do you specialize in managing?",
        a: "We manage Google Ads (Search, Performance Max, Display, YouTube), Meta Ads (Facebook & Instagram), LinkedIn B2B ABM campaigns, and specialized networks like TikTok and Reddit Ads.",
      },
      {
        q: "How do you solve conversion tracking degradation caused by iOS privacy updates?",
        a: "We implement server-side conversion tracking using Meta Conversions API (CAPI), Google Enhanced Conversions, and first-party data pipelines to recover attribution lost to iOS privacy updates and ad blockers.",
      },
      {
        q: "What is your methodology for testing new creative assets?",
        a: "We deploy weekly creative sprints testing hook variations, visual styles, and copy angles using rapid multivariate cohorts to eliminate ad fatigue.",
      },
      {
        q: "Do we maintain direct ownership of our ad accounts and billing?",
        a: "Yes. You maintain administrative ownership of all ad platforms, billing accounts, pixels, and historic conversion data at all times.",
      },
    ],
  },
};

