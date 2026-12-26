# Duplicate-content plan: service and industry pages (2026-12-27)

Plan only. No page was changed. Measured on the local build (23 service pages, 18 industry pages), splitting each page by section and counting text (8-word runs) that also appears on 40% or more of the other pages.

## What repeats
| Block | Pages | ~Words | Identical? |
|---|---|---|---|
| Related work (services) / Success stories (industries) | 23 / 18 | ~400 | 92% |
| Our process | 23 | ~64 | 100% |
| Why choose Konsilience | 23 | ~63 | 100% |
| Engagement models | 23 | ~63 | 100% |
| Compliance-aware engineering (industries) | 18 | ~109 | 100% |
| Why Konsilience (industries) | 18 | ~72 | 100% |

About 55% of an average service page (1,078 words) is shared across pages. The unique text is only about 230 words per page (intro, what's included, related services).

## Root cause of the biggest block
Each page shows 3 projects: first those tagged with that service or industry, then the first projects in the catalog to fill up. Only 4 service names and a handful of industries have any tagged projects, so the filler wins:
- 19 of 23 service pages show the same three: AIVA, Omnichannel Helpdesk, Legal Practice Suite.
- 14 of 18 industry pages show the same three.
Each card carries about 130 words of project summary, so about 400 identical words per page. Code: `app/services/[slug]/page.tsx` line 66 and `app/industries/[slug]/page.tsx` line 58.

## Options for the project block (your call)
- **A. Show only relevant projects.** Pages with no tagged project show a one-line link to the portfolio instead of cards. Removes about 400 duplicate words from about 19 + 14 pages. Pages get shorter.
- **B. Compress the cards** on filler pages to title and one line (about 40 words). Keeps the visual proof, removes most duplication.
- **C. Tag projects to more services and industries,** so more pages get genuinely relevant work. Needs your decision on which project demonstrates which service. Best result, most effort.
- **D. Leave as is.**

## Not touched without your say-so
- The shared process, why-choose and engagement blocks are normal template text, low risk.
- The industries "Compliance-aware engineering" block makes compliance statements. Any rewording follows your "built to, not certified" rule and goes through a numbered keep / reword / remove list first.
- Growing the unique text (about 230 words per page) needs real facts from your team: scope, tools, outcomes per service. I won't invent them.
