# Structured Data (JSON-LD) Audit — konsilience.tech

Scope: homepage, `/ae/mobile-app-development-company-dubai` (+ `/ar` variant), `/qa/software-development-company-qatar`, `/contact`, cross-checked against `raw/crawl-summary.json` `schema_types` for all 151 crawled pages.

## 1. Detection summary

Every crawled page carries a shared `@graph` block (`Organization`, `WebSite`, `ProfessionalService`, `SoftwareApplication`) plus page-specific blocks. Observed combinations:

| Page | Schema types present |
|---|---|
| `/` | Organization, WebSite, ProfessionalService, SoftwareApplication |
| `/ae/mobile-app-development-company-dubai` | + BreadcrumbList, Service, FAQPage |
| `/ae/mobile-app-development-company-dubai/ar` | + BreadcrumbList, Service, FAQPage (Arabic) |
| `/qa/software-development-company-qatar` | + BreadcrumbList, Service, FAQPage |
| `/contact` | + BreadcrumbList, ContactPage, LocalBusiness |

Format: JSON-LD throughout (no Microdata/RDFa found). `@context` is `https://schema.org` everywhere. Good baseline — no deprecated types (`HowTo`, `SpecialAnnouncement`, `CourseInfo` etc.) are used anywhere in the crawl.

## 2. Validation results

### 2.1 Shared `Organization` / `WebSite` / `ProfessionalService` / `SoftwareApplication` block
Present identically on all 4 sampled pages (and, per `schema_types` in `crawl-summary.json`, on every other crawled page).

- ✅ Valid JSON-LD syntax on all 4 fetches (`render_page.py --json-ld-output` reports `"valid": true` for every block).
- ✅ `@context` = `https://schema.org`.
- ✅ Required `Organization` properties present: `name`, `url`.
- ✅ Absolute URLs throughout (logo, sameAs, aiva.konsilience.tech).
- ✅ **Address consistency confirmed**: `PostalAddress` (`1034/25, Ground Floor, Bhatnagar Colony, Jind, Haryana, 126102, IN`) is byte-identical across `Organization`, `ProfessionalService`, and the `/contact` page's `LocalBusiness` entity, on every one of the 4 sampled pages. No drift found.
- ✅ `telephone`/`email` in schema (`+91 82838 81336`, `+1 509 253 1672`, `sales@konsilience.tech`) match the numbers/email visibly rendered on `/contact` ("+91 82838 81336 (India)", "+1 509 253 1672 (US)", `sales@konsilience.tech`) and in the homepage HTML. **Pass — no phantom contact data.**
- ⚠️ `foundingDate: "2026"` — a bare year is valid ISO 8601, but confirm this is the intended incorporation year before shipping (currently matches "today" in the environment, which reads as suspicious if the company predates this year — **flagged for client confirmation**, not altered here since it cannot be independently verified from the crawl).
- ⚠️ `sameAs` link check: `linkedin.com/company/konsilience`, `instagram.com/konsilience`, `youtube.com/@konsilience`, `github.com/trasys` all return HTTP 200. `clutch.co/profile/konsilience` and `goodfirms.co/company/konsilience-private-limited` returned **HTTP 403** to an automated fetch — consistent with normal bot-protection on those directory sites, not necessarily broken links. **Recommend a manual click-check** of both URLs before relying on this report; do not treat the 403s as proof of a dead link.
  - Per prior confirmation on file, `github.com/trasys` as a `sameAs` for Konsilience is correct and should be kept.
- ℹ️ `ProfessionalService` has no `priceRange` or `openingHours` — optional, not required; `openingHours` does appear on the `/contact` `LocalBusiness` node (`Mo-Fr 09:30-18:30`) which is fine since that's the correct node for it.
- ℹ️ `SoftwareApplication` (AIVA) has no `offers` or `aggregateRating`. `offers`/pricing is a reasonable addition but no price for AIVA was found anywhere in the crawled content, so it is listed under **TO CONFIRM** rather than invented. `aggregateRating`/`Review` is intentionally **not** recommended here — see §4.

