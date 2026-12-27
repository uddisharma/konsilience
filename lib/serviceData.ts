export type ServiceFaq = { q: string; a: string };

export type ServiceDetailData = {
  heroStats?: [string, string][]; // falls back to serviceHeroStats[slug]
  offeringsDescriptions?: Record<string, string>;
  faqs: ServiceFaq[];
  deliverables?: { title: string; text: string }[];
  /** Short "who this suits" paragraph, shown above `receive`. */
  whoItSuits?: string;
  /** What the client gets, shown as the "Who it suits, and what you receive" section. */
  receive?: { title: string; text: string }[];
};

// Per-service metadata overrides, keyed by slug. Used to separate a service page from an adjacent
// /ai/* solution page that targets the same terms (cannibalization fix). The agentic-ai concept
// lives at /ai/agentic-ai; this service page owns the "AI workflow automation" engagement intent.
export const serviceMeta: Record<string, { title: string; description: string }> = {
  // The former /ai landing page (301 to this page since 2026-12-27): it keeps that page's title and description.
  "ai-solutions": {
    title: "Enterprise AI & Agentic Solutions",
    description: "Agentic AI systems, custom LLM fine-tuning, RAG architecture and production copilots, built by Konsilience with guardrails, evals and monitoring.",
  },
  "ai-agents-and-workflow-automation": {
    title: "AI Workflow Automation Services",
    description:
      "We build AI agents that automate multi-step work across your tools, with human-in-the-loop controls and audit trails, scoped by senior engineers.",
  },
  // Separate from the Trasys AI product page (/trasys): that is our observability platform; this
  // service page owns the done-for-you "AI reliability engineering" intent (instrumenting your AI).
  "managed-devops": {
    title: "Managed DevOps Services on Retainer",
    description:
      "A senior DevOps team runs your pipelines, infrastructure and releases on retainer, with agreed response times and a monthly report. Get a free quote.",
  },
  "observability-and-sre": {
    title: "Observability & SRE Services: SLOs and On-Call",
    description:
      "Bring metrics, logs and traces together, set reliability targets with the business and get alerts that point to the cause. Talk to our senior team.",
  },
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
  "ai-solutions":
    "We design, build and ship agents, copilots and multimodal features and test them with your users and data. Every system goes live with guardrails, evals and monitoring from our own Trasys AI.",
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
    "Most cloud bills carry a fifth to two-fifths of waste nobody has had time to chase. We audit yours line by line, right-size what is oversized, and put spend in front of the teams that create it so the savings stick.",
  "observability-and-sre":
    "The goal isn't more dashboards, it's knowing a problem is coming before your customers do. We bring your metrics, logs and traces together, set reliability targets with the business, and build on-call that points straight at the cause.",
  "managed-devops":
    "Not every team needs to hire a full platform group to ship reliably. Our senior DevOps engineers run your pipelines, infrastructure and releases on retainer, with agreed response times and a monthly report you can hand to leadership.",
  "application-security-audit":
    "You can't fix the weaknesses you can't see. Our engineers review your code, configuration and architecture the way an attacker would, then hand you findings ranked by real risk with clear, retested fixes.",
  "penetration-testing":
    "The way to find out if you are secure is to test it. We run authorized attacks against your web apps, APIs, mobile apps and cloud, then give you reproducible findings, severity ratings, and a retest once the fixes land.",
  "compliance-readiness":
    "SOC 2, ISO 27001 and GDPR are won in the months before the audit, not the week of it. We close the gaps, write policies your team will follow, and collect evidence continuously, so the auditor's questions already have answers.",
  "managed-security-monitoring":
    "An alert nobody triages is the same as no alert at all. We bring your cloud, application and identity logs into one place, tune detection to your environment, and have security engineers investigate what matters so real threats stand out from the noise.",
  "saas-and-mvp-development":
    "The fastest way to learn whether an idea works is to put a real product in front of users. We take you from scope to a launched MVP with a working demo every week, then grow it into a multi-tenant SaaS that holds up as customers arrive.",
  "backend-and-api-development":
    "The backend is what everything else depends on, so it has to stay fast and predictable as usage climbs. We design APIs with clear contracts, databases built for your real traffic, and integrations that retry and recover instead of silently failing.",
  "legacy-modernization":
    "A rewrite should not stop the business. We re-platform and refactor ageing systems in stages, keeping the application live throughout, and migrate your data with verified, zero-loss cutovers.",
  "web-and-mobile-apps":
    "Design and engineering work best when one team owns both. We research, prototype and build your web platform and your iOS and Android apps together, from a shared design system through to store release and QA.",
  "website-and-seo-audit":
    "Before spending on SEO, it's worth knowing exactly what is holding the site back. We check your technical foundations, speed and content gaps page by page, and hand you a plan ranked by impact and effort, ready for a developer to act on.",
  "seo-and-local-seo":
    "Ranking only pays off when it reaches the people ready to buy, nationally and in the places you serve. We fix the technical foundations, win the map pack, and structure content so answer engines can cite it, all tracked against the searches that bring customers.",
  "performance-marketing":
    "Paid media is only as good as the cost per lead it returns. We build search and social campaigns around buyer intent, test creative continuously, and run tracking you can trust, so budget flows to what converts.",
  "content-and-social-media":
    "Content earns trust long before it earns a lead. We choose topics from what your buyers search for and ask about, then write articles, case studies and posts for readers first, in a voice that sounds like the people behind your company.",
  "ai-marketing-automation":
    "Leads go cold while people sleep, and manual follow-up never keeps pace. We use AI and automation to capture, qualify and follow up around the clock, with a human editor in control of anything that goes out in your name.",
};

