// Per-solution copy for the /ai/[slug] pages, keyed by slug. Replaces blocks that used to render
// identically across all five solution pages (duplicate-content fix): the hero's second sentence,
// the "What We Deliver" cards, the Use-Cases row descriptions, and the CTA line. Each is written
// specifically for its solution (and is more accurate than the old generic text). The page keeps
// the former generic copy as a fallback for any future solution without an entry here.

export type AiSolutionDetail = {
  intro: string; // hero: the sentence after the solution's `short`
  useCaseLead: string; // the "Use Cases" section lead-in
  useCaseText: string[]; // one line per use case, parallel to aiSolutions[slug].useCases
  deliver: { icon: string; title: string; text: string }[]; // "What We Deliver" cards
  ctaText: string; // closing CTA band
};

export const aiSolutionDetails: Record<string, AiSolutionDetail> = {
  "agentic-ai": {
    intro: "Our engineers put hard limits, budgets and human approval on every risky action, so autonomy never means losing control.",
    useCaseLead: "Where autonomous agents take real work off your team's plate today.",
    useCaseText: [
      "Resolve routine tickets end to end, pulling order and account data before a person is needed.",
      "Research accounts and prospects, then draft the brief your reps act on.",
      "Run multi-step back-office tasks across systems, with approvals where money or records change.",
      "Triage alerts, run first-line diagnostics and open or escalate incidents automatically.",
    ],
    deliver: [
      { icon: "compass", title: "Workflow mapping", text: "We map the multi-step processes worth automating and mark where an agent needs human sign-off." },
      { icon: "agent", title: "Agent architecture", text: "Planner, tool-calling and memory built on LangGraph or AutoGen, with deterministic state transitions." },
      { icon: "code", title: "Tool & system integration", text: "Agents wired to your CRM, ERP and internal APIs through validated, permission-scoped tool calls." },
      { icon: "shield", title: "Guardrails & human-in-the-loop", text: "Iteration limits, budget quotas and approval gates on every write or high-risk action." },
      { icon: "eye", title: "Evaluation & telemetry", text: "Trajectory tests for goal completion and tool accuracy, with live loop detection via Trasys AI." },
      { icon: "users", title: "Handover & enablement", text: "Runbooks, dashboards and training so your team can supervise and extend the agents." },
    ],
    ctaText: "Start with one workflow and see a working agent in weeks, not quarters.",
  },
  "generative-ai": {
    intro: "Every answer is grounded in your own content and traceable to a source, so the output is useful, not just fluent.",
    useCaseLead: "Where generative AI turns your documents and data into usable answers.",
    useCaseText: [
      "Answer staff and customer questions from your own documents, with sources cited.",
      "Draft on-brand copy and variants from your approved material, with a human editor in the loop.",
      "Turn long reports, contracts and threads into summaries that keep the key facts.",
      "Help developers search, explain and generate code against your own repositories.",
    ],
    deliver: [
      { icon: "compass", title: "Use-case & ROI scoping", text: "We pick the generative use case with the clearest payback and lowest data risk to start." },
      { icon: "db", title: "Retrieval foundation", text: "Ingestion, chunking and hybrid search over your documents, with access rules preserved." },
      { icon: "spark", title: "Generation & grounding", text: "LLM pipelines with citations, reranking and prompt design tuned to your domain." },
      { icon: "target", title: "Hallucination controls", text: "Self-checking guardrails and Ragas/TruLens evaluations for faithfulness and relevance." },
      { icon: "lock", title: "Private deployment", text: "Tenant-isolated endpoints on Bedrock, Azure OpenAI or self-hosted models, with zero data retention." },
      { icon: "users", title: "Enablement", text: "Architecture docs and training so your team owns the retrieval and generation stack." },
    ],
    ctaText: "Start with your documents and see a grounded prototype in weeks.",
  },
  "ai-copilots": {
    intro: "The assistant reads the user's live context and acts inside your product, with every action previewable and reversible.",
    useCaseLead: "Where an in-product copilot speeds up the work your users do every day.",
    useCaseText: [
      "Surface next steps, draft follow-ups and update the CRM from inside your sales tool.",
      "Answer data questions in plain language and build the chart or query behind them.",
      "Explain code, suggest fixes and run reversible changes inside the editor.",
      "Guide agents with suggested replies and the context they need, in the helpdesk.",
    ],
    deliver: [
      { icon: "compass", title: "Copilot UX design", text: "We design where the copilot lives in your UI and which actions it should offer, screen by screen." },
      { icon: "db", title: "Context & grounding", text: "The copilot reads the active screen, user data and docs so its suggestions fit the moment." },
      { icon: "code", title: "In-app actions", text: "Staged, reversible actions that prefill forms and run tasks, wired to your app's APIs." },
      { icon: "bolt", title: "Low-latency responses", text: "Streaming replies, background embedding prefetch and model routing for a sub-second feel." },
      { icon: "shield", title: "Review & undo", text: "Every copilot change previews as a diff with instant undo, so users stay in control." },
      { icon: "chart", title: "Adoption & ROI", text: "We track acceptance rates, task acceleration and support deflection to prove the copilot earns its place." },
    ],
    ctaText: "Start with one high-use screen and see a working copilot in weeks.",
  },
  "computer-vision": {
    intro: "Models run in real time, on the cloud or on edge devices, holding accuracy through the lighting and motion your cameras really face.",
    useCaseLead: "Where computer vision replaces slow, manual visual checks.",
    useCaseText: [
      "Catch defects on the line in real time, flagging only the frames that need a person.",
      "Detect and count objects, people or vehicles in live video or stills.",
      "Assist clinicians by highlighting regions of interest in scans for review.",
      "Track on-shelf stock, facings and planogram compliance from store cameras.",
    ],
    deliver: [
      { icon: "compass", title: "Feasibility & data plan", text: "We assess accuracy targets and the images you have, then plan collection and labelling." },
      { icon: "db", title: "Dataset & labelling", text: "Annotation, class balancing and synthetic augmentation for the conditions your cameras face." },
      { icon: "eye", title: "Model training", text: "Detection and segmentation models (YOLO, SAM) trained for your objects and defects." },
      { icon: "bolt", title: "Edge optimization", text: "Quantized TensorRT, ONNX and OpenVINO builds for real-time inference on Jetson, mobile and cameras." },
      { icon: "target", title: "Accuracy under noise", text: "Calibration and preprocessing that hold accuracy through poor light, vibration and lens distortion." },
      { icon: "users", title: "Deployment & enablement", text: "Pipelines, monitoring and handover so your team runs and retrains the models." },
    ],
    ctaText: "Send us sample footage and see a working detection prototype in weeks.",
  },
  "conversational-ai": {
    intro: "It holds a natural, low-latency conversation across your channels and hands off to a person the moment it should.",
    useCaseLead: "Where a conversational assistant resolves requests without a queue.",
    useCaseText: [
      "Answer and resolve phone calls with natural, low-latency voice and a clean handoff.",
      "Handle orders, bookings and questions on WhatsApp, with rich replies.",
      "Serve customers in their own language across chat, detecting it automatically.",
      "Deflect routine call-centre volume and summarise the rest for human agents.",
    ],
    deliver: [
      { icon: "compass", title: "Journey & intent design", text: "We map the conversations worth automating and the exact points to escalate to a human." },
      { icon: "db", title: "Knowledge grounding", text: "Answers drawn from your own content, with access rules and up-to-date sources." },
      { icon: "chat", title: "Voice & chat pipeline", text: "Low-latency speech-to-text, streaming LLM and natural text-to-speech for sub-500ms voice turns." },
      { icon: "mail", title: "Omnichannel integration", text: "One assistant across WhatsApp, SMS, web chat, telephony and your CRM or helpdesk." },
      { icon: "users", title: "Warm human handoff", text: "Sentiment and intent triggers that transfer to staff with the full conversation summary." },
      { icon: "chart", title: "Quality & analytics", text: "Containment, CSAT and transcript review so the assistant keeps improving." },
    ],
    ctaText: "Start with your top call or chat reason and hear a working assistant in weeks.",
  },
};
