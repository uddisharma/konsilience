# Konsilience.tech — Full SEO Audit (2026-12-25)

Scope: live site www.konsilience.tech + current `master` branch. 153 pages crawled (sitemap: 160 URLs, 149 in-sitemap). 8 specialist passes: Technical, Content, Schema, GEO, Agentic, Cluster, SXO, Visual. No paid rank/traffic tool was available (no GSC/GA4 service account, PSI/CrUX key is a placeholder) — no rankings, traffic, or search volume numbers are claimed anywhere below; where a number would normally come from those tools, it is marked "not measured."

## Score: 78 / 100

| Category | Weight | Score | Why |
|---|---|---|---|
| Technical SEO | 22% | 84 | Clean sitemap/robots, good redirects for AE/SA, but GCC `/locations/*` redirect map incomplete, PSI key not real, hreflang missing on homepage |
| Content Quality | 23% | 70 | OM/BH/KW/QA hubs thin (<400w), "compliant" wording inconsistent in 7+ places |
| On-Page SEO | 20% | 82 | 0 duplicate titles/descriptions across 153 pages; a few over/under-length meta descriptions |
| Schema | 10% | 95 | Valid, address/phone/FAQ facts all match visible content; nothing broken |
| Performance (CWV) | 10% | — (not measured) | PSI/CrUX key invalid; only qualitative signals (lazy-loaded LCP image) |
| AI Search Readiness (GEO+Agentic) | 10% | 88 | Excellent crawler access + llms.txt; brand doesn't surface in AI-grounding test queries (off-site gap) |
| Images | 5% | 90 | No missing-alt issues surfaced in crawl |

Performance ka weight baaki categories me proportionally redistribute kiya gaya hai kyunki real CWV data nahi mil paya.

## Live vs Code
Confirmed: live site par latest code hai. `/qa`, `/om`, aur `/ae|/sa` ke `/ar` Arabic variants sab 200 return karte hain. **Exception**: aaj commit kiya gaya Arabic `lang="ar" dir="rtl"` fix (commit `498005f`) abhi push/deploy nahi hua — live par abhi bhi `<html lang="en">` hai (visual audit se confirmed).

## Critical
1. **Arabic pages ka `<html lang>` galat hai on live** — `/ae/mobile-app-development-company-dubai/ar` aur Saudi wala `lang="en"`, no root `dir="rtl"`. Fix committed locally, push/deploy pending. (Technical + Visual)

## High
2. **GCC `/locations/*` redirect map adhoora hai** — sirf dubai/uae/saudi-arabia redirect karte hain; `/locations/qatar`, `/locations/oman`, `/locations/bahrain`, `/locations/kuwait` aur city variants (doha, muscat, manama, kuwait-city) sab 404. (Technical)
3. **Oman, Bahrain, Kuwait, Qatar hub pages thin content** — 259-373 words (crawler ka own threshold 300w cross nahi karte OM/BH). AE (1733w) aur SA (1163w) ke comparison me bahut kam. (Content, SXO)
4. **"Compliant" wording inconsistency** — `/qa` meta description "Qatar PDPPL compliant" likhta hai; `lib/regionalServiceData.ts` me 7+ jagah "compliant"/"comply strictly" certification-jaisi language hai, jabki company certified nahi hai (memory rule ke against). (Content)
5. **PSI/CrUX API key placeholder hai** — `~/.config/claude-seo` me `PASTE_API_KEY_HERE` — asli Core Web Vitals kabhi measure nahi ho paaye is audit me. (Technical)
6. **Arabic coverage sirf 2 pages tak limited** — 20 ME commercial pages me sirf Dubai mobile-app aur Saudi mobile-app ka `/ar` hai; Qatar/Oman/Bahrain/Kuwait ka koi Arabic version nahi. Competitor (PerfectionGeeks) RTL/bilingual ko Bahrain market me apna core differentiator bana raha hai. (Cluster)
7. **Konsilience brand AI grounding test queries me surface nahi hua** — 6 Search & Entity Grounding queries (Dubai/Qatar/Saudi context) me brand nahi dikha, sirf GoodFirms listing discoverable thi — off-site authority gap, technical issue nahi. (GEO)

