// Content for /academy: the batches we run (and the enrolment form options), plus the older
// skills/tracks lists still used by app/render-kit. Durations and formats are editable here in one place.

/** Skills AI tools now do well enough on their own that they no longer make a career by themselves. */
export const outdatedSkills = [
  { skill: "React JS basics", why: "AI writes components in seconds" },
  { skill: "HTML & CSS from scratch", why: "Generated straight from a design" },
  { skill: "Basic CRUD apps", why: "Scaffolded by AI in one prompt" },
  { skill: "WordPress theming", why: "No-code and AI site builders" },
  { skill: "Manual testing", why: "AI test agents run the suites" },
  { skill: "Copy-paste DSA prep", why: "Interviews now test real systems" },
] as const;

export type Track = {
  slug: string;
  icon: string;
  title: string;
  tag: string;
  weeks: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  text: string;
  modules: string[];
  stack: string[];
};

export const tracks: Track[] = [
  {
    slug: "ai-agents",
    icon: "agent",
    title: "Production-Ready AI Agents",
    tag: "Flagship",
    weeks: 12,
    level: "Intermediate",
    text: "Build agents that plan, call tools and finish real work, then ship them with guardrails, retries and cost limits.",
    modules: ["Tool use & function calling", "Multi-agent orchestration", "Memory, state & long-running tasks", "Guardrails, human-in-the-loop & rollbacks"],
    stack: ["Claude", "OpenAI", "LangGraph", "TypeScript", "Python"],
  },
  {
    slug: "llm-rag",
    icon: "db",
    title: "LLM Engineering & RAG",
    tag: "Most asked",
    weeks: 10,
    level: "Intermediate",
    text: "Make LLMs answer from your own data: chunking, embeddings, vector search, reranking and grounded citations.",
    modules: ["Embeddings & vector databases", "Hybrid search & reranking", "Structured output & extraction", "Fine-tuning vs. prompting trade-offs"],
    stack: ["pgvector", "Pinecone", "Python", "FastAPI"],
  },
  {
    slug: "mcp",
    icon: "layers",
    title: "MCP & AI Integrations",
    tag: "New",
    weeks: 6,
    level: "Intermediate",
    text: "Connect AI to real systems with the Model Context Protocol: build servers, expose tools and secure every call.",
    modules: ["MCP servers & clients", "Auth, scopes & OAuth", "Wrapping internal APIs as tools", "Shipping to Claude, IDEs & agents"],
    stack: ["MCP SDK", "Node.js", "OAuth 2.1"],
  },
  {
    slug: "ai-native-fullstack",
    icon: "code",
    title: "AI-Native Full-Stack",
    tag: "Beginner friendly",
    weeks: 12,
    level: "Beginner",
    text: "Ship complete products with AI pair-programmers: you design the system, review the code and own production.",
    modules: ["Spec-driven development with AI", "Code review & debugging AI output", "Streaming AI UIs", "Deploy, monitor & scale"],
    stack: ["Next.js", "Claude Code", "Postgres", "Vercel"],
  },
  {
    slug: "evals-observability",
    icon: "chart",
    title: "AI Evals & Observability",
    tag: "Rare skill",
    weeks: 6,
    level: "Advanced",
    text: "The skill companies can't hire for: measure if an AI system is actually right, catch regressions and control token cost.",
    modules: ["Eval datasets & LLM-as-judge", "Tracing & token cost tracking", "Hallucination & drift detection", "A/B testing prompts and models"],
    stack: ["OpenTelemetry", "Python", "Trasys"],
  },
  {
    slug: "ai-security",
    icon: "shield",
    title: "AI Security & Red Teaming",
    tag: "Advanced",
    weeks: 6,
    level: "Advanced",
    text: "Attack and defend LLM apps: prompt injection, data leaks, jailbreaks and the safe design patterns that stop them.",
    modules: ["Prompt injection & tool abuse", "PII protection & data boundaries", "Red-team playbooks", "Compliance for AI (EU AI Act, DPDP)"],
    stack: ["OWASP LLM Top 10", "Python"],
  },
];

/**
 * Training batches shown on /academy and offered in the enrolment form.
 * To launch a new batch (DevOps, AI/ML, ...): add an entry here. Set status "open" once it takes
 * applications and give it a roadmap page; "soon" shows it as coming soon with a "notify me" option.
 */
export type Batch = {
  slug: string;
  name: string;
  status: "open" | "soon";
  duration: string;
  text: string;
  /** Detailed week-by-week page, if there is one. */
  roadmap?: string;
  /**
   * Start date of the next batch, as "YYYY-MM-DD" (India time). Shown in the confirmation email, and
   * enquirers get a "seats closing" reminder a few days before it. Leave it out until the date is fixed.
   */
  nextStart?: string;
  /** Ways to join this batch; each becomes an option in the form. */
  options: { slug: string; name: string; months: number; text: string }[];
};

export const batches: Batch[] = [
  {
    slug: "developer",
    name: "AI-Native Developer",
    status: "open",
    duration: "3 or 6 months",
    text: "From your first line of code to job-ready. Build full-stack web applications, then go further into production engineering and AI.",
    roadmap: "/academy/developer-roadmap",
    // No nextStart until the launch date is confirmed. Without it the confirmation email says the
    // date will be confirmed on the call, and no "seats closing" reminders are sent.
    // Add it as "YYYY-MM-DD" once the date is fixed.
    options: [
      { slug: "developer-3", name: "Full-Stack Developer", months: 3, text: "Build complete web applications from scratch, practise problem-solving every week, and finish with a deployed project, a GitHub portfolio and interview preparation." },
      { slug: "developer-6", name: "Advanced AI-Native Developer", months: 6, text: "Everything in the 3-month option, then production engineering and AI, ending with a capstone you present live and a final technical assessment." },
    ],
  },
  {
    slug: "devops",
    name: "DevOps & Cloud",
    status: "soon",
    duration: "Coming soon",
    text: "CI/CD, containers, infrastructure as code, cloud platforms and keeping production running.",
    options: [{ slug: "devops", name: "DevOps & Cloud", months: 0, text: "" }],
  },
  {
    slug: "ai-ml",
    name: "AI / ML Engineering",
    status: "soon",
    duration: "Coming soon",
    text: "Machine learning foundations, LLMs, RAG and AI agents, from notebook to production.",
    options: [{ slug: "ai-ml", name: "AI / ML Engineering", months: 0, text: "" }],
  },
];

/** Every option the enrolment form offers, in batch order. Coming-soon batches are a "notify me" choice. */
export const programs = batches.flatMap((b) =>
  b.options.map((o) => ({ slug: o.slug, title: b.status === "soon" ? `${o.name} (coming soon, notify me)` : `${o.name} (${o.months} months)` })),
);

/** The batch and option behind an enrolment form choice (the form sends the option's title). */
export function programFromTitle(title: string): { batch: Batch; option: Batch["options"][number] } | undefined {
  const slug = programs.find((p) => p.title === title)?.slug;
  for (const batch of batches) {
    const option = batch.options.find((o) => o.slug === slug);
    if (option) return { batch, option };
  }
  return undefined;
}

export const levels = ["Student (no coding yet)", "Student (I can code)", "Fresher / 0-1 yrs", "Working developer (1-3 yrs)", "Senior developer (3+ yrs)"];
