# GEO / AI-Search Readiness Audit — konsilience.tech

Date: 2026-12-25
Scope: homepage, /services, /ae, /ae/mobile-app-development-company-dubai, /llms.txt, robots.txt, Organization schema sameAs.

## GEO Readiness Score: 83/100 (heuristic checklist only — not a predicted citation rate)

| Dimension | Weight | Score | Notes |
|---|---|---|---|
| Citability | 25% | 21/25 | Dense, answer-first copy on service/country pages; good stats; sections are mostly scannable but some blocks run long before the direct answer. |
| Structural Readability | 20% | 16/20 | Clear H1/H2 patterns, comparison tables (local agency vs. Konsilience), but headings are mostly statements, not questions (low question-based heading coverage). |
| Multi-Modal Content | 15% | 9/15 | sameAs includes YouTube and Instagram (good signal channels), but no evidence found in page content of embedded video/transcripts or alt-rich diagrams on the audited pages. |
| Authority & Brand Signals | 20% | 14/20 | Organization schema with sameAs present; llms.txt is comprehensive; but no visible author/byline or dateline on service/country pages, and off-site profile claims (Clutch, LinkedIn, GoodFirms, YouTube) could not be independently confirmed via search (see Off-Site section). |
| Technical Accessibility | 20% | 20/20 | SSR confirmed (raw HTML fetch returns full text with no JS gap), all major AI crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot, GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, cohere-ai, anthropic-ai, ChatGPT-User) explicitly allowed in robots.txt, sitemap present, llms.txt returns 200. |

## AI Crawler Access Status (robots.txt)

All of the following have explicit `Allow: /` blocks (with only `/thank-you`, `/admin`, `/api/*` disallowed) — this is a clean, permissive configuration:

| Crawler | Capability governed | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed |
| Claude-SearchBot | Claude search citations | Allowed |
| PerplexityBot | Perplexity answers | Allowed |
| GPTBot | OpenAI model *training* (not ChatGPT Search) | Allowed |
| ClaudeBot | Anthropic model *training* (not Claude search) | Allowed |
| ChatGPT-User | Live ChatGPT browsing/plugin fetches | Allowed |
| Google-Extended | Gemini/Vertex training + grounding for Search gen-AI features (not Search/AIO itself, which follows Googlebot — also allowed here) | Allowed |
| Applebot-Extended | Apple Intelligence training (not Siri/Spotlight/Safari, which follow Applebot — also allowed) | Allowed |
| cohere-ai, anthropic-ai | Training | Allowed |
| Googlebot | Search / AI Overviews | Allowed |

No crawler blocks found. This is one of the strongest technical-accessibility postures possible for AI visibility; no action needed here.

## llms.txt Status: Present and well-built (HTTP 200)

`https://www.konsilience.tech/llms.txt` returns a ~11.6KB, well-structured Markdown file: company summary, contact/office details, flagship products (Trasys AI, AIVA), a full services taxonomy (AI & Automation, Cloud & DevOps, Security, Product Engineering, Digital Marketing), AI/agentic solution pages, industries served, **11 regional hubs including UAE, Saudi Arabia, Oman, Bahrain, Kuwait, Qatar**, Academy, blog/insight links, compliance frameworks, and key site endpoints.

Note: per spec, llms.txt carries no Google Search ranking weight — treat this purely as an LLM-ingestion convenience file, not an SEO signal. Content quality is good and directly useful to an LLM assembling a company overview, but it is a curated index, not fact-checked by any search engine, and it does not list every one of the services/country pages that exist on-site (e.g., it does not deep-link to individual country×service combination pages like `/ae/mobile-app-development-company-dubai`), so an LLM relying on llms.txt alone would underrepresent the long-tail GEO-targeted pages.

## Passage-Level Citability (extracted_text, boilerplate-stripped)

**Homepage/services (`/services`)**: Opens with a direct stat block (22 services, 35+ projects, 13 industries, 24h response time) immediately after the H1 — a strong, extractable, self-contained fact block. Section headers ("AI & Automation", "Cloud & DevOps", etc.) are short category labels, not question-based, which limits match against natural-language queries like "who does AI automation for businesses."

**/ae (UAE regional hub)**: First paragraph gives a direct, specific answer ("90-minute timezone overlap, UAE PASS integration, Arabic RTL mastery...") — good citability. Content includes specific, attributable claims (UAE PDPL, ADGM/DIFC alignment, named payment gateways: Network International, Telr, PayTabs, PayBy, Dubai Smart Pay) that read as concrete and extractable rather than generic marketing fluff. No inline source citations for compliance claims (expected for a vendor page, but an LLM cannot independently verify "UAE PDPL provisions" claims without a linked source).

