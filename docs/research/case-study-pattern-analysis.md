# Case study pattern analysis (2026-12-27)

One case study page from each of 10 software studios and AI companies, read in full, plus Appinventiv (row 11), which blocked the fetch and is summarised from search results only. Section order, length and proof elements were measured from the page HTML (word counts are approximate and include captions).

| # | Company | Page | Words | Section order | Proof elements |
|---|---|---|---|---|---|
| 1 | Apptension | Expo Dubai 2020 | ~920 | About, Challenge, Process, Solution, Related projects, CTA | Scale in the title (2 million users); short blocks of 30-75 words |
| 2 | thoughtbot | Closeknit Health | ~710 | Page is built from short blocks (only one H2, so the order was not measured); industry, timeline and team terms appear | Outcome in the title; a quote was detected by text check |
| 3 | 10Clouds | Trust Stamp | ~1,450 | Introduction and goals, Challenge, Process, Experience, Business impact, Other case studies, CTA | Client quote; 3 sub-cases under Challenge |
| 4 | Brainhub | Big Four company | ~3,280 | Project overview, Introduction, Start, 3 projects, Partnership, Transfer, Learnings, CTA | Overview facts; "Learnings" closing section |
| 5 | Miquido | Skyscanner | ~1,310 | Introduction, Challenges (3), Solutions (4), Results (3), CTA | Numbers in the title (1M users, one third of the business) |
| 6 | Vercel | OpenEvidence | ~1,410 | Intro, 5 outcome-led sections, Contributors, CTA | Headline figure in the title (650K doctors, 90% drop in spend); quote |
| 7 | Retool | DoorDash | ~1,100 | Background, About, Challenge, Solution, Result, More stories | Before/after in the title (two months to hours); quote |
| 8 | Zapier | Synthesia | ~1,310 | Intro, Challenge, Solution, Results, Second story, CTA | Quote; short, labelled blocks |
| 9 | Intercom | Birdie Care | ~1,990 | At a glance, Challenge, Solution, Key results, Obstacles, Approach, Future, CTA | Facts block, results block, obstacles section |
| 10 | Anthropic | T-Mobile | ~2,030 | 4 outcome-led sections, The results, Related stories | Quote; results section near the end |
| 11 | Appinventiv | Several (Promise Time, Americana, YouCOMM, KFC, MyExec, JobGet) | not measured | Challenge, Solution, Impact (from a search summary; the site refused an automated fetch, so the pages were not read) | Headline figures per project (accuracy, orders, response time). Its own pages give different figures for the same project, so none are quoted here |

## What they agree on

1. **Hero states the outcome or the scope in plain words**, often with one number (Apptension, Miquido, Vercel, Retool, Zapier).
2. **Facts about the project** (industry, services, stack, timeline, team) appear in about half of them; Intercom has an explicit "At a glance" section and Brainhub a "Project overview". This was found by keyword check, not by reading each layout.
3. **Challenge, then solution, then results**, in that order, in 6 of 10 (Miquido, Retool, Zapier, Intercom, 10Clouds, Apptension, the last two with a "Process" step between and Apptension without a results section). Vercel and Anthropic use outcome-led headings instead; Brainhub is a long project history.
4. **A section on obstacles** (Intercom "Overcoming obstacles", Brainhub "Learnings").
5. **Length:** 700 to 3,300 words, median about 1,360. Each section is 50 to 250 words.
6. **Ends with related case studies and one call to action** ("Want to talk about your project?", "Let's build something great").
7. **A client quote** in most of them. This is a text check only (8 of 10 matched), so treat it as approximate.

## What none of them do

All ten report measured results. None is at the design stage. So for our four designs the results section says "Not measured yet", lists what will be measured and how, and states the size of the test. We have no client, so there is no quote and no client logo, and we invent neither.

## Template used for the four AI automation designs

Hero (name and one sentence) / At a glance (who it helps, service, status, test plan, stack, results) / Challenge (one H2 that states the point) / Solution (six steps, the worked example, concept screen) / How it is put together (diagram) / Hard parts and how they are handled / The results (not measured yet, and how it will be tested) / Tech stack / Next case study / More case studies / Call to action.

Page titles are 50 to 54 characters and descriptions 141 to 149, set in `lib/designStudies.ts`.
