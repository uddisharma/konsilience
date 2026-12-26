# Konsilience: local SEO audit (2026-12-27)

**Scope:** the code as served by the local dev server (`http://localhost:3000`), not the live site. 158 unique pages from the sitemap were downloaded and checked offline with the SEO skill's `page_checks.py --file` (47 checks per page), plus custom passes for schema, hreflang, internal links and text overlap. The skill's own fetchers refuse `localhost`, so nothing here came from a live crawl.

## Verdict
**Estimated score: about 85/100 on what could be measured locally.** No Critical or High findings in the page-level checks. The real weaknesses are repeated text across template pages and hreflang `x-default` pointing at a page that doesn't link back. The rest is small metadata tidying.

| Category | Weight | Score | Basis |
|---|---|---|---|
| Technical SEO | 22% | 88 | Self canonicals on all 158, valid sitemap, strong security headers, hreflang present; x-default problem on 49 pages |
| Content Quality | 23% | 72 | Service pages overlap about 60% (up to 74%), industries about 58% |
| On-Page SEO | 20% | 90 | No missing or duplicate titles/descriptions, one H1 on every page; 8 long titles, 8 short descriptions |
| Schema | 10% | 90 | Valid JSON-LD on all pages, no invalid blocks; same product schema repeated site-wide |
| Performance (CWV) | 10% | not measured | Dev server only; no real or lab data |
| AI Search Readiness | 10% | 90 | `llms.txt` present, AI crawlers allowed in robots.txt |
| Images | 5% | 85 | 629 images, 0 missing `alt`; 10 pages have images without dimensions |

The score is computed over the 90% of weight that could be measured. It is not comparable with the 78/100 from the 25 Dec live audit, which used a different method.

## Coverage and limits
- **Not measured:** Core Web Vitals, rankings, traffic, backlinks, keyword volume, what Google has actually indexed. No Search Console, PageSpeed or paid-tool data was used.
- **Dev server:** `Cache-Control: no-store` and similar headers come from `next dev`, so I did not judge them.
- **Canonicals and sitemap point at `www.konsilience.tech`,** which is correct for production. I checked them as written.
- **No page crawl of the live site,** so live-only problems (redirects, deployment state, the Arabic `lang` fix) are not covered.

## Findings

### Medium
1. **Service and industry pages share most of their text.** Average 8-word overlap: services 60% (max 74%, `managed-devops` vs `observability-and-sre`), industries 58% (max 68%), Saudi country pages 32%, UAE 25%, AI pages 38%, blog 16%. This is the largest content risk. The earlier audit's pending item 6 is still open. Pages that are mostly the same text compete with each other and give Google little reason to rank any one.
2. **hreflang `x-default` points to `/services` on 49 country service pages.** `/services` doesn't link back, so those hreflang sets are one-way. Google ignores annotations without return links. `x-default` normally points to the same content (or a language picker), not a different hub page.
3. **8 titles are over 60 characters** (6 blog posts, `/products`, `/bh/hire-dedicated-developers`) and **2 are under 30** (`/cookie-policy`, `/privacy-policy`).
4. **3 meta descriptions are over 160 characters** and **8 are under 90** (the longer list matches pending items 12 and 13).
5. **10 pages have images with no width and height** (blog index and posts, `/delivery`, `/ride-hailing`), which can shift the layout while loading.
6. **`/security` has only 171 words** (thin). `/careers/*`, `/about/team`, `/terms`, `/blog`, `/careers` and `/compliance` run 211 to 276 words.

### Low
7. **49 pages skip a heading level** (for example h2 then h4). All 49 were also found by the design audit.
8. **`og:url` differs from the canonical on 10 pages** (blog index, careers jobs, compliance, cookie, FAQ, how-we-work, privacy, terms, `/about/team`).
9. **First image in `main` is lazy-loaded on 14 pages** (homepage, about, blog, `/delivery`, `/ride-hailing` and others). I checked the homepage: it is a below-the-fold phone mockup, not the visible hero, so this is probably a false positive. Please spot-check the others.
10. **Two internal links go to redirecting URLs** (`/services/cloud-services` and `/services/devops`, both 301), found in `devops-observability-consulting`. Link to the final URL.
11. **Every page has two `SoftwareApplication` blocks** (Trasys AI and AIVA), even legal pages. It is valid but not tied to the page's content. There is no `aggregateRating` or price in them, so no unsupported claims.
12. **`/careers` title words don't appear in the visible text.**

### What's in good shape
- Every page: one `<h1>`, a title, a meta description, a self-referencing canonical, `lang`, charset and viewport.
- No duplicate titles or descriptions across 158 pages. No `noindex` pages in the sitemap.
- JSON-LD parses on every page: Organization, WebSite, ProfessionalService, BreadcrumbList on all; Service (107), FAQPage (101), BlogPosting, JobPosting, Course where they fit.
- 629 images, none without `alt`.
- Headers include HSTS (preload), CSP, `X-Frame-Options: DENY`, `nosniff`, a strict Referrer-Policy and a Permissions-Policy.
- `robots.txt` allows Googlebot and the major AI crawlers and blocks `/admin`, `/thank-you` and `/api/*`. `llms.txt` exists and its facts match the schema.

## Raw data
`raw/pages/` (HTML), `raw/headers/`, `raw/checks/` (one JSON per page), `raw/urls.txt`, `raw/robots.txt`, `raw/llms.txt`.