### 2.2 `/ae/mobile-app-development-company-dubai` and `/ar` variant — Service + FAQPage + BreadcrumbList
- ✅ Valid JSON-LD, `Service.areaServed` = Country "United Arab Emirates", `hasOfferCatalog` with 6 well-formed `Offer`/`Service` sub-items.
- ✅ `BreadcrumbList` matches the page's actual breadcrumb (Home → United Arab Emirates → Mobile App Development Company in Dubai, UAE).
- ✅ Arabic variant (`/ar`) correctly sets `inLanguage: "ar"` on `Service` and `FAQPage`, and the `BreadcrumbList`/`Service`/`FAQPage` text is a genuine Arabic translation (not copy-pasted English, not machine-garbled) matching the Arabic visible page.
- ✅ **FAQPage price-claim check**: the EN answer "A production-grade mobile app with Konsilience typically ranges between 35,000 AED and 95,000 AED ($9,500 – $26,000 USD) ... Equivalent local Dubai agencies routinely quote 90,000 AED to 250,000 AED" is reproduced **verbatim** in the page's rendered/visible FAQ text (confirmed via `render_page.py` extracted text). The Arabic version states the same figures (35,000–95,000 AED / $9,500–$26,000 USD) consistently. **No undisclosed or mismatched pricing found.**
- ⚠️ **FAQPage rich-result status**: Google retired FAQ rich results for all sites (May 7, 2026). This markup is now **Info priority only** — it carries no Google SERP benefit anymore (any AI/GEO surfacing benefit is unconfirmed). Recommend keeping the on-page FAQ content (it's useful, accurate copy) but **do not expect/report a rich-result impact**, and do not invest further effort expanding FAQPage markup for SERP purposes.
- ℹ️ These are marketing-authored company FAQs, not user-submitted Q&A, so **QAPage is not the correct replacement type** here — there's no better Google-rewarded schema to substitute.

### 2.3 `/qa/software-development-company-qatar` — Service + FAQPage + BreadcrumbList
- ✅ Valid JSON-LD. `areaServed` = Qatar. `hasOfferCatalog` with 3 relevant offers.
- ✅ FAQ answers reference Qatar's PDPPL (Law No. 13 of 2016), NAPS, and Fawran — no price figures are stated in this page's FAQ, so there is nothing to reconcile against on-page pricing disclosure (unlike the Dubai page).
- ⚠️ Same FAQPage Info-priority note as §2.2 applies.

### 2.4 `/contact` — ContactPage + LocalBusiness + BreadcrumbList
- ✅ Valid JSON-LD. `LocalBusiness.address` matches the Organization address exactly (see §2.1).
- ✅ `telephone`, `email`, `openingHours` all match the visibly rendered contact block.
- ℹ️ The page also renders a visible "Common Questions" mini-FAQ (delivery timelines, tech stack, security/compliance, MVP timeline) that is **not** marked up as FAQPage. Given FAQPage no longer drives Google rich results, **this is not worth adding** — flagged only as an informational note, not a missing opportunity.
- ⚠️ The visible page text states compliance mapping "(GDPR, HIPAA, SOC 2 and more)" — this is page copy, not schema, so it's outside this schema audit's scope, but it echoes a standing project note that Konsilience is not SOC2/HIPAA-certified; worth a quick check that this phrasing says "mapping to" rather than implying certification (content/legal issue, not a JSON-LD defect).

## 3. Cross-page consistency check (all 151 crawled URLs)

Per `raw/crawl-summary.json` `schema_types`, the shared Organization/WebSite/ProfessionalService/SoftwareApplication graph is present on effectively every crawled page, and regional Service+FAQPage+BreadcrumbList patterns repeat consistently for other country pages (AU, BH, OM, etc.) and the `/ar` pages follow the same pattern as the UAE `/ar` page sampled here. No page was found with a divergent address block in the sampled set; a full byte-diff of all 151 pages' address blocks was not performed (only the 4 requested pages + homepage were pulled in full), so if a full-crawl diff is wanted, that is a follow-up, not a finding here.

## 4. Review/AggregateRating jurisdiction check

No `Review` or `AggregateRating` schema exists anywhere in the sampled graphs. None is being recommended here. This is intentional: Konsilience's registered address is in India, not a restricted jurisdiction from the skill's "RESTRICTED BY JURISDICTION" list, so there is no blocking jurisdiction issue — but no rating data was found anywhere in the crawl to verify, so nothing is proposed regardless (verified-facts gate).

## 5. Missing opportunities (new schema worth adding)

1. **BreadcrumbList on the homepage and `/contact`'s root-level pages that lack it** — already present on `/contact` and the regional Service pages; confirm it's present site-wide (seen on sampled pages, not exhaustively diffed across all 151).
2. **`Offer`/pricing on `SoftwareApplication` (AIVA)** — no price was found anywhere in the crawl for AIVA, so this is listed under TO CONFIRM rather than fabricated.
3. **FAQPage** — no new FAQPage markup is recommended anywhere given the Google retirement; existing FAQPage blocks are flagged Info-priority only, not removed (the content itself is good and accurate).

## TO CONFIRM (not emitted in any .jsonld fix — needs client verification)
- `Organization.foundingDate: "2026"` — confirm this is the correct incorporation year.
- `sameAs` entries for Clutch and GoodFirms — confirm both profile URLs are live and correctly spelled (automated fetch got HTTP 403 from both, likely bot protection, not necessarily broken — please click-check manually).
- AIVA (`SoftwareApplication`) pricing/offer details, if Google-facing `Offer` markup is ever desired — no figure found in the crawl to use.

## Fix files
No `.jsonld` fix files were generated this round. Rationale: every schema block sampled is already syntactically valid, uses current (non-deprecated) types, and every checkable fact (address, phone, email, FAQ pricing) matches the live page. The only action items are (a) an informational downgrade of existing FAQPage's expected SERP value, and (b) manual verification of two `sameAs` links and the `foundingDate` value — none of which should be shipped as new markup until confirmed, per the verified-facts gate. If the client confirms the TO CONFIRM items above, a follow-up pass can add an `Offer` block for AIVA.
