# Technical SEO Audit — konsilience.tech
Date: 2026-12-25
Scope: https://www.konsilience.tech (software/app development studio, Middle East focus: UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait)
Corpus reused from `docs/konsilience.tech-audit/raw/`: homepage.html, homepage.json, robots.txt, sitemap-discovery.json, crawl-summary.json (153 pages crawled, crawl_complete=true, no blocking).

## Technical score: 84/100

---

## 0. Pre-verified facts (per task instructions, not re-tested in depth here)
- `/locations/dubai` → 301 → `/ae` (re-verified below with more detail).
- `konsilience.net` eventually redirects to `.tech` (re-verified, full chain documented below).
- `/qa` and `/om` hub pages and their service sub-pages return 200 on the live site — confirmed already, so the rest of this audit is against current deployed code, not stale code.

---

## 1. Crawlability — PASS (minor notes)

**robots.txt** (`docs/konsilience.tech-audit/raw/robots.txt`, live-fetched 2026-12-25): well-formed, `Allow: /`, blocks `/thank-you`, `/admin`, `/api/*`, explicitly allows `/api/media/`. Declares `Sitemap: https://www.konsilience.tech/sitemap.xml`. Explicit per-bot blocks for Googlebot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, anthropic-ai, Google-Extended, Applebot-Extended, cohere-ai, OAI-SearchBot, Claude-SearchBot — all set to `Allow: /`, i.e. the site is open to AI crawlers and answer engines as well as classic search. No issues.

**Sitemap** (`docs/konsilience.tech-audit/raw/sitemap-discovery.json` + live re-check): `sitemap.xml` declared in robots.txt, returns HTTP 200, `kind: urlset`, `valid: true`. Live re-check: 160 `<url>` entries, `<lastmod>` values present and current (samples from 2026-08-10 through 2026-11-28, i.e. genuinely maintained, not a stale/static dump). `sitemap_index.xml`, `sitemap-index.xml`, `wp-sitemap.xml` fallbacks all correctly 404 (no stray legacy sitemap files). `uncrawled_sitemap_urls: []` in crawl-summary.json — every sitemap URL was reached by the crawler. PASS.

**noindex / crawl directives**: Homepage `meta_robots` = `index, follow; googlebot: index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1` (from `page_checks.py` on `homepage.html`). Same directive on both ME pages spot-checked (`/ae/mobile-app-development-company-dubai`, `/qa/software-development-company-qatar`). `ai_directive_pages: []` in crawl-summary.json — no pages found with conflicting AI-crawler-specific meta directives. PASS.

**404 handling**: `https://www.konsilience.tech/this-page-does-not-exist-xyz` returns a genuine HTTP 404 (verified live), not a soft-404 (200 with "not found" copy). PASS.

**Orphan pages**: `crawl-summary.json` reports `orphan_urls: []`, `orphans_verified: true`, `unverified_orphan_candidates: []`. No orphan pages in the 153-page crawl. PASS.

---

## 2. Old `/locations/<country>` redirect mapping — PARTIAL FAIL (High)

Task asked to verify `/locations/dubai` → `/ae` and check for additional slugs / redirect chains. Live checks (2026-12-25):

| Old URL | Result |
|---|---|
| `/locations/dubai` | **301** → `location: /ae` (single hop, no chain) |
| `/locations/uae` | **301** → `location: /ae` (single hop) |
| `/locations/saudi-arabia` | **301** → `location: /sa` (single hop) |
| `/locations/riyadh` | **404** (no redirect) |
| `/locations/jeddah` | **404** |
| `/locations/doha` | **404** |
| `/locations/qatar` | **404** |
| `/locations/muscat` | **404** |
| `/locations/oman` | **404** |
| `/locations/bahrain` | **404** |
| `/locations/manama` | **404** |
| `/locations/kuwait` | **404** |
| `/locations/kuwait-city` | **404** |
| `/locations/abu-dhabi` | **404** |
| `/locations/sharjah` | **404** |

**Finding**: the redirect map under `/locations/` only covers `dubai`, `uae`, and `saudi-arabia`. Every other plausible old city/country slug for the current target markets (Qatar, Oman, Bahrain, Kuwait, and other UAE emirates) returns a plain 404 via the Next.js dynamic route `/locations/[slug]` (confirmed by `x-matched-path: /locations/[slug]` and `x-nextjs-prerender: 1` in the response headers — this is a catch-all that 404s unknown slugs, it is not a generic server error page).

