# Keyword clusters and overlap check (local, 2026-12-27)

Based on the title, H1 and description of all 158 local pages, plus a count of links between page bodies. **Not measured:** search volume, difficulty, rankings and SERP overlap. This run used no paid tool and no web search, so every "conflict" below is about what the pages say they target, not what Google does with them. Nothing was changed.

## 1. Pages competing for the same terms

### A. AIVA (the case you asked about): four places, two domains
| Page | Targets today | Intent |
|---|---|---|
| aiva.konsilience.tech (separate site, not in this repo, not checked) | the product itself | product / buy |
| `/aiva` | "Multilingual AI Voice Agent for Calls" | product overview |
| `/portfolio/aiva` | "AIVA Case Study: AI voice agent" | case study |
| `/sa/voice-ai-agent-development-saudi-arabia` | "AI Voice Agent Development Saudi Arabia" | hire us to build one |
| `/ai/conversational-ai` | "Conversational AI Solutions & Development" (voice and chat) | service |

Three pages put "AI voice agent" in the title. Suggested ownership:
- **aiva.konsilience.tech:** the product term and buying questions: "AI receptionist", "AI phone answering", by business type (clinics, salons, restaurants, hotels).
- **`/aiva`:** "AIVA by Konsilience" and the multilingual angle, as the overview that links to the product site.
- **`/portfolio/aiva`:** case-study intent only: "AIVA case study", "how we built a phone agent". Today its title leads with "AI voice agent", which is the `/aiva` term. This is the cleanest first change.
- **`/sa/voice-ai-agent-development-saudi-arabia`:** hire-us intent, Arabic and Saudi: keep, it is different intent. Link it to `/aiva` as "our own product".
- **`/ai/conversational-ai`:** the broad term (voice and chat). Keep.

### B. Country hub vs its mobile-app page: 8 pairs
Each hub title and each mobile-app page title both target "mobile app development" for the same place, for example `/uk` "Software & Mobile App Development UK & London" and `/uk/mobile-app-development-company-london`. Applies to `/ae /uk /us /ca /au /sa /qa /bh`. Suggested split: the hub owns "software development company [country]" (software, AI, dedicated developers), and the mobile-app page owns "mobile app development company [city]".

### C. Three agent pages
`/ai/agentic-ai` ("Agentic AI Solutions & Development"), `/services/ai-solutions` ("Enterprise AI & Agentic Solutions") and `/services/ai-agents-and-workflow-automation` ("AI Workflow Automation Services"). Already partly separated by the earlier fix. Remaining overlap is the word "agentic" in the `ai-solutions` title. Low priority.

### Not conflicts (flagged by the scan, fine)
Industry pages (shared "AI & Software Engineering" suffix, different industry each), cross-country pages (different place each), portfolio case studies (shared "Case Study").

## 2. Cluster structure as it exists
| Hub | Spokes | Note |
|---|---|---|
| `/services` | 23 service pages in 5 categories | now each has its own FAQ |
| `/services/ai-solutions` | `/ai/*` (5), `/services/ai-*` | the old `/ai` page redirects here |
| `/industries` | 18 industry pages | |
| `/{country}` hubs (11) | 60 service pages plus 2 Arabic | one hub per country |
| `/blog` | 7 posts | thinnest cluster; `docs/brief/konsilience_blog_clusters.md` already plans two to start |
| `/products` | Trasys, AIVA, the ride-hailing and delivery apps | |

## 3. Internal links (page bodies only, excluding header and footer)
- **23 of 158 pages** have fewer than 3 body links to them. They are mostly legal, careers, about and `/blog` pages, which are linked from nav and footer, so this is a weakness, not orphans.
- **Worth strengthening:** `/products` (2 body links), `/trasys` (4), `/aiva` (4), `/blog/rag-architecture-patterns` (2), `/security` (0 from bodies).
- **Healthy:** `/portfolio/aiva` (63), `/services/ai-solutions` (29), `/ai/agentic-ai` (20).

## 4. Content gaps
The blog cluster brief already covers these. Per your own note there, check real demand in Search Console before writing, and add original data. I have no volume numbers, so I am not ranking them.

## 5. Order I would do things
1. `/portfolio/aiva` title and description (case-study intent only).
2. The 8 hub vs mobile-app title pairs.
3. Add body links to `/products`, `/trasys`, `/aiva` and the RAG post.
4. Blog cluster 1, after you confirm real demand.
