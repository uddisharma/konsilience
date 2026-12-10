// Content for /training: the skills we stopped teaching, the AI-era tracks we teach instead,
// and the enrolment form options. Durations and formats are editable here in one place.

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

export const levels = ["Student (no coding yet)", "Student (I can code)", "Fresher / 0-1 yrs", "Working developer (1-3 yrs)", "Senior developer (3+ yrs)"];
export const modes = ["Online live", "Offline (Mohali)", "Either works"];