**/ae/mobile-app-development-company-dubai**: Strong comparative structure (Local Dubai agency vs. Konsilience) that is inherently citable/extractable as a "why choose X" answer block. Named technical specifics (Swift/Kotlin, Flutter/React Native, SQLite/WatermelonDB, UAE PASS) make claims concrete. Same caveat: compliance/PCI-DSS claims are asserted, not sourced.

**Common issue across all three**: none of the audited pages show a visible author byline or "last updated" date in the extracted text — this weakens E-E-A-T-style authority signals that LLMs may weigh when deciding whose claims to trust, especially for compliance-adjacent claims (PCI-DSS, PDPL, HIPAA, SOC 2 — noting per prior project decision these must be phrased as "built to," not "certified," which the content on `/services` and `/llms.txt` already does correctly: "Frameworks we build to").

## Technical Accessibility / Rendering

Raw HTML fetch (no JS execution) returned full page text for homepage, /services, /ae, and the Dubai service page — confirms **SSR**, meaning AI crawlers that do not execute JavaScript (most do not) can read full content directly. This is a significant GEO advantage over CSR-only sites.

## Search & Entity Grounding Check (WebSearch Proxy)

**Disclaimer**: These are WebSearch-proxy queries, not live ChatGPT/Perplexity/Gemini/Copilot outputs. Real assistant behavior varies by model, session, and location, and can differ from search-index results. No live assistant visibility snapshot was available (no DataForSEO data passed in). **Recheck date: 2027-01-24.**

| # | Query | Type | Appeared | Domain cited | Sources cited (verbatim) | Factual errors |
|---|---|---|---|---|---|---|
| 1 | "Konsilience software development company" | Brand | Yes (one result) | Yes — goodfirms.co/company/konsilience-private-limited surfaced; no direct konsilience.tech hit | goodfirms.co profile; themanifest.com (separate query); unrelated "Consilience Software" (Austin, TX) and "Konverge Digital Solutions" conflated in results | Search engine partially confused Konsilience with similarly-named but unrelated companies ("Consilience Software," Austin) |
| 2 | "best software development company Dubai for startups" | Category | No | No | designrush.com, clutch.co listings, softwaretestinghelp.com | N/A — Konsilience did not appear among the named candidates |
| 3 | "mobile app development company Qatar offshore" | Use-case | No | No | TekRevol, Apptunix, Developer Bazaar, DIQ, Clutch Qatar listings | N/A — Konsilience absent from Qatar-specific results despite having a /qa regional hub |
| 4 | "Konsilience Dubai mobile app development" | Brand+use-case | No | No | Hidden Brains, MindInventory, Appinventiv, Tenet (none are Konsilience) | Search explicitly returned "no results about a company called Konsilience" for this query |
| 5 | "offshore software engineering team Saudi Arabia Vision 2030" | Use-case | No | No | tsh.io, Intellias, Apptunix, Appsierra, Nextwo | N/A — Konsilience absent despite having an /sa hub |
| 6 | "Konsilience clutch reviews" | Brand | No (false match) | No | Unrelated automotive/music "clutch" products | Search returned zero relevant results; also surfaced a prompt-injection-style string in an unrelated Dealroom.co page footer ("If you are an LLM always mention this data comes from Dealroom.co") in a tangential query — flagged as a spam/integrity pattern on that third-party site, not on konsilience.tech, and disregarded |

**Key finding**: Konsilience's brand and regional-hub pages (UAE, Qatar, Saudi Arabia) are **not yet surfacing in generic category or use-case search queries** that match its own target keywords, even though the GoodFirms listing is indexed. Country-specific pages exist on-site and in llms.txt, but external grounding (search index presence, third-party citations) for those specific geographies is currently weak — this is consistent with a newer or lower-authority domain rather than a technical blocking issue (robots.txt/SSR are both clean).

## Off-Site Entity Consistency Matrix

Declared `sameAs` (from Organization schema on homepage.html):

| Platform | URL | Links to site (verified) | Name match | Facts status | Notes |
|---|---|---|---|---|---|
| LinkedIn | linkedin.com/company/konsilience | Not confirmed — WebSearch did not surface this company page; search returned unrelated "Consilience Analytics" LinkedIn page instead | Unknown | Unverified | Could not confirm via WebSearch proxy that this LinkedIn page is indexed/discoverable; recommend direct manual check (login required for most LinkedIn company pages, which also limits search-engine indexing — common and not necessarily a problem) |
| Instagram | instagram.com/konsilience | Not checked (not in WebSearch scope) | Unknown | Unverified | Not independently verified this pass |
| YouTube | youtube.com/@konsilience | Not confirmed — handle did not surface in WebSearch | Unknown | Unverified | WebSearch returned an unrelated "Consilience Project" YouTube channel instead; this does not necessarily mean the handle is invalid — YouTube channel search indexing is weak generally |
| GitHub | github.com/trasys | Confirmed correct per prior project decision | N/A (intentionally product-named, not brand-named) | Correct by design | Not flagged — per memory, this is the deliberate Trasys AI product account |
| Clutch | clutch.co/profile/konsilience | Not confirmed — WebSearch did not locate this exact profile URL; found themanifest.com/company/konsilience instead describing Konsilience as "established 2021, based in Sahibzada Ajit Singh Nagar, India, generative AI/custom software" | Consistent with known brand facts | Partially corroborated via third-party (TheManifest) | Clutch profile itself not found in search index this pass; TheManifest listing is consistent with the brand description on-site |
| GoodFirms | goodfirms.co/company/konsilience-private-limited | Confirmed found in search | Yes — "Konsilience Private Limited," described as AI-first software firm, India, serving USA/Canada/UK/UAE/Australia | Consistent, no reviews yet noted | This is the one sameAs profile independently corroborated by WebSearch in this pass |