// Unique hero stats per service, keyed by slug, for services without a full serviceData entry.
// Replaces the single default set (Senior / 100% / Weekly / 24h) that used to render identically
// on every templated /services/* page. Capability and process facts only — no invented metrics.
export const serviceHeroStats: Record<string, [string, string][]> = {
  "ai-solutions": [
    ["AI-first", "Every project"],
    ["4–6 wks", "Typical proof of concept"],
    ["Model-agnostic", "OpenAI · Claude · Gemini"],
    ["Evals", "Before every launch"],
  ],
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
    ["Reliable", "Retries & monitoring"],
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
  "ai-agents-and-workflow-automation": {
    whoItSuits:
      "This suits teams whose people spend much of the week on repetitive, multi-step work across several tools: copying between a CRM and a helpdesk, chasing approvals, preparing the same report. We pick the steps an agent can take over safely and keep a person in charge of the decisions that matter.",
    receive: [
      { title: "A map of the workflows worth automating", text: "The manual steps in a process, and which ones an agent can safely take over." },
      { title: "Custom agents", text: "Agents that plan, call your tools and APIs, and finish multi-step tasks end to end." },
      { title: "Integrations with scoped permissions", text: "Connections to your CRM, helpdesk, ERP and internal APIs, with each agent given only the access it needs." },
      { title: "Human-in-the-loop controls", text: "Approval steps, spend limits and audit trails so people stay in charge." },
    ],
    faqs: [
      {
        q: "What is an AI agent, and how is it different from a chatbot?",
        a: "A chatbot answers questions in a conversation. An agent is given a goal, plans the steps, calls your tools and APIs, and carries the task through to the end, so it does work rather than only giving replies.",
      },
      {
        q: "Which tasks are safe to hand to an agent?",
        a: "Repetitive, multi-step work with clear rules, where a mistake is easy to catch and undo. We start with workflow discovery to map the steps and pick the ones an agent can take over safely, and leave judgement calls with your people.",
      },
      {
        q: "How do people stay in control?",
        a: "Through approval steps for the decisions that matter, spend limits, and audit trails that record what the agent did. The agent works inside the permissions you set.",
      },
      {
        q: "Which tools and models do you use?",
        a: "OpenAI and Claude models, with LangGraph and n8n for orchestration, and Python and PostgreSQL underneath. We choose per workflow and agree it in scoping.",
      },
      {
        q: "How do we know the automation is working?",
        a: "We agree what to measure before building, such as time saved or tasks completed, and report against it.",
      },
      {
        q: "Who owns the AI Agents & Workflow Automation work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your AI Agents & Workflow Automation engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on AI Agents & Workflow Automation?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the AI Agents & Workflow Automation work with documentation your team can run with.",
      },
    ],
  },
  "ai-reliability-and-observability": {
    whoItSuits:
      "This suits teams with AI features already in production who can't easily answer what a model call cost, why an answer was wrong, or whether last week's prompt change made things better or worse.",
    receive: [
      { title: "Tracing for every request", text: "Each model call, tool call and retrieval step in one trace." },
      { title: "Automated evaluation", text: "Checks that score outputs on every change to prompts, models or data." },
      { title: "Cost and token monitoring", text: "Spend per user, feature and model, with alerts before budgets are exceeded." },
      { title: "Alerts for loops and incidents", text: "Runaway agents, failures and latency spikes routed to the right person." },
    ],
    faqs: [
      {
        q: "How is observability for AI different from ordinary monitoring?",
        a: "Ordinary monitoring tells you a service is up and how fast it is. An AI feature can be up, fast and still wrong, so you also need to see what the model was asked, what it retrieved, which tools it called and how good the output was.",
      },
      {
        q: "What is an evaluation pipeline?",
        a: "A set of automated checks that score a model's outputs against test cases each time a prompt, model or data source changes, so a regression shows up before your users see it.",
      },
      {
        q: "How do you keep AI costs under control?",
        a: "By tracking token spend per user, feature and model, and alerting before a budget is exceeded, so cost is visible while there is still time to act.",
      },
      {
        q: "What is a runaway agent loop?",
        a: "An agent that keeps calling tools or models without finishing, burning cost and time. We detect it and route an alert to the right person.",
      },
      {
        q: "Do we have to use Trasys AI?",
        a: "No. We work with Trasys AI, OpenTelemetry and Grafana, among others. Trasys AI is our own observability platform; if you prefer other tooling, we agree that in scoping.",
      },
      {
        q: "Who owns the AI Reliability & Observability work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your AI Reliability & Observability engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on AI Reliability & Observability?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the AI Reliability & Observability work with documentation your team can run with.",
      },
    ],
  },
  "rag-and-knowledge-assistants": {
    whoItSuits:
      "This suits teams whose answers live in scattered documents, tickets and wikis, and whose staff or customers lose time searching for them. The assistant answers from your own content and cites its sources, so people can check.",
    receive: [
      { title: "A knowledge base pipeline", text: "Your documents, tickets and wikis cleaned, split into passages and indexed." },
      { title: "A tuned retrieval pipeline", text: "Hybrid search, re-ranking and access rules tuned to return the right passage." },
      { title: "Assistants where your people already work", text: "Chat and search for staff or customers, embedded in the tools they use." },
      { title: "Answer quality tests", text: "Test sets and scoring that measure accuracy and catch regressions before release." },
    ],
    faqs: [
      {
        q: "What is RAG?",
        a: "Retrieval-augmented generation. Instead of relying only on what a model was trained on, the assistant first searches your own documents, then writes its answer from the passages it found, so it can cite where the answer came from.",
      },
      {
        q: "Why not just paste our documents into a chatbot?",
        a: "Pasting works for a handful of files. Beyond that you need a pipeline that cleans and indexes content, finds the right passages and respects who is allowed to see what. That is what the retrieval pipeline does.",
      },
      {
        q: "How do you stop it making things up?",
        a: "By having it answer from retrieved passages and cite them, and by testing it: we build test sets and scoring that measure accuracy and catch regressions before release. No assistant is perfect, which is why the citations let people check.",
      },
      {
        q: "Can different people see different documents?",
        a: "Yes. The retrieval pipeline applies access rules, so an assistant only retrieves what the person asking is allowed to see.",
      },
      {
        q: "Which tools do you use?",
        a: "LlamaIndex, pgvector, Pinecone and Elasticsearch for retrieval, with OpenAI or Claude models. We choose per project and agree it in scoping.",
      },
      {
        q: "Who owns the RAG & Knowledge Assistants work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your RAG & Knowledge Assistants engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on RAG & Knowledge Assistants?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the RAG & Knowledge Assistants work with documentation your team can run with.",
      },
    ],
  },
  "ai-compliance-engineering": {
    whoItSuits:
      "This suits teams about to launch an AI feature that touches personal data or a regulated process, and teams asked by customers or auditors how their AI is controlled. We build the controls and the documentation. Whether they meet a particular rule is for your legal team to confirm.",
    receive: [
      { title: "An AI risk assessment", text: "Each AI use case reviewed for data, privacy and regulatory risk before it is built." },
      { title: "Data privacy and PII controls", text: "Redaction, data residency and retention rules applied before data reaches a model." },
      { title: "Guardrails and policy enforcement", text: "Input and output filters that block unsafe, off-policy or out-of-scope responses." },
      { title: "Audit trails and documentation", text: "Logged decisions and model documentation ready for auditors and customers." },
    ],
    faqs: [
      {
        q: "Does this make our AI compliant?",
        a: "No tool or control makes a system compliant by itself. We build the controls and documentation, and your legal or compliance team confirms whether they meet the rule that applies to you.",
      },
      {
        q: "What is PII redaction, and why does it happen before the model?",
        a: "PII is personally identifiable information. Redaction removes or masks it so personal data never reaches a model that shouldn't see it. Doing it first means the protection doesn't depend on how the model behaves.",
      },
      {
        q: "What are guardrails?",
        a: "Filters on what goes into a model and what comes out. They block unsafe, off-policy or out-of-scope responses before they reach a user.",
      },
      {
        q: "What do auditors and customers usually ask to see?",
        a: "Typically what data the system uses, what controls apply to it, and a record of what it decided. Audit trails and model documentation are built to answer those questions.",
      },
      {
        q: "Which tools do you use?",
        a: "Guardrails and Presidio for filtering and redaction, OpenTelemetry for logging, and AWS Bedrock or Azure OpenAI as model platforms. We agree the setup in scoping.",
      },
      {
        q: "Who owns the AI Compliance Engineering work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your AI Compliance Engineering engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on AI Compliance Engineering?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the AI Compliance Engineering work with documentation your team can run with.",
      },
    ],
  },
  "ai-marketing-automation": {
    whoItSuits:
      "This suits teams that get leads at all hours but follow up slowly, and teams whose CRM is only as current as the last person who updated it. A human editor stays in control of anything that goes out in your name.",
    receive: [
      { title: "Lead capture and qualification", text: "Chat and forms that qualify leads and book meetings automatically." },
      { title: "Email and WhatsApp journeys", text: "Follow-ups triggered by what each lead does." },
      { title: "CRM automation", text: "Leads routed, scored and updated in your CRM without manual entry." },
      { title: "AI content workflows", text: "Drafting and repurposing workflows that keep a human editor in control." },
    ],
    faqs: [
      {
        q: "What can be automated, and what should stay human?",
        a: "Capturing, qualifying, routing and following up can be automated. Anything that goes out in your name stays under a human editor's control.",
      },
      {
        q: "How does lead qualification work?",
        a: "Chat and forms ask the questions your sales team would ask, score the answers and book a meeting when a lead fits, so people spend their time on leads that are ready to talk.",
      },
      {
        q: "Do automated WhatsApp and email messages need consent?",
        a: "Journeys should only message people who have agreed to receive them, and WhatsApp Business has its own opt-in rules, so we agree the rules for your case in scoping.",
      },
      {
        q: "Which CRMs and tools do you work with?",
        a: "HubSpot and Zoho CRM, with n8n or Zapier for automation, OpenAI for drafting and the WhatsApp Business API. If you use another CRM, we agree in scoping what fits.",
      },
      {
        q: "Will AI-written content sound like us?",
        a: "The workflows draft and repurpose, and a human editor keeps control of what is published, so the final voice is yours.",
      },
      {
        q: "Who owns the AI Marketing Automation work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your AI Marketing Automation engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on AI Marketing Automation?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the AI Marketing Automation work with documentation your team can run with.",
      },
    ],
  },
  "backend-and-api-development": {
    whoItSuits:
      "This suits products whose backend has become the bottleneck: slow queries, fragile integrations, or an API other teams are afraid to change. We design for your real traffic, not an average.",
    receive: [
      { title: "Documented APIs", text: "REST or GraphQL APIs with clear contracts, versioning and documentation." },
      { title: "A database designed for your usage", text: "Schemas, indexes and queries built for your real read and write patterns." },
      { title: "Integrations that retry and recover", text: "Payments, CRMs, ERPs and partner APIs connected with retries and monitoring." },
      { title: "Performance work", text: "Caching, queues and load testing to remove bottlenecks before they hurt users." },
    ],
    faqs: [
      {
        q: "REST or GraphQL?",
        a: "REST is simple, widely understood and fits most services. GraphQL lets a client ask for exactly the fields it needs, which helps when many different clients use one API. We recommend one after looking at who will call it.",
      },
      {
        q: "Why does API versioning matter?",
        a: "Other systems depend on your API. Versioning lets you change it without breaking them, because existing callers keep working until they move.",
      },
      {
        q: "What do retries and monitoring do for integrations?",
        a: "Partner APIs fail sometimes. Retries let a request recover from a brief failure, and monitoring tells you when something keeps failing, so a broken integration doesn't go unnoticed.",
      },
      {
        q: "How do you find performance bottlenecks?",
        a: "By measuring. Load testing shows where the system slows under traffic, and caching and queues are applied to those places first rather than by guesswork.",
      },
      {
        q: "Which technologies do you use?",
        a: "Node.js, Python and Go for services, PostgreSQL and Redis for data and caching, and Kafka for queues and event streams. We choose to fit your system.",
      },
      {
        q: "Who owns the Backend & API Development work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Backend & API Development engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Backend & API Development?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Backend & API Development work with documentation your team can run with.",
      },
    ],
  },
  "web-and-mobile-apps": {
    whoItSuits:
      "This suits teams that need a web platform and mobile apps that feel like one product, and teams whose design and engineering never quite meet in the middle. One team owns both.",
    receive: [
      { title: "A web application", text: "Fast, accessible web apps and portals built with Next.js and React." },
      { title: "iOS and Android apps", text: "Native or cross-platform apps built with Swift, Kotlin, Flutter or React Native." },
      { title: "A design system", text: "Research, wireframes, prototypes and a design system your engineers build from." },
      { title: "Tested releases", text: "Automated and manual testing, store submission and release management." },
    ],
    faqs: [
      {
        q: "Native or cross-platform?",
        a: "Native apps (Swift for iOS, Kotlin for Android) get the most from each platform. Cross-platform tools such as Flutter and React Native share one codebase across both. We recommend one after looking at what your app needs.",
      },
      {
        q: "Why does one team doing design and engineering matter?",
        a: "Decisions made in design are the ones engineers have to build. When one team owns both, trade-offs are settled early and the design system the designers make is the one the engineers build from.",
      },
      {
        q: "What is a design system?",
        a: "A shared set of components, colours and rules, so every screen on web and mobile looks and behaves consistently and new screens are quicker to build.",
      },
      {
        q: "Do you handle App Store and Google Play submission?",
        a: "Yes. QA and release include testing, store submission and release management.",
      },
      {
        q: "Which technologies do you use?",
        a: "Next.js and React for the web, and Swift, Kotlin, Flutter or React Native for mobile.",
      },
      {
        q: "Who owns the Web & Mobile Apps work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Web & Mobile Apps engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Web & Mobile Apps?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Web & Mobile Apps work with documentation your team can run with.",
      },
    ],
  },
  "content-and-social-media": {
    whoItSuits:
      "This suits teams that know content matters but lack the time or the voice to keep it going. We choose topics from what your buyers search for and ask about, and write for readers first.",
    receive: [
      { title: "A content strategy", text: "Topics chosen from what your buyers search for and ask about." },
      { title: "Blogs and case studies", text: "Well-researched articles and customer stories written for readers first." },
      { title: "Social media management", text: "A steady calendar of posts on the channels your audience follows." },
      { title: "Founder and brand voice", text: "Thought-leadership posts that sound like the people behind the company." },
    ],
    faqs: [
      {
        q: "How do you choose what to write about?",
        a: "From what your buyers search for and ask about, so each piece answers a real question instead of filling a calendar.",
      },
      {
        q: "Can you write in our voice?",
        a: "That is the aim of the founder and brand voice work: posts that sound like the people behind your company, not like generic marketing copy.",
      },
      {
        q: "Do you write case studies about our customers?",
        a: "Yes, customer stories are part of the blog and case-study work. A case study needs the customer's agreement before it is published, and we agree that with you.",
      },
      {
        q: "Which channels do you manage?",
        a: "LinkedIn, Instagram and YouTube, with a steady calendar on the channels your audience follows.",
      },
      {
        q: "Will content bring leads straight away?",
        a: "Content builds trust over time, so we don't promise a quick spike. We agree what to measure up front and report against it.",
      },
      {
        q: "Who owns the Content & Social Media work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Content & Social Media engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Content & Social Media?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Content & Social Media work with documentation your team can run with.",
      },
    ],
  },
  "website-and-seo-audit": {
    whoItSuits:
      "This suits teams about to invest in SEO who want to know what is holding the site back first, and teams whose traffic or conversions have stalled and nobody is sure why. The audit ends in a plan, not only a list of problems.",
    receive: [
      { title: "A technical SEO audit", text: "Crawling, indexing, site structure and schema checked page by page." },
      { title: "A speed and Core Web Vitals review", text: "What slows your pages down and how to fix it." },
      { title: "A content and keyword gap analysis", text: "The searches your customers make that your site doesn't yet answer." },
      { title: "A prioritized action plan", text: "Every finding ranked by impact and effort, ready to hand to a developer." },
    ],
    faqs: [
      {
        q: "What does a technical SEO audit check?",
        a: "How search engines crawl and index your site, how pages are structured and linked, and whether structured data (schema) is valid. We check it page by page.",
      },
      {
        q: "What are Core Web Vitals?",
        a: "Google's measures of real-world page experience: how quickly the main content loads, how soon the page responds to a tap or click, and how stable the layout is while it loads.",
      },
      {
        q: "Will an audit improve our rankings?",
        a: "An audit finds problems and ranks them. It doesn't change rankings by itself, and no one can promise a position. The gain comes from fixing the findings.",
      },
      {
        q: "What do we get at the end?",
        a: "A clear report with every finding ranked by impact and effort, so a developer can start with the changes that matter most.",
      },
      {
        q: "Which tools do you use?",
        a: "Google Search Console, Screaming Frog, Ahrefs, Semrush, PageSpeed Insights and GA4.",
      },
      {
        q: "Who owns the Website & SEO Audit work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Website & SEO Audit engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Website & SEO Audit?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Website & SEO Audit work with documentation your team can run with.",
      },
    ],
  },
  // Own FAQ, "who it suits" and deliverables so this page no longer shares a generic FAQ with its neighbours.
  // Wording uses only what the page already states, plus general explanations of the technique.
  "managed-devops": {
    whoItSuits:
      "Managed DevOps suits teams that ship regularly but don't want to hire a full platform group: a product company with a small engineering team, or a business whose system needs steady care between releases. If you already have strong DevOps engineers, we work alongside them instead of replacing them.",
    receive: [
      { title: "Maintained build and deploy pipelines", text: "We own the pipeline and keep releases moving." },
      { title: "A patching, upgrade and backup schedule", text: "Infrastructure operations handled on a calendar, not on request." },
      { title: "Incident handling against agreed response times", text: "Alerts picked up and incidents supported, measured against what we agree with you." },
      { title: "One monthly report", text: "Uptime, deployment frequency, incidents and cost, written so you can hand it to leadership." },
    ],
    faqs: [
      {
        q: "What does a managed DevOps retainer cover?",
        a: "Four things. We own your build and deploy pipeline and keep releases moving. We run infrastructure operations such as patching, upgrades, backups and capacity on a schedule. We handle alerts and support incidents with agreed response times. And each month you get one report with uptime, deployment frequency, incidents and cost.",
      },
      {
        q: "How is a retainer different from hiring a DevOps engineer?",
        a: "A hire gives you one person's time and skills. A retainer gives you a team with an agreed scope and agreed response times, and a report that shows what was done. If you already have in-house DevOps engineers, we can work alongside them rather than instead of them.",
      },
      {
        q: "What do \"agreed response times\" mean in practice?",
        a: "Before work starts we agree with you how quickly we respond when something breaks, and we report against it each month, so you can see whether it was met.",
      },
      {
        q: "Which tools and clouds do you work with?",
        a: "Our retainers typically run on AWS, Kubernetes, Terraform, GitHub Actions, Grafana and PagerDuty. If your stack differs, we agree that in the first scoping call.",
      },
      {
        q: "Who owns the Managed DevOps work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Managed DevOps engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Managed DevOps?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Managed DevOps work with documentation your team can run with.",
      },
    ],
  },
  "managed-security-monitoring": {
    whoItSuits:
      "This suits teams that already collect logs and alerts but have nobody whose job is to read them, and teams that want security monitoring without building an in-house team. The aim is simple: an alert gets investigated by someone who knows what to look for.",
    receive: [
      { title: "Cloud, application and identity logs in one place", text: "Kept searchable, so an investigation doesn't start with hunting for the data." },
      { title: "Detection rules tuned to your environment", text: "So real threats stand out from the noise." },
      { title: "Alert triage and response", text: "Engineers investigate alerts and guide or carry out the response." },
      { title: "A monthly security report", text: "What was detected, what was done and what to fix next." },
    ],
    faqs: [
      {
        q: "What is a SIEM?",
        a: "A SIEM (security information and event management) collects logs from your cloud, applications and identity systems into one searchable place and raises an alert when activity matches a detection rule.",
      },
      {
        q: "Why does detection need tuning to our environment?",
        a: "Rules written for a generic environment either miss things or fire constantly. Tuning them to your environment is what lets real threats stand out from the noise.",
      },
      {
        q: "What happens when an alert fires?",
        a: "Security engineers investigate it. Depending on what they find, we guide your team through the response or carry it out. What was detected and what was done goes into the monthly report.",
      },
      {
        q: "Do you replace our existing security tools?",
        a: "No. We work with tools such as Wazuh, AWS GuardDuty, Microsoft Sentinel, CrowdStrike, Elastic Security and Cloudflare, and we agree in scoping what to keep and what to add.",
      },
      {
        q: "What does monitoring not do?",
        a: "Monitoring detects and responds to activity. It does not remove weaknesses in your code or setup. That is what an application security audit and penetration testing are for.",
      },
      {
        q: "Who owns the Managed Security Monitoring work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Managed Security Monitoring engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Managed Security Monitoring?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Managed Security Monitoring work with documentation your team can run with.",
      },
    ],
  },
  "compliance-readiness": {
    whoItSuits:
      "This suits teams that a customer or investor has asked about SOC 2, ISO 27001 or GDPR, and teams that want to be prepared before an audit is scheduled. We get you ready for the audit. Certification itself comes from an independent auditor or certification body.",
    receive: [
      { title: "A gap assessment", text: "Your current controls compared with the standard, with exactly what is missing listed." },
      { title: "Policies and procedures", text: "Security policies your team will actually follow, mapped to each requirement." },
      { title: "Controls put in place", text: "Access, logging, encryption, backups and vendor checks." },
      { title: "Audit preparation", text: "Evidence collected continuously, and your team prepared for the auditor's questions." },
    ],
    faqs: [
      {
        q: "What is the difference between SOC 2, ISO 27001 and GDPR?",
        a: "SOC 2 is an audit report on an organisation's controls, issued by an independent auditor. ISO 27001 is a certification of an information security management system, issued by a certification body. GDPR is different again: it is the EU law on personal data, not a certificate.",
      },
      {
        q: "Will you make us certified?",
        a: "No. An audit report or certification is issued by an independent auditor or certification body, not by us. We get you ready: we close the gaps, write the policies and collect the evidence, so the auditor's questions already have answers.",
      },
      {
        q: "What is a gap assessment?",
        a: "We compare your current controls with the standard and list exactly what is missing. It shows how far you are from ready and what to fix first.",
      },
      {
        q: "Why collect evidence continuously?",
        a: "Auditors ask you to show that controls worked over time, not only that they exist today. Collecting evidence as you go is easier than rebuilding it in the weeks before an audit.",
      },
      {
        q: "Do you use a compliance platform?",
        a: "We work with Vanta, Drata and AWS Security Hub alongside the standards themselves. If you already use a compliance platform, we agree in scoping whether to keep it.",
      },
      {
        q: "Who owns the Compliance Readiness work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Compliance Readiness engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Compliance Readiness?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Compliance Readiness work with documentation your team can run with.",
      },
    ],
  },
  "penetration-testing": {
    whoItSuits:
      "This suits teams preparing for a launch, teams that have changed their application or cloud setup, and teams asked by a customer for a recent test. Every test is authorized, and we agree the scope with you before work starts.",
    receive: [
      { title: "Web and API testing", text: "Manual testing of authentication, access control, business logic and input handling." },
      { title: "Mobile app testing", text: "iOS and Android apps, their storage and the APIs behind them." },
      { title: "Cloud and network testing", text: "Exposed services, cloud misconfigurations and internal network paths." },
      { title: "A report and a retest", text: "Reproducible findings with severity ratings, and a retest once fixes are in." },
    ],
    faqs: [
      {
        q: "What is the difference between penetration testing and a vulnerability scan?",
        a: "A vulnerability scan is automated and lists known weaknesses. A penetration test adds a person who tries to chain weaknesses together and use them, to show what an attacker could actually reach.",
      },
      {
        q: "What does \"authorized\" mean, and what happens before a test starts?",
        a: "Authorized means you have given permission for specific systems to be tested. We agree the scope with you before work starts, so we only test what you have approved.",
      },
      {
        q: "What will we receive at the end?",
        a: "A report of reproducible findings, so your engineers can see exactly how each one was found, with a severity rating on each. Once you have fixed them, we retest.",
      },
      {
        q: "Do you test mobile apps and cloud setups as well as web apps?",
        a: "Yes. The scope can include web apps and APIs, iOS and Android apps with their storage and backend APIs, and cloud and network setups: exposed services, misconfigurations and internal network paths.",
      },
      {
        q: "Which tools do you use?",
        a: "Burp Suite, OWASP ZAP, Nmap, Metasploit, Kali Linux and MobSF. Tools find and confirm weaknesses, but manual testing of authentication, access control and business logic is where a person finds what a scanner can't.",
      },
      {
        q: "Who owns the Penetration Testing work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Penetration Testing engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Penetration Testing?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Penetration Testing work with documentation your team can run with.",
      },
    ],
  },
  "application-security-audit": {
    whoItSuits:
      "This suits teams about to launch, teams whose code has changed a lot since the last review, and teams asked by a customer to show an independent review of their application. The audit covers your code, configuration and architecture.",
    receive: [
      { title: "A secure code review", text: "Manual and automated review of your code for injection, auth and data-handling flaws." },
      { title: "A dependency and secrets scan", text: "Vulnerable packages, leaked keys and unsafe defaults found across your repositories." },
      { title: "A threat model of your architecture", text: "A walk-through of how the system could be attacked and where the controls are thin." },
      { title: "A prioritized fix plan with a retest", text: "Findings ranked by risk, with clear steps to fix each one." },
    ],
    faqs: [
      {
        q: "What is the difference between a security audit and a penetration test?",
        a: "An application security audit reviews the code, configuration and architecture to find weaknesses from the inside. A penetration test attacks the running system from the outside to see what an attacker could actually reach. They answer different questions, and many teams do both.",
      },
      {
        q: "What is a threat model, and why is it part of the audit?",
        a: "Threat modelling means walking through how a system could be attacked and where its controls are thin. It finds design weaknesses that reading code line by line can miss.",
      },
      {
        q: "How do you rank the findings?",
        a: "By risk, not by count: how likely a weakness is to be exploited and how much damage it would do. Each finding comes with clear steps to fix it, and we retest after the fixes.",
      },
      {
        q: "Do automated scanners replace a manual review?",
        a: "No, we use both. Tools such as Semgrep, Snyk, Trivy and GitHub Advanced Security find known patterns quickly. Manual review is what finds logic and design flaws that tools miss.",
      },
      {
        q: "Which standard do you review against?",
        a: "We use OWASP ASVS, the Application Security Verification Standard, as a reference for what to check. Using it as a checklist is not a certification, and we don't present it as one.",
      },
      {
        q: "Who owns the Application Security Audit work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Application Security Audit engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Application Security Audit?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Application Security Audit work with documentation your team can run with.",
      },
    ],
  },
  "cloud-cost-optimization": {
    whoItSuits:
      "This suits teams whose cloud bill has grown faster than their product, or whose finance and engineering teams can't say which service or team a cost belongs to. We start by reading the bill line by line.",
    receive: [
      { title: "A line-by-line cost audit", text: "Idle, oversized and forgotten resources identified from your actual bill." },
      { title: "Rightsizing and autoscaling changes", text: "Compute, storage and databases matched to real usage, scaling with demand." },
      { title: "A commitment plan", text: "Savings plans and reserved capacity sized to your steady baseline." },
      { title: "Cost dashboards and budget alerts", text: "Spend broken down by team, service and environment." },
    ],
    faqs: [
      {
        q: "Where does cloud waste usually come from?",
        a: "Typically from resources that are idle or forgotten, instances larger than the workload needs, storage nobody cleans up, and capacity that stays fixed when demand moves. A line-by-line audit of your bill is how we find which of these apply to you.",
      },
      {
        q: "What are rightsizing and autoscaling?",
        a: "Rightsizing means matching compute, storage and databases to what they actually use, based on measured usage rather than guesses. Autoscaling then lets capacity follow demand instead of staying fixed at the peak.",
      },
      {
        q: "When do savings plans and reserved capacity make sense?",
        a: "They trade a commitment for a lower rate, so they pay off for steady, predictable usage and not for spiky or experimental workloads. That is why we size them to your steady baseline.",
      },
      {
        q: "How do we keep the savings from coming back as waste?",
        a: "By putting spend in front of the people who create it: cost dashboards broken down by team, service and environment, with budget alerts. Without that visibility, waste tends to return.",
      },
      {
        q: "Which cost tools do you use?",
        a: "We work with AWS Cost Explorer, Azure Cost Management, Kubecost, Terraform, Grafana and Datadog. If you already use a cost tool, we agree in scoping whether to keep it.",
      },
      {
        q: "Who owns the Cloud Cost Optimization work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Cloud Cost Optimization engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Cloud Cost Optimization?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Cloud Cost Optimization work with documentation your team can run with.",
      },
    ],
  },
  "ci-cd-and-infrastructure-as-code": {
    whoItSuits:
      "This suits teams that still deploy by hand or run servers only one person understands, and teams that have pipelines but don't trust them. The aim is the same either way: a commit reaches production the same way every time.",
    receive: [
      { title: "Pipelines from commit to production", text: "Build, test and deploy steps with no manual handoffs." },
      { title: "Infrastructure defined as code", text: "Environments described in Terraform and reviewed like any other code change." },
      { title: "Container images and runtimes", text: "Docker images and Kubernetes or serverless runtimes sized for your workloads." },
      { title: "A release strategy with rollback", text: "Blue-green, canary or feature-flag releases, so a rollback is routine." },
    ],
    faqs: [
      {
        q: "What is the difference between CI and CD?",
        a: "Continuous integration builds and tests every change as soon as it is committed. Continuous delivery takes a change that has passed those checks and carries it toward production the same way each time. Together they replace manual builds and hand-run deploys.",
      },
      {
        q: "What does infrastructure as code mean?",
        a: "Your servers, networks and environments are described in files, usually in Terraform, kept in version control and reviewed like application code. A new environment becomes a repeatable step instead of a manual build, and every change leaves a history.",
      },
      {
        q: "Should we use blue-green, canary or feature-flag releases?",
        a: "They solve different problems. Blue-green switches traffic between two identical environments, which makes a rollback quick. Canary sends a small share of traffic to the new version first. Feature flags let you ship code switched off and turn it on separately from the deploy. We agree which fits your system during scoping.",
      },
      {
        q: "Which tools do you use?",
        a: "We work with GitHub Actions and GitLab CI for pipelines, Terraform for infrastructure, Docker and Kubernetes for runtimes, and ArgoCD for deployment. If you already use other tools, we agree in scoping whether to keep them.",
      },
      {
        q: "Who owns the CI/CD & Infrastructure as Code work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your CI/CD & Infrastructure as Code engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on CI/CD & Infrastructure as Code?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the CI/CD & Infrastructure as Code work with documentation your team can run with.",
      },
    ],
  },
  "observability-and-sre": {
    whoItSuits:
      "Most teams start with the same problem: they learn about trouble from a customer, not from their own systems. The fix isn't more dashboards. It's agreeing what \"reliable\" means for the journeys that matter, measuring it, and making sure the person who gets an alert can act on it.",
    receive: [
      { title: "One shared view of metrics, logs and traces", text: "See how every service behaves and where a request slows down." },
      { title: "SLOs with error budgets", text: "Reliability targets agreed with the business and tracked on every release." },
      { title: "Alert rules with runbooks and on-call routing", text: "Alerts go to the right person with a way to act." },
      { title: "An incident process and blameless reviews", text: "Clear roles during an incident and a review that prevents a repeat." },
    ],
    faqs: [
      {
        q: "What is the difference between monitoring and observability?",
        a: "Monitoring tells you that something is wrong, based on checks you defined in advance. Observability, built from metrics, logs and traces, lets you ask why, including about problems you didn't predict.",
      },
      {
        q: "What are SLOs and error budgets, and why set them?",
        a: "An SLO is a reliability target for something users care about, such as how often a checkout succeeds. The error budget is how much failure that target allows. Tracked on every release, it tells the team when to keep shipping and when to stop and stabilise.",
      },
      {
        q: "How do you avoid alert fatigue?",
        a: "Every alert points to a cause, goes to the right person, and has a runbook attached, so an alert is something the person who receives it can act on.",
      },
      {
        q: "Do we have to replace the tools we already use?",
        a: "No. We work with Prometheus, Grafana, OpenTelemetry, Datadog, PagerDuty and Sentry, and we agree in scoping what to keep and what to add.",
      },
      {
        q: "Who owns the Observability & SRE work you deliver?",
        a: "You do. The source, configurations, reports and documentation produced during your Observability & SRE engagement are yours, assigned on delivery.",
      },
      {
        q: "Can you work alongside our in-house team on Observability & SRE?",
        a: "Yes. Our senior engineers work in your tools and channels, follow your processes, and hand over the Observability & SRE work with documentation your team can run with.",
      },
    ],
  },
  "saas-and-mvp-development": {
    heroStats: [
      ["Custom code", "Clean architecture"],
      ["Code reviews", "& strict CI/CD gates"],
      ["8–14 wks", "MVP production launch"],
      ["Yours", "Source code & IP"],
    ],
    faqs: [
      {
        q: "How do you structure custom software development projects?",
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
      ["Zero downtime", "Strangler Fig pattern"],
      ["CDC", "Change data capture sync"],
      ["Microservices", "Domain-driven design"],
      ["Cloud native", "Elastic auto-scaling"],
    ],
    faqs: [
      {
        q: "How do you modernize legacy systems without risking business downtime?",
        a: "We use the Strangler Fig pattern: deploying an API gateway in front of the monolith and carving out microservices incrementally while the legacy application remains fully operational.",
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
      ["Well-Architected", "Framework audits"],
      ["Zero trust", "Identity architecture"],
      ["30%+ cost", "Reduction guarantee"],
    ],
    faqs: [
      {
        q: "Which cloud provider is best suited for our application?",
        a: "We evaluate your workloads against cloud pricing, regional latency, compliance needs, and managed services (AWS for depth, GCP for AI/data, Azure for enterprise Microsoft integration).",
      },
      {
        q: "How do you execute cloud migration without data loss?",
        a: "We use staged cutovers with continuous database replication, rehearsals, and DNS cutovers with a fallback ready.",
      },
      {
        q: "What is your approach to serverless architectures?",
        a: "We use event-driven serverless architectures (AWS Lambda, Cloudflare Workers) for asynchronous processing, webhooks, and bursty workloads to reduce idle compute costs.",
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
      ["100%", "White-hat schema architecture"],
      ["GEO ready", "AI & Perplexity ingestion"],
    ],
    deliverables: [
      { title: "Technical & Core Web Vitals audits", text: "Crawl diagnosis covering indexation, crawl budget, JS hydration, and speed metrics." },
      { title: "Programmatic SEO architecture", text: "Database-driven landing pages capturing thousands of long-tail high-intent queries." },
      { title: "Generative engine optimization (GEO)", text: "Optimizing content hierarchy and citations for ChatGPT, Perplexity, and Google AI Overviews." },
      { title: "Editorial backlink building", text: "Authoritative, white-hat digital PR and high-domain citation acquisition." },
    ],
    faqs: [
      {
        q: "How soon can we expect organic search ranking improvements?",
        a: "Technical fixes and on-page optimizations typically show indexation and crawl uplifts in 4 to 8 weeks. Competitive keyword movements and organic revenue growth usually follow between months 3 and 6.",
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
        a: "We only do white-hat editorial outreach, digital PR, proprietary research asset publication, and industry contributor placements. We never engage in PBNs or link farms.",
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
      { title: "Cross-platform campaign architecture", text: "Segmented funnels across Google Search, Performance Max, YouTube, Meta, and LinkedIn." },
      { title: "High-converting creative sprints", text: "Ad copy, motion graphics, and video variations continuously tested against benchmarks." },
      { title: "Server-side conversion tracking", text: "First-party CAPI and server-side GA4 pipelines that bypass cookie loss and ad blockers." },
      { title: "Bid automation & budget allocation", text: "Algorithmic bidding rules tuned for customer acquisition cost (CAC) and customer lifetime value (LTV)." },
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
        a: "We deploy weekly creative sprints testing hook variations, visual styles, and copy angles with multivariate cohorts to limit ad fatigue.",
      },
      {
        q: "Do we maintain direct ownership of our ad accounts and billing?",
        a: "Yes. You maintain administrative ownership of all ad platforms, billing accounts, pixels, and historic conversion data at all times.",
      },
    ],
  },
};

