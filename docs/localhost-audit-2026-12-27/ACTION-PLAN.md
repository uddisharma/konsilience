# Action plan (local audit, 2026-12-27)

All items are in the codebase. One at a time, with your OK before each.

## Quick wins (days 1-7)
| # | Fix | Effort | Skill | Verify |
|---|---|---|---|---|
| 1 | Shorten 8 titles over 60 chars; lengthen 2 under 30 | Low | /seo-content | page_checks shows no `title-too-long`/`title-too-short` |
| 2 | Shorten 3 descriptions over 160; lengthen 8 under 90 | Low | /seo-content | no `meta-description-*` findings |
| 3 | Point blog links at final URLs (`/services/cloud-services`, `/services/devops`) | Low | direct edit | no 301 in internal links |
| 4 | Add width/height to the 10 pages' images | Low | /seo-images | no `images-missing-dimensions` |
| 5 | Set `og:url` equal to the canonical on 10 pages | Low | /seo-technical | no `og-url-differs-from-canonical` |

## Strategic (weeks 2-8)
| # | Fix | Effort | Depends on | Verify |
|---|---|---|---|---|
| 6 | Fix `x-default` on the 49 country service pages (point at the same page or a real language selector) | Medium | none | hreflang return links all reciprocal |
| 7 | De-duplicate service and industry page text (start with `managed-devops` / `observability-and-sre`) | High | your content decisions | overlap under about 40% |
| 8 | Expand `/security` and the thin pages (careers, team, blog index) | Medium | real facts from the team | word count and a clear answer for visitors |
| 9 | Scope the two `SoftwareApplication` blocks to pages about those products | Low | none | schema validator |

## 30-day recheck
Run this audit again on the deployed site with Search Console and PageSpeed keys, so Core Web Vitals, indexing and rankings are measured, not assumed.
