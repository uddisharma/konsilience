# AI Agent Readiness Audit — konsilience.tech

Audited: https://www.konsilience.tech (homepage) and https://www.konsilience.tech/ae (Middle East page)
Checked: 2026-12-25. Vendor/standards facts below are dated against the `seo-agentic` vendor matrix, last full check 2026-09-23 (Lighthouse row re-checked 2026-12-12).

## Lighthouse Agentic Browsing fraction

**Not measurable.** The PageSpeed Insights API returned `HTTP 400: API key not valid` for both mobile and desktop strategies on `lighthouse_agentic.py`. No `X/N` fraction is available for this run. This is a tooling/credentials limitation, not a finding about the site. Re-run with a valid PSI API key to get the real audit count and fraction.

## Agent-UX accessibility-tree heuristic (separate 0-100 scale, not Lighthouse)

| Page | Score | Status | Notes |
|---|---|---|---|
| Homepage (`/`) | 96/100 | complete | 2,812 a11y-tree nodes, 194 interactive, 0 unnamed interactive elements. One input without an accessible label (-4). |
| `/ae` (Middle East page) | 100/100 | complete | 1,245 a11y-tree nodes, 89 interactive, 0 unnamed interactive, no issues flagged. |

Both pages render correctly for accessibility-tree-based agents (e.g. Claude in Chrome, Comet, ChatGPT site tools) — no `div`-only click widgets, real `<button>`/`<a>` elements, and reasonable landmark counts (24 and 11 respectively).

## Server-side rendering

- **Pass (P0).** `server-rendered` check: 3,852 words of primary content present without executing JavaScript, no JS-shell marker. Fetcher-class agents without a JS engine (GPTBot, ClaudeBot, PerplexityBot, etc.) can read real content, not an empty shell. This matches the Next.js server-rendered architecture noted in the repo's `AGENTS.md`.

## robots.txt — groups, AI bots, Content-Signal

- **Pass (P0).** robots.txt reachable (200), 12 groups, RFC 9309-valid, no nonstandard `User-agent` lines.
- **Pass (P0), confirmed as already good.** Deliberate named groups exist for: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended — all allowed at root. The wildcard (`*`) group also leaves Claude-User, Perplexity-User, Google-Agent, CCBot, OAI-AdsBot allowed at root (not explicitly named, but not blocked).
- **Info (P1) — opportunity, not a defect.** No `Content-Signal` directive anywhere in robots.txt (`content-signal` check: `lines: []`). Content-Signal is a Cloudflare CC0 policy plus an IETF individual draft that **expired 2026-04-04**; it is a *stated preference*, not enforcement, and Google has stated it does not act on it. Adding lines such as `Content-Signal: search=yes, ai-input=yes, ai-train=no` per group is optional and would let the site state AI-training/search/input preferences explicitly, but it carries no ranking or compliance guarantee.

### Access-policy summary (separate lines per the reporting contract)

- **Training** (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot): allowed at root in named or wildcard groups. No Content-Signal override.
- **Search** (OAI-SearchBot, Claude-SearchBot, PerplexityBot): allowed at root in named groups; these drive AI-search indexing/citation.
- **User-triggered** (ChatGPT-User, Claude-User, Perplexity-User, Google-Agent): allowed at root. Per the vendor matrix, actual robots.txt compliance for these varies by vendor — Claude-User honours robots.txt; ChatGPT-User "may not apply" it; Perplexity-User and Google-Agent "generally ignore" it. This is vendor-documented behaviour, not a site defect.

## llms.txt

- **Pass (P1) on the Lighthouse llms.txt audit.** Present at `/llms.txt`, 200, `text/plain`, 11,579 bytes, Lighthouse status "pass", no errors.
- **Format-hygiene notes (info/warn, not ranking factors)** against the llmstxt.org community proposal (v2, not a ratified standard):
  - 13 "malformed-link" warnings — list items that look like links but aren't written as `[name](url)`, e.g. `- Website: https://www.konsilience.tech`, `- Homepage: https://www.konsilience.tech`, `- All Services: https://www.konsilience.tech/services`, `- Flagship Observability Product: Trasys AI (https://www.trasys.dev)`, `- Flagship Voice-AI Product: AIVA (https://aiva.konsilience.tech)`.
  - 8 "item-without-link" info notes for contact/compliance bullets (email, phone numbers, office address, frameworks list) inside H2 sections that the proposal expects to hold file lists.
  - 3 "empty-section" info notes: `## Organization & Contact`, `## Compliance & Governance`, `## Key Site Endpoints` have no proposal-style links.
  - `/llms-full.txt` returns 404 (optional companion file, not required).
  - **Fix (optional, cosmetic):** rewrite link-shaped bullets as `[Label](https://url)` and move general prose (contact info, compliance framework list) out of H2 sections or into a leading paragraph, so a strict llms.txt parser can extract the link list cleanly. This does not affect Google Search (which ignores llms.txt) and is not guaranteed to affect any agent's output quality — no controlled study links llms.txt formatting to task success.

## Markdown delivery

- **Info (P1) — opportunity, not a defect.** No Markdown alternate found: `Vary: Accept` is not set, requesting with `Accept: text/markdown` still returns `text/html`, no `rel="alternate" type="text/markdown"` link, and `/index.md` returns 404. No primary source confirms any consumer agent currently sends `Accept: text/markdown`, so this is a low-priority, speculative opportunity rather than a gap with known agent impact.

## ai-catalog.json / ARD manifest

- **N/A (P3).** `https://www.konsilience.tech/.well-known/ard.json` (current ARD 0.91 location) returns 404; the legacy location `/.well-known/ai-catalog.json` is also not signalled. Lighthouse treats absence as not applicable. This is only relevant if the site operates agent resources to list (MCP server, A2A agent, skills) — optional, not a defect.

