import { DELIVERY_APP_NAME, RIDE_APP_NAME } from "@/lib/products";
import { serviceCategories, serviceList } from "@/lib/catalog";
import { countryHubs } from "@/lib/regionalServiceData";
import { isSet, registeredOfficeLine, siteConfig as c } from "@/site.config";

// /llms.txt: plain-text site summary for AI crawlers and answer engines.
// Contact details come from site.config.ts. Claims in this text are reviewed in Phase 2.
export const dynamic = "force-static";

const u = c.siteUrl;
const phones = [c.contact.inPhone, c.contact.usPhone]
  .filter(isSet)
  .map((p) => `- Phone: ${p}`)
  .join("\n");

const services = serviceCategories
  .map((cat) => `### ${cat.name}\n${serviceList.filter((x) => x.category === cat.name).map((x) => `- [${x.name}](${u}/services/${x.slug}): ${x.short}`).join("\n")}`)
  .join("\n\n");

const regions = Object.values(countryHubs)
  .map((h) => `- [${h.name}](${u}/${h.code}): ${h.tagline}`)
  .join("\n");

const body = `# Konsilience

> Konsilience is an AI-first digital engineering and product studio. We combine business strategy, human-centered UI/UX design, cloud architecture, and autonomous AI systems to build scalable software platforms, enterprise SaaS, mobile apps, and LLM observability solutions.

## Organization & Contact
- Website: [${u}](${u})
- Email: ${c.contact.salesEmail}
${phones}
- Office: ${registeredOfficeLine}
- Flagship Observability Product: [${c.trasys.name}](${c.trasys.siteUrl})
- Flagship Voice-AI Product: [${c.aiva.name}](${c.aiva.siteUrl})

---

## Flagship Products
- [All products](${u}/products): Trasys AI, AIVA, a ride-hailing app and a delivery app.
- [${RIDE_APP_NAME}](${u}/ride-hailing): Ride-hailing platform. Rider app, driver app and admin console with live tracking, upfront fares, PIN-verified pickups, wallet and driver payouts.
- [${DELIVERY_APP_NAME}](${u}/delivery): Food delivery platform. Customer, restaurant and courier apps with an admin console.
- [App like Uber](${u}/app-like-uber): What a ride-hailing service needs before launch: the three apps, decisions, ready-made or custom, and steps.
- [App like Talabat](${u}/app-like-talabat): What a food delivery marketplace needs before launch: the four apps, decisions, ready-made or custom, and steps.
- [Trasys AI](${u}/trasys): Full-stack LLM observability, distributed tracing, token spend tracking, loop detection, and incident routing for production AI applications.
- [AIVA](${u}/aiva): Multilingual AI voice agent and 24/7 AI receptionist for phone lines. Answers calls, books appointments, takes orders, and answers FAQs in ${c.aiva.languages.length} languages (${c.aiva.languages.join(", ")}), with human handoff and call analytics. Built for clinics, salons, restaurants and hotels.

---

## Services
${services}

---

## AI & Autonomous Agent Solutions
- [Agentic AI Systems](${u}/ai/agentic-ai): Autonomous multi-agent workflows, tool-use execution, self-healing tasks, and human-in-the-loop validation frameworks.
- [Generative AI & RAG](${u}/ai/generative-ai): Enterprise search, retrieval-augmented generation (RAG) over proprietary knowledge bases, vector indexing, and embeddings.
- [AI Copilots](${u}/ai/ai-copilots): Assistants built into your product that follow the user's workflow and update the UI in real time.
- [Computer Vision](${u}/ai/computer-vision): Image and video intelligence, quality inspection, OCR, and multimodal diagnostics.
- [Conversational AI](${u}/ai/conversational-ai): Sub-500ms voice bots, omnichannel WhatsApp and CRM chat assistants with warm human handoff.

---

## Industries Served
- [Healthcare](${u}/industries/healthcare): telemedicine built to HIPAA requirements, EHR/EMR integrations, patient portals, and clinical imaging AI.
- [Finance & FinTech](${u}/industries/finance): core banking built to PCI-DSS requirements, lending software, payment gateways, and automated fraud detection.
- [Retail & Ecommerce](${u}/industries/retail-and-ecommerce): Headless commerce, omnichannel marketplaces, personalized recommendation engines, and inventory automation.
- [Logistics & Fleet](${u}/industries/logistics): Real-time telematics, route optimization algorithms, fleet tracking, and warehouse dispatch software.
- [Real Estate & PropTech](${u}/industries/real-estate): Property management SaaS, virtual tours, listing portals, and tenant screening systems.
- [Education & EdTech](${u}/industries/education): Scalable learning management systems (LMS), interactive virtual classrooms, and adaptive testing.
- [On-Demand & Service Marketplaces](${u}/industries/on-demand): Marketplace apps connecting customers with providers in real time: booking engines, provider apps, live tracking, and payments and payouts.
- [Travel & Aviation](${u}/industries/travel): High-throughput booking engines, dynamic fare calculation, QR-code boarding systems, and itinerary management.

---

## Regional Hubs
${regions}

---

## Konsilience Academy
- [Konsilience Academy](${u}/academy): Live online training batches for students and developers, taught by Konsilience engineers. Weekly projects, GitHub code reviews, DSA practice, mock interviews and a deployed capstone.
- [AI-Native Developer Roadmap](${u}/academy/developer-roadmap): Week-by-week curriculum. A 3-month full-stack track (JavaScript, React, TypeScript, Node.js, MongoDB) and a 6-month track that adds Docker, SQL, system design, AWS and AI agents.

---

## Technical Insights & Research
- [The Enterprise Playbook for Agentic AI in 2026](${u}/blog/agentic-ai-enterprise-playbook): Best practices for moving from simple chat pilots to reliable autonomous agents.
- [Modernizing Legacy Systems Without Downtime](${u}/blog/modernize-legacy-without-downtime): Applying the strangler-fig pattern to replace legacy backends incrementally.
- [7 RAG Architecture Patterns for Production](${u}/blog/rag-architecture-patterns): In-depth comparison of hybrid retrieval, chunking strategies, and hallucination guardrails.
- [Design Systems That Scale](${u}/blog/design-systems-that-scale): Token architecture, accessibility standards, and governance for distributed engineering teams.
- [Cloud Cost Optimization Guide](${u}/blog/cloud-cost-optimization-guide): Techniques to reduce cloud and AI inference bills by 30% without sacrificing performance.

---

## Compliance & Governance
- Frameworks we build to: ISO/IEC 27001, SOC 2, NIST, PCI DSS.
- Privacy Frameworks: GDPR, CCPA, HIPAA.
- AI Regulations: EU AI Act, ISO/IEC 42001 (Artificial Intelligence Management System).
- IP Ownership: intellectual property, designs, and code repositories are assigned to the client under contract.

---

## Key Site Endpoints
- [Homepage](${u})
- [All Services](${u}/services)
- [AI Solutions](${u}/ai)
- [Digital Marketing](${u}/digital)
- [Portfolio & Case Studies](${u}/portfolio)
- [Careers](${u}/careers)
- [Frequently Asked Questions](${u}/faq)
- [Contact & Free Quote](${u}/contact)
- [XML Sitemap](${u}/sitemap.xml)
- [Robots Policy](${u}/robots.txt)
`;

export function GET(): Response {
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