No redirect chains (301→301) were found for any mapped slug — each resolves in exactly one hop. This part of the pre-verified claim holds.

**Caveat on severity**: I queried the Wayback Machine CDX API for `konsilience.tech/locations/*` and got zero archived snapshots, so I cannot confirm from public archives whether `/locations/qatar`, `/locations/oman`, `/locations/bahrain`, `/locations/kuwait`, etc. ever existed as live, linked, or indexed URLs on the old site. If they were never published/indexed, the 404s are harmless. If any were indexed or externally linked (check Google Search Console's "Pages → Not found (404)" report and the historical backlink profile, which this audit has no access to), each one is a dead end for any inbound link equity or bookmarked/indexed URL for a target market the business is actively expanding into (Qatar, Oman, Bahrain, Kuwait). Given the business is explicitly repositioning toward these markets, recommend adding `qatar`, `doha`, `oman`, `muscat`, `bahrain`, `manama`, `kuwait`, `kuwait-city` to the same redirect map proactively, even without confirmed prior indexing — it is a one-line defensive fix and removes ambiguity.

**Recommendation**: extend the `/locations/[slug]` redirect map (or middleware rewrite) to cover all GCC country/city slugs with 301s to the corresponding `/<country-code>` hub, mirroring the existing `dubai→/ae`, `uae→/ae`, `saudi-arabia→/sa` pattern.

---

## 3. `konsilience.net` → `.tech` redirect chain — PASS, but 2 hops (Medium)

Live re-check of the full chain (`curl -sIL`):

1. `https://konsilience.net/` → **308** → `https://www.konsilience.net/`
2. `https://www.konsilience.net/` → **301** → `https://www.konsilience.tech/`
3. `https://www.konsilience.tech/` → **200**

Confirms the task's assumption: the chain does reach `.tech`, not just stop at `.net`. However it is a 2-hop redirect (apex→www on .net, then www.net→www.tech), each hop costs latency and a small amount of link-equity dilution per Google's redirect guidance (minor — Google says equity loss from redirects is negligible today, but 2 hops is still more than necessary).

**Recommendation** (Low/Medium priority, this is a legacy domain not the primary property): collapse to a single hop, `https://konsilience.net/*` → `https://www.konsilience.tech/*` directly (and same for `www.konsilience.net`), unless `www.konsilience.net` needs to stay addressable for other reasons.

---

## 4. Security / Transport — PASS (one Low item)

From `transport_check.py https://www.konsilience.tech`:
- TLS: valid Let's Encrypt cert, `TLSv1.3`, not expired, **56 days until expiry** (2027-02-20) — fine for now, standard Let's Encrypt 90-day auto-renewal cadence, just noting the number since it's close enough to be worth monitoring if auto-renewal ever fails.
- Cert SAN only covers `www.konsilience.tech` (`covers_sibling: false`); the apex `konsilience.tech` is served by a different/no cert context but the apex→www HTTP redirect still completes correctly (`sibling_resolves: true`, `same_final_url: true`), so this is not a user-facing problem.
- HTTP→HTTPS: single 308 hop, permanent, same host. PASS.
- HSTS: present, `max-age=63072000; includeSubDomains; preload`, meets preload requirements, no gaps.
- `X-Content-Type-Options: nosniff` present. PASS.
- `X-Frame-Options: DENY` present. PASS.
- `Referrer-Policy: strict-origin-when-cross-origin` present. PASS.
- `Permissions-Policy` present (camera, microphone, geolocation, payment, usb all denied).
- **CSP is Report-Only only** (`Content-Security-Policy-Report-Only` header, no enforcing `Content-Security-Policy` header) and includes `'unsafe-inline'` in `script-src`. **Low severity** per the scanner, but worth noting: nothing is currently blocked if a script injection occurred, the policy only logs. Recommendation: once the Report-Only policy has been running clean for a monitoring period, promote it to an enforcing `Content-Security-Policy` header and work toward removing `'unsafe-inline'` from `script-src` (nonces/hashes).

---

## 5. On-page checks (49-check `page_checks.py`) — homepage + 2 ME pages

### Homepage (`docs/konsilience.tech-audit/raw/homepage.html`)
- Title: "Konsilience | AI-First Digital Engineering & Product Studio" (59 chars) — within range.
- Meta description: 142 chars — within range.
- Canonical: `https://www.konsilience.tech` — self-referencing (trailing-slash-only difference, treated as self per the tool's canonical logic).
- `meta_robots`: index,follow (no blocking).
- `hreflang_count: 0` on the **homepage** — no hreflang block present even though the site targets multiple country markets with distinct hub pages (`/ae`, `/sa`, `/qa`, `/om`, `/bh`, `/kw`). See §7 note below; full hreflang validation is deferred to the `seo-hreflang` sub-skill per standard process, but flagging that the homepage itself has zero hreflang annotations is in scope here.
- 1 JSON-LD block, valid, types: ContactPoint, ImageObject, Organization, PostalAddress, ProfessionalService, PropertyValue, SoftwareApplication, WebSite.
- Word count: 3,313 — not thin.
- 40 images, 0 missing alt, 0 missing dimensions.
- DOM: 5,844 nodes, max depth 21, one `<svg>` element with 226 direct children (wide-DOM finding, Low — Lighthouse flags >60 direct children as a layout-cost risk).
- **Medium finding**: first content image (`/images/us/acic.jpg`) is `loading="lazy"`. This image is very likely the LCP candidate (first image in main content); lazy-loading it delays its fetch and therefore LCP. **Recommendation**: remove `loading="lazy"` from the first above-the-fold image (or more precisely from whichever element Chrome's LCP detector picks on this template) and consider `fetchpriority="high"` on it instead.
- 1 heading-level skip (Low, accessibility-flavored, not an SEO blocker).
- Findings summary: Critical 0, High 0, Medium 1, Low 2 of 49 checks.

### `/ae/mobile-app-development-company-dubai`
- Title: "Mobile App Development Company Dubai, UAE | Konsilience" (55 chars).
- Meta description: 146 chars, mentions UAE PASS, Telr, Arabic RTL, Dubai PDPL — market-specific, not generic boilerplate.
- Canonical: self-referencing, correct.
- `hreflang_count: 10`.
- 2 JSON-LD blocks, valid; structured-data types detected by `render_page.py`: BreadcrumbList, Country, FAQPage, ListItem, Offer, OfferCatalog, Question, Service.
- Word count: 1,117.
- Rendering: `mode_used: "raw"` — page is server-rendered, no Playwright/JS execution needed to see full content (good for all crawlers, including non-JS AI bots).
- Findings: 1 Low (heading-level skip). Critical 0, High 0, Medium 0.

### `/qa/software-development-company-qatar`
- Title: "Software Development Company Qatar | Konsilience" (48 chars).
- Meta description: 136 chars, mentions Qatar PDPPL — market-specific.
- Canonical: self-referencing, correct.
- `hreflang_count: 11`.
- 2 JSON-LD blocks, valid; same structured-data type set as the AE page (BreadcrumbList, Country, FAQPage, ListItem, Offer, OfferCatalog, Question, Service).
- Word count: 687 — lower than the AE page but above the thin-content threshold (200 words) used by `page_checks.py`; crawl-summary.json's separate "thin_pages_under_300w" list does **not** include this URL (it does include `/om` and `/bh`, see §6).
- Findings: 1 Low (heading-level skip), 1 Low (`<head>` has 61 direct children — wide-DOM, harmless). Critical 0, High 0, Medium 0.

---

## 6. Content/indexability notes carried over from crawl-summary.json

- **Duplicate H1** (`crawl-summary.json`): `/om` and `/om/software-development-company-oman` both have H1 "Custom Software Development Company in Oman". Live title-tag check shows the **titles differ** (`/om` = "Software & ERP Development Company Oman | Konsilience"; the sub-page = "Software Development Company Oman | Konsilience") so these are not fully duplicate pages, but the identical H1 on a country hub and its own service sub-page is a minor on-page duplication signal worth a unique H1 on one of the two (Low priority).
- **Thin pages (<300 words)** per crawl-summary.json: `/about/team`, `/bh`, `/blog`, `/careers`, `/careers/backend-engineer-golang`, `/careers/motion-graphics-designer`, `/compliance`, `/free-seo-audit`, `/om`, `/security`, `/terms`. Of these, `/bh` and `/om` are country hub pages for two of the six target GCC markets — worth flagging as Medium: these hubs are thinner than the AE/QA hubs and may be newer/less fleshed out, consistent with the ME expansion being in progress. Legal/boilerplate pages (`/terms`, `/security`, `/compliance`) being short is normal and not an issue.
- No duplicate titles, no duplicate descriptions, no missing titles, no missing descriptions, no broken internal links, no redirect chains anywhere in the 153-page crawl (`crawl-summary.json`).

---

## 7. Hreflang — deferred, one fact flagged

Per process, detailed hreflang validation (pair completeness, x-default, self-reference, language/region code correctness) is deferred to the `seo-hreflang` sub-skill. Fact gathered here for hand-off: homepage has `hreflang_count: 0`; `/ae/...` has 10; `/qa/...` has 11. The inconsistency between the homepage (0) and the country hub/service pages (10–11) should be the first thing the hreflang sub-skill checks — if the site intends regional hreflang targeting, the homepage is currently excluded from that annotation.

---

## 8. Mobile-friendliness signals

- `has_viewport: true` on homepage and both ME pages checked (standard `<meta name="viewport">` present).
- No separate `m.` mobile domain; single responsive codebase (Next.js, same markup served to all UAs — `mode_used: "raw"`, no device-based variation detected).
- No technical blockers found for mobile usability from source inspection (no fixed-width layout flags, no interstitials detected in the HTML).
- Full tap-target/viewport-overflow testing requires a rendered mobile viewport screenshot pass, which is outside this deterministic HTML-source check; if available, cross-reference against the `seo-visual` sub-skill output for this site.

---

## 9. Core Web Vitals — PARTIAL: no live PSI/CrUX data available (data-access issue, not a site defect)

**Important caveat**: the task instructions stated the PSI API key is configured and `google_auth.py --check` shows "PSI and CrUX OK". I ran that check and it does report:
```
[OK] PageSpeed Insights v5
[OK] Chrome UX Report (CrUX) API
```
However, when I actually called `pagespeed_check.py` against the homepage, both the PSI and CrUX calls failed with `"API key not valid. Please pass a valid API key."` Inspecting `~/.config/claude-seo/config.json` (or equivalent) shows the configured value is literally the placeholder string `"PASTE_API_KEY_HERE"`, not a real key. So `google_auth.py --check`'s "[OK]" appears to only check that *a* value is present/non-empty for those fields, not that it's a working key. **No real PageSpeed Insights lab data or CrUX field data could be retrieved for the homepage or either Middle East page.** This should be corrected (a real Google API key needs to be pasted into the claude-seo config) before CWV numbers can be reported with real data; I did not invent numbers in its place.

**Source-inspection-based CWV risk assessment instead** (no synthetic lab run performed; this is qualitative, based on HTML/response inspection only):
- **LCP risk — Medium**, homepage only: the first content image is `loading="lazy"` (see §5), which is a known LCP-delaying anti-pattern if that image is the LCP element. The ME pages checked did not show this specific pattern in their findings list.
- **LCP risk — Low**, general: all three pages checked are server-rendered (`mode_used: "raw"`), avoiding the common CSR-driven LCP delay of waiting for client-side JS/hydration before content paints. `X-Nextjs-Prerender: 1` on homepage headers confirms static/ISR prerendering is in use, which is favorable for LCP/TTFB.
- **CLS risk — Low**: 0 images missing explicit dimensions across all pages checked (`missing_dimensions: 0`), which is the most common source of layout shift from late-loading images; no evidence of dimension-less images that would cause shift.
- **INP risk — not assessable from static HTML.** INP depends on runtime JS execution cost and event-handler responsiveness, which cannot be measured from source inspection; this requires either real PSI lab data or field CrUX data, neither of which could be retrieved (see above). No estimate is given — flagging the gap rather than guessing.
- One general diagnostic from the HTML: the homepage DOM has 5,844 nodes with a 226-child `<svg>` — large inline SVGs with many child nodes can be a modest main-thread/parse cost on low-end mobile devices, which is a plausible (not measured) contributor to INP on interaction-heavy sections of the page if that SVG is interactive; if it's a static decorative illustration, this is low-risk.

**Action needed from the user/site owner**: provide a valid Google Cloud API key with PageSpeed Insights API and Chrome UX Report API enabled, then re-run `pagespeed_check.py` for the homepage and the two ME pages to get real LCP/INP/CLS lab and field numbers. Until then, Core Web Vitals in this audit are qualitative/source-based only, not measured.

---

## 10. Structured Data — presence confirmed (validity deep-check deferred to seo-schema)

- Homepage: 1 JSON-LD block, types Organization/WebSite/ProfessionalService/SoftwareApplication etc. — valid per `jsonld_invalid: 0`.
- `/ae/mobile-app-development-company-dubai`: 2 JSON-LD blocks including Service, FAQPage, BreadcrumbList, Offer, OfferCatalog, Country — valid.
- `/qa/software-development-company-qatar`: same type set, 2 blocks, valid.
- Per standard process, exhaustive schema.org property-level validation (required fields, Rich Results eligibility) is left to the `seo-schema` agent; this audit only confirms presence and JSON parse-validity.

---

## 11. IndexNow protocol — NOT IMPLEMENTED (Low/Medium)

- No IndexNow key file found at `https://www.konsilience.tech/indexnow.txt` (404) — a common default location, though the key can be hosted at any path as long as it's referenced correctly.
- robots.txt does not reference an IndexNow key.
- **Finding**: no evidence IndexNow is implemented. Given the site is actively publishing/updating country-market pages (sitemap lastmod shows recent edits through 2026-11-28), implementing IndexNow would let changes reach Bing/Yandex/Naver near-instantly instead of waiting for their own crawl schedule. Low priority for Google traffic (Google doesn't consume IndexNow) but worth it for Bing given AI answer engines (Copilot, etc.) lean on Bing's index.

---

## Prioritized issues

**Critical**: none.

**High**:
1. `/locations/<slug>` redirect map only covers `dubai`, `uae`, `saudi-arabia`; every other GCC city/country slug (qatar, doha, oman, muscat, bahrain, manama, kuwait, kuwait-city, abu-dhabi, sharjah) 404s instead of redirecting to the new `/<country-code>` hub. Add all current target-market slugs to the map. (§2)

**Medium**:
2. First above-the-fold image on homepage is `loading="lazy"`, a likely LCP-delaying anti-pattern. Remove lazy-loading / add `fetchpriority="high"` on the LCP candidate image. (§5, §9)
3. `/bh` and `/om` country hub pages are thin (<300 words) compared to `/ae`/`/sa`/`/qa` equivalents — flesh out content to match the more developed hubs, consistent with the Middle East expansion. (§6)
4. PageSpeed Insights / CrUX API key in the claude-seo config is a placeholder (`PASTE_API_KEY_HERE`), not a working key — no real CWV lab/field data was obtainable this run despite `google_auth.py --check` reporting "[OK]". Needs a real key before CWV can be measured instead of estimated. (§9)
5. `konsilience.net → .tech` redirect is a 2-hop chain (apex→www.net, then www.net→www.tech). Collapse to one hop. (§3)

**Low**:
6. CSP is Report-Only only, not enforced; also uses `'unsafe-inline'` in `script-src`. Promote to enforcing once validated, and work toward removing `unsafe-inline`. (§4)
7. Duplicate H1 "Custom Software Development Company in Oman" on both `/om` and `/om/software-development-company-oman`. Differentiate one H1. (§6)
8. Homepage has `hreflang_count: 0` while country/service pages have 10–11 — inconsistent hreflang coverage; hand off to `seo-hreflang` sub-skill for full validation. (§7)
9. No IndexNow key/implementation found. Add for faster Bing/Yandex/Naver pickup of updated pages. (§11)
10. TLS cert for `www.konsilience.tech` expires in 56 days (2027-02-20) — routine Let's Encrypt renewal window, just noting for monitoring, not an active problem. (§4)

---

## Evidence index (file paths / URLs cited above)
- `docs/konsilience.tech-audit/raw/robots.txt`
- `docs/konsilience.tech-audit/raw/sitemap-discovery.json`
- `docs/konsilience.tech-audit/raw/crawl-summary.json`
- `docs/konsilience.tech-audit/raw/homepage.html`, `docs/konsilience.tech-audit/raw/homepage.json`
- `docs/konsilience.tech-audit/raw/ae-mobile-app.html` (newly fetched this run, raw/SSR HTML of `/ae/mobile-app-development-company-dubai`)
- `docs/konsilience.tech-audit/raw/qa-software.html` (newly fetched this run, raw/SSR HTML of `/qa/software-development-company-qatar`)
- Live curl checks against `https://www.konsilience.tech/locations/*`, `https://konsilience.net`, `https://www.konsilience.tech/sitemap.xml`, `https://www.konsilience.tech/this-page-does-not-exist-xyz`, `https://www.konsilience.tech/indexnow.txt` (2026-12-25)
- `transport_check.py https://www.konsilience.tech` output (2026-12-25)
- `page_checks.py` output for homepage.html, ae-mobile-app.html, qa-software.html
- `pagespeed_check.py https://www.konsilience.tech/` output — failed, `"API key not valid"` (2026-12-25)
- Wayback Machine CDX API query for `konsilience.tech/locations/*` — zero results (2026-12-25)
