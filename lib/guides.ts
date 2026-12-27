// The "app like X" guides and the products they show, and where else on the site they are linked from.
// Every guide links up to its product and across to the other guide; these lists add the links into them.

export type GuideLink = { title: string; text: string; href: string };

export const UBER_GUIDE: GuideLink = { title: "How to launch an app like Uber", text: "The three apps, the rules you set and the steps to first trips.", href: "/app-like-uber" };
export const TALABAT_GUIDE: GuideLink = { title: "How to launch an app like Talabat", text: "The four apps, the rules you set and the steps to first orders.", href: "/app-like-talabat" };

const GULF = new Set(["ae", "sa", "qa", "bh", "kw", "om"]);

/** Guides for a service page: app building services get both. */
export const SERVICE_GUIDES: Record<string, GuideLink[]> = {
  "web-and-mobile-apps": [UBER_GUIDE, TALABAT_GUIDE],
  "saas-and-mvp-development": [UBER_GUIDE, TALABAT_GUIDE],
};

/** Guides for a country service page: app and delivery app pages get the Uber guide, and the Gulf also gets Talabat. */
export function regionalGuides(country: string, service: string): GuideLink[] {
  if (!/^(mobile-app|delivery-app)-development/.test(service)) return [];
  const gulf = GULF.has(country);
  if (service.startsWith("delivery-app")) return gulf ? [TALABAT_GUIDE, UBER_GUIDE] : [UBER_GUIDE];
  return gulf ? [UBER_GUIDE, TALABAT_GUIDE] : [UBER_GUIDE];
}

/** Blog posts shown under "Related insights" on service pages, by service slug. */
export const SERVICE_POSTS: Record<string, string[]> = {
  "web-and-mobile-apps": ["app-development-cost-2026", "design-systems-that-scale"],
  "saas-and-mvp-development": ["app-development-cost-2026", "design-systems-that-scale"],
  "ai-solutions": ["agentic-ai-enterprise-playbook", "rag-architecture-patterns"],
  "ai-agents-and-workflow-automation": ["agentic-ai-enterprise-playbook", "rag-architecture-patterns"],
  "rag-and-knowledge-assistants": ["rag-architecture-patterns", "agentic-ai-enterprise-playbook"],
  "cloud-cost-optimization": ["cloud-cost-optimization-guide"],
  "cloud-migration": ["cloud-cost-optimization-guide", "modernize-legacy-without-downtime"],
  "legacy-modernization": ["modernize-legacy-without-downtime"],
};

/** Blog posts for the "app like X" guides. */
export const GUIDE_POSTS = ["app-development-cost-2026"];