## Medium
8. `konsilience.net` → `.tech` redirect 2 hops leta hai (308 → .net www → 301 → .tech www); 1 hop me collapse ho sakta hai. (Technical)
9. Homepage par `hreflang` count 0 hai jabki `/ae`, `/qa` jaise pages par 10-11 — inconsistent. (Technical)
10. Qatar/Oman/Bahrain/Kuwait me "hire-dedicated-developers" page missing hai, jabki 7 doosre countries (AU, CA, DE, UK, US, AE, SA) ke paas hai. (Cluster)
11. CSP sirf Report-Only hai, enforce nahi ho raha; `unsafe-inline` bhi hai. (Technical)
12. 3 Saudi sub-pages ki meta description 165-208 chars (SERP-safe limit se zyada); 6 blog posts ki description <90 chars (kam use). (Content)
13. `/om` aur uske service sub-page ka H1 duplicate hai. (Technical/SXO)
14. Off-site profiles (LinkedIn, Clutch exact URL) WebSearch se verify nahi ho paaye — manual check recommended. (GEO)

## Low
15. No IndexNow implementation (Bing/Yandex ke liye). (Technical)
16. llms.txt me 13 malformed-link bullets (plain URL, markdown link format nahi) — cosmetic. (Agentic)
17. No author/last-updated byline on service pages — authority signal weak. (GEO)
18. Homepage ticker/marquee desktop par left-edge clipped dikh raha hai — confirm intentional hai ya overflow bug. (Visual)
19. Mobile announcement-bar close "X" button WCAG 2.2 touch-target minimum (24px) ke border par hai. (Visual)

## Already Good
- Sitemap valid, 160 URLs, fresh lastmods, koi orphan page ya broken internal link crawl me nahi mila.
- 153 pages me 0 duplicate titles, 0 duplicate meta descriptions.
- Organization/address/phone schema 100% consistent (Jind address) har page par.
- robots.txt sab major AI crawlers (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, etc.) ko explicitly allow karta hai; llms.txt present aur comprehensive hai.
- `/locations/dubai`, `/locations/uae`, `/locations/saudi-arabia` redirects sahi (1-hop, no chains).
- FAQ pricing claims (AED figures) schema aur visible page content me match karte hain — koi mismatch nahi.
- Security headers strong (HSTS preload, X-Frame-Options DENY, nosniff); TLS 1.3, cert valid tak 2027-02-20.
- "Built to SOC2/HIPAA" jaisi sahi framing zyadatar jagah use ho rahi hai (US, BH, OM pages).

## Top 10 Actions (priority order)
1. Arabic `lang/dir` fix push + deploy karo (commit already ready).
2. `/locations/*` redirect map me qatar/oman/bahrain/kuwait + city slugs add karo.
3. OM/BH/KW/QA hub pages ka content 500-600+ words tak expand karo (jaisa AE/SA hai).
4. Saari "compliant"/"comply strictly" instances ko "built to" framing me rewrite karo (7+ places in `lib/regionalServiceData.ts` + security/digital pages).
5. Asli PSI/CrUX API key config karo taaki real Core Web Vitals measure ho sakein.
6. Qatar/Oman/Bahrain/Kuwait ke liye Arabic `/ar` pages banao.
7. OM/BH/KW/QA ke liye "hire-dedicated-developers" page add karo.
8. Off-site profiles (LinkedIn, Clutch, GoodFirms listing) GCC hub coverage ke saath update/verify karo.
9. `konsilience.net` redirect ko 1-hop me collapse karo; homepage hreflang add karo.
10. CSP ko Report-Only se enforce mode me le jao (unsafe-inline hataane ke baad).

## Not Checked / Limitations
- Real Core Web Vitals (LCP/INP/CLS field data) — PSI/CrUX key invalid.
- Google Search Console indexation status, GA4 traffic — koi credential nahi.
- Live search rankings ya keyword volumes — koi paid tool nahi, sirf WebSearch fallback (null numeric fields).
- Backlink profile — Bing Webmaster key missing, sirf Common Crawl tier.
- Har single page individually audit nahi hui; 153-page crawl + targeted samples (home, /ae, /sa, /qa, /om, /bh, /kw, hub service sub-pages, /ar pages, /contact) cover kiye gaye.

Per-specialist detail: `docs/konsilience.tech-audit/findings/*.md`. Fix-kit CSV: `docs/konsilience.tech-audit/fixes/04-titles-and-descriptions.csv`. Screenshots: `docs/konsilience.tech-audit/screenshots/`.