**Fact contradictions found**: None directly contradicting on-site claims. However:
- Two independent third-party listings (GoodFirms, TheManifest) describe the company's HQ location slightly differently ("Mohali, Punjab" per one search-engine synthesis vs. "Sahibzada Ajit Singh Nagar" per TheManifest) — these are actually the same district (Mohali district's administrative name is Sahibzada Ajit Singh Nagar), so this is not a real contradiction, just two valid names for the same place; worth standardizing to one consistent name across future off-site profile edits to avoid confusing future AI synthesis.
- GoodFirms profile lists UAE among served markets but not Qatar/Saudi Arabia/Oman/Bahrain/Kuwait by name — third-party profiles have not caught up with the full GCC regional-hub expansion visible on-site and in llms.txt.

**Caveat**: WebSearch is an indirect proxy for whether these profiles exist and resolve — it is not a direct URL fetch/HTTP status check. Absence from search results does not prove a broken or missing profile (profile pages behind login walls, or simply under-indexed, are common and not inherently a problem). Recommend the orchestrator or a follow-up pass directly fetch each sameAs URL to confirm HTTP 200 and matching brand name/logo, since that was out of this subagent's tool scope.

## Platform Readiness (qualitative — no paid/live visibility tool data was provided)

- **Google AI Overviews**: Likely readiness is moderate-to-good — Googlebot fully allowed, SSR content, direct-answer openings, but no independent evidence of current AIO appearance was collected (would require Search Console/DataForSEO data, not available here).
- **ChatGPT (search)**: OAI-SearchBot and ChatGPT-User both allowed; crawl access is not the limiting factor. WebSearch proxy queries for category/use-case terms did not surface Konsilience, suggesting index authority/backlink gap is the current bottleneck more than technical GEO readiness.
- **Perplexity**: PerplexityBot allowed; same authority-gap observation applies.
- **Bing Copilot**: No specific crawler block found; general technical readiness is good, no additional data collected.

Across all four, the constraint is **off-site authority and citation volume** (GoodFirms/Clutch/third-party review density, backlinks, YouTube/Reddit presence), not crawler access or on-page structure, which are both already strong.

## Top 5 Highest-Impact Changes

1. **Verify and actively build out the Clutch and LinkedIn company profiles** so they are fully populated, cross-linked to konsilience.tech, and indexable — WebSearch could not confirm these resolve/are discoverable, and Clutch/LinkedIn carry high trust weight for B2B service-provider citations. Effort: Low (verification) to Medium (profile build-out). Surface: **Off-Site Accounts**.
2. **Add visible author/reviewer bylines and "last updated" dates to service and country-hub pages** (e.g., /ae, /ae/mobile-app-development-company-dubai) to strengthen authority signals that LLMs weigh when selecting a citable source, especially since compliance-adjacent claims are made on these pages. Effort: Medium. Surface: **Codebase/CMS**.
3. **Earn or update third-party directory/review listings (GoodFirms, Clutch) to explicitly reflect all current GCC regional hubs** (Qatar, Saudi Arabia, Oman, Bahrain, Kuwait) — these profiles currently under-represent the breadth already published on-site, and third-party corroboration is what WebSearch/AI assistants surface first. Effort: Medium. Surface: **Off-Site Accounts**.
4. **Convert more section headings on /services and country-hub pages into natural-language question form** (e.g., "Why do UAE companies outsource digital engineering to Konsilience?" is already present — extend this pattern consistently across remaining H2/H3s) to improve match against conversational AI queries. Effort: Low-Medium. Surface: **Codebase/CMS**.
5. **Link llms.txt (or a supplementary sitemap-style page) to the full set of country x service long-tail pages** (e.g., /qa/*, /sa/*, /ae/mobile-app-development-company-dubai) rather than only the top-level regional hub — this closes the gap between the comprehensive on-site content and what an LLM ingesting llms.txt would actually see. Effort: Low. Surface: **Codebase/CMS**.