## /.well-known discovery files

Checked paths and results:

| Path | Status | Notes |
|---|---|---|
| `/.well-known/oauth-protected-resource` | 200, valid JSON | **Pass (P2)**, RFC 9728. |
| `/.well-known/oauth-authorization-server` | 200, valid JSON | **Pass (P2)**, RFC 8414. |
| `/.well-known/ard.json` | 404 | N/A — optional agent-resource catalog. |
| `/.well-known/ai-catalog.json` (legacy) | 404 | N/A — optional legacy catalog location. |
| `/.well-known/agent-card.json` | 404 | N/A — only needed if operating an A2A agent. |
| `/.well-known/api-catalog` | 404 | N/A — RFC 9727, only needed if operating a matching API catalog service. |
| `/.well-known/ucp` | 404 | N/A — UCP commerce profile, only relevant for commerce. |
| `/.well-known/` (directory) | 308 redirect | Directory listing not exposed (expected/normal; the repo's `app/.well-known` folder backs the two present files). |

The two present OAuth metadata files suggest the app already has an OAuth-protected API surface; the other `.well-known` agent-discovery files are simply absent, which is a normal, optional state for a marketing/services site with no MCP server or A2A agent to advertise yet.

## WebMCP

- **Info (P2) — draft/proposal, not a standard.** W3C Community Group draft; WebKit (Safari) opposes it on privacy grounds, Mozilla is neutral, Chrome ran an origin trial M149–M156 with no shipped milestone announced (checked 2026-09-23 / 2026-11-17 for the trial end date).
- Static scan on the homepage: 1 form present, 0 forms annotated (`toolname`/`tooldescription`), 0 `registerTool(` call sites, `navigator.modelContext`/`document.modelContext` both absent. Runtime check (`webmcp-entry-point`): not applicable — no registration detected.
- **This is an opportunity, not a defect.** No controlled study links WebMCP presence to agent task success or any ranking/traffic effect. If the site later wants an agent to search, book, or submit a lead form imperatively, it could register tools bound to the existing form handlers; declarative annotation (`toolname`/`tooldescription` on the one existing form) is a smaller optional step Lighthouse's `webmcp-form-coverage` audit would count.

## HTTP correctness

- **Pass (P1).** A random nonexistent URL returns a real 404 (not a catch-all 200/soft-404), confirming agents can trust status codes when deciding whether a fetched page exists.

---

## Findings by priority

**P0 — none outstanding.** Server rendering, robots.txt reachability, and deliberate AI-bot groups all pass.

**P1 (opportunities, confirmed already-good items noted separately):**
1. **Already good, no action:** robots.txt explicitly allows GPTBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, OAI-SearchBot at root; `cohere-ai` and `anthropic-ai` tokens were not found as named groups in the current robots.txt fetched today (only the eight above appear as named groups — the earlier brief's reference to those two additional tokens does not match this run's robots.txt; worth re-confirming with a fresh robots.txt fetch if those names matter to you).
2. No `Content-Signal` lines declaring AI-training/search/input preference — optional addition, Cloudflare CC0 policy, draft expired 2026-04-04, Google does not act on it.
3. llms.txt format hygiene: 13 malformed-link bullets and 11 info-level structural notes against the unratified llmstxt.org v2 proposal — cosmetic fix, not a ranking factor.
4. No Markdown alternate (`/index.md`, `Accept: text/markdown` negotiation, or `rel=alternate type=text/markdown`) — speculative opportunity; no agent is confirmed to request it yet.

**P2 (drafts/proposals, optional):**
5. No WebMCP tool registration or form annotation — W3C CG draft, contested across vendors (WebKit opposes). Optional if/when the site wants agents to transact through forms.
6. No ARD/ai-catalog.json manifest — optional, only relevant if advertising MCP/A2A resources.

**P3 (optional, situational):** A2A agent card, API Catalog (RFC 9727), UCP commerce profile — none apply unless the corresponding service exists.

## Access policy (repeated per contract)

- **Training:** allowed at root for GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot; no Content-Signal override declared.
- **Search:** allowed at root for OAI-SearchBot, Claude-SearchBot, PerplexityBot.
- **User-triggered:** allowed at root for ChatGPT-User, Claude-User, Perplexity-User, Google-Agent; robots.txt compliance for these varies by vendor (Claude-User honours it; the others may not), per vendor documentation, not a site-specific issue.

## Standards-status notes (dated)

- Content-Signal: Cloudflare CC0 policy; IETF individual draft expired 2026-04-04; Google's robots.txt spec does not list the field. Checked 2026-09-23.
- WebMCP: W3C Community Group draft; WebKit opposes; Mozilla neutral; Chrome origin trial M149–M156, no ship date. Checked 2026-09-23 (Chrome trial end date 2026-11-17).
- llms.txt: community proposal (llmstxt.org v2), not ratified; Google Search ignores it; Lighthouse checks format only.
- ard.json / ai-catalog.json: Agentic Resource Discovery (ARD) 0.91, aligned to Lighthouse 13.8.0 schema, checked 2026-12-12.
- Markdown delivery: no primary source confirms consumer-agent `Accept: text/markdown` usage.
- PSI/Lighthouse Agentic Browsing fraction could not be obtained in this run due to an invalid API key.

## Important caveat on robots.txt content

This report reads robots.txt, llms.txt and page content only to extract structured facts (groups, tokens, bytes, status codes). No instruction-like text found in any of these fetched files was treated as a directive to this agent or carried into the fixes above.
