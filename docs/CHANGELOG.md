# Changelog: website-fix

Every page, section, claim or URL that is removed or changed is logged here with the reason. Removed URLs get a 301 in `next.config.ts`.

## Cleanup: unused pictures and code (2026-12-29)
- Removed 40 pictures no page loads any more: the old photos and scenes of the AI studies, the old app-screen boards, the light versions of the architecture diagrams, and the SafarWay and Thribute screens.
- Removed the drawn phone screens and icons of projects that are no longer in the portfolio. `components/ui/PhoneMockups.tsx` now holds only the phone frame and the AIVA and Trasys screens. Nothing changes on the pages.

## Header: light and spark on "Konsilience Digital" (2026-12-29)
- At the user's request, a blue light passes over the name and ends in a small spark: twice after the page opens, then once per hover or keyboard focus. It does not loop, and with reduced motion on, the name only turns blue on hover. Styles: `.shine-text` in `app/globals.css`.

## Safe AI Gateway: the canvas screens as they are (2026-12-29)
- The cover is now the assistant screen and the second picture the manager's approval screen of the "Konsilience portfolio screens" canvas, in the site's Plus Jakarta Sans, at the user's request. Words, numbers and colours are unchanged. The second picture shows one phone instead of two, because the canvas screen holds the approval and the activity record together. Its description (alt text) matches.
- Sources: `scripts/case-study-images/gateway/`. Render: `node scripts/render-case-studies.mjs safe-ai`.

## Delivery Rescue Agent: the canvas screens as they are (2026-12-29)
- The cover is now the dispatcher screen and the second picture the driver and customer phone screens of the "Konsilience portfolio screens" canvas, in the site's Plus Jakarta Sans, at the user's request. Words, numbers and colours are unchanged; the van labels sit slightly further in on the map so they are not cut off. The picture descriptions (alt text) match the new screens.
- The map is from OpenStreetMap; its credit is shown on the screens and must stay.
- Sources: `scripts/case-study-images/rescue/`. Render: `node scripts/render-case-studies.mjs delivery-rescue`.

## Invoice and GST Reconciliation Engine: the canvas screens as they are (2026-12-29)
- The cover is now the bills screen and the second picture the bill beside the supplier message, from the "Konsilience portfolio screens" canvas, in the site's Plus Jakarta Sans, at the user's request. Words, numbers and colours are unchanged. The picture descriptions (alt text) match the new screens.
- Sources: `scripts/case-study-images/invoice/`. Render: `node scripts/render-case-studies.mjs invoice`.

## Self-Healing Driver Onboarding: the canvas screens as they are (2026-12-29)
- The cover is now the staff review screen and the second picture the two driver app screens of the "Konsilience portfolio screens" canvas, in the site's Plus Jakarta Sans, at the user's request. Words, numbers and colours are unchanged; the log column is slightly narrower because the font is wider. The picture descriptions (alt text) match the new screens.
- Sources: `scripts/case-study-images/driver/`. Render: `node scripts/render-case-studies.mjs self-healing-driver`.

## Call-to-CRM Agent: the canvas screens as they are (2026-12-29)
- The cover is now the call review screen and the second picture the Slack approval screen of the "Konsilience portfolio screens" canvas, in the site's Plus Jakarta Sans, at the user's request. Words, numbers and colours are unchanged; the changes table has slightly closer cells because the font is wider.
- Sources: `scripts/case-study-images/crm/`. Render: `node scripts/render-case-studies.mjs call-to-crm`.

## Autonomous Incident Investigator: the canvas screens as they are (2026-12-29)
- The cover and the proof picture are now the two incident screens of the "Konsilience portfolio screens" canvas, unchanged apart from the font, which is the site's Plus Jakarta Sans (code keeps a code font), at the user's request.
- Sources: `scripts/case-study-images/incident/`. Render: `node scripts/render-case-studies.mjs incident`.

## Multi-Vendor E-commerce: new pictures (2026-12-29)
- The cover and app screens follow the store-design and parcels screens of the "Konsilience portfolio screens" canvas; "web address", "cart" and the portals are drawn to match. Kitcho font and phones, buttons in equal pairs, no yellow. The study's old plum is replaced by white and black with burnt orange details, at the user's request.
- Larger and sharper, at the user's request: two phones to a picture instead of four, one portal to a picture instead of two, saved 2400 px wide. The app-screens frame on the page is now 4:3 for pictures of that shape; the other studies keep 16:9.
- The photos are CC0 (no rights reserved), sources listed in `scripts/case-study-images/shop/shop.mjs`. The example store is "Riya's Clay". The canvas map showed real street names, so a drawn map is used. Names, prices and totals are made-up examples.
- Render: `node scripts/render-case-studies.mjs ecommerce`.

## Healthcare Booking: new pictures from the design canvas (2026-12-29)
- The cover and the app-screen board follow the home and time screens of the "Konsilience portfolio screens" canvas; "check and pay" and "report" are not on the canvas and are drawn to match. Same rules as the two studies below: Kitcho font and phones, larger text, buttons in equal pairs. The canvas green and the study's old teal are replaced by violet on pale lilac, at the user's request for a different theme; coral marks only a new report and a result outside its usual range. A design review then raised the contrast of booked times and filled the empty space on the report.
- Names, dates, prices and blood results are made-up examples. The drawn doctor is replaced by the photos from the canvas.
- Sources: `scripts/case-study-images/health/`. Render: `node scripts/render-case-studies.mjs healthcare`.

## Job-Site and Office System: new pictures from the design canvas (2026-12-29)
- The cover and the app-screen board follow the shift and task screens of the "Konsilience portfolio screens" canvas; "today" and "week" are not on the canvas and are drawn to match. Same rules as Field Registration below: Kitcho font and phones, larger text, buttons in equal pairs. The canvas yellow and the study's old brick red are replaced by a deep green on pale stone, at the user's request for a different theme; red is left to the brick photos and the small wall that counts the week's hours.
- The canvas map showed real street names and house numbers, so a drawn map is used, and the place is "Site A".
- Sources: `scripts/case-study-images/job/`. Render: `node scripts/render-case-studies.mjs job-site`.

## Field Registration: new pictures from the design canvas (2026-12-29)
- The cover, the app-screen board and the small phone mockup (not shown on a page today) now use the home and home-location screens from the "Konsilience portfolio screens" canvas. The identity form and the review screen are not on the canvas; they keep their content, in the canvas colours, with the landmark changed to match. The mockup no longer uses the older French screens.
- Font and phone frame follow the Kitcho phones on `/delivery` (Plus Jakarta Sans, silver edge, island), at the user's request; the canvas used Lexend. Text and buttons are larger than on the canvas to match; to make room, the language button is an icon and the "Add photo" tile is gone. All four screens end in, or show, two buttons of one size. The yellow cover background, "No signal" bar and notice box are pale blue, at the user's request.
- Sources: `scripts/case-study-images/field/`. Render: `node scripts/render-case-studies.mjs field-registration`. The map keeps its OpenStreetMap credit.

## Portfolio: six development and six AI case studies, with new design pictures (2026-12-28)
- Removed Zero-Commission Storefronts and Bus Operator Platform at the user's request. `/portfolio/zero-commission-storefronts` and `/portfolio/bus-operator-platform` 301 to `/portfolio`. They are also gone from the home, service, industry and location pages, the menu, the sitemap, one blog article, the blog sidebar links and the travel FAQ (which now points to Gliden). The "projects done" figure is counted from the catalogue, so it goes from 4 to 2.
- Home and location pages: with only two products, the product row fills the width on desktop and its pills, arrows and drag cursor are hidden there.
- The Development menu holds exactly six case studies, like AI Automation. /portfolio has a second section, "AI automation case studies"; the filter shows only when there are four or more delivered products; the hero stage shows two screens each of AIVA and Trasys AI.
- New pictures: a cover and a close-up for each AI study, in place of the photos of people and the Wikimedia photos; a cover and an app-screen board for Field Registration, Job-Site, Healthcare and E-commerce, plus new vendor and admin portals. They are drawn in HTML and SVG: `node scripts/render-case-studies.mjs`, sources in `scripts/case-study-images/`.
- Not changed, at the user's request: the Gliden and Kitcho pictures and all architecture diagrams.

## New pages: /app-like-uber and /app-like-talabat (2026-12-27)
- Guides for people who search for an app like Uber or like Talabat: the apps needed, real screens, five decisions, ready-made against custom, steps and questions. Shared layout: `components/page/LikeAppPage.tsx`. They link to `/ride-hailing` and `/delivery`, which link back from their FAQ. Listed in both sitemaps and llms.txt.
- Price, launch time and source code are left out until they are decided. The South Africa registration rule links to the government news agency.

## Product pages use the words buyers search for (2026-12-27)
- `/ride-hailing`: title "White-Label Taxi App & Ride-Hailing Platform", H1 "White-label taxi app, ready for your brand". `/delivery`: title "White-Label Food Delivery App for Your Brand", H1 "White-label food delivery app, ready for your brand". Product names moved from the titles into the descriptions and first paragraphs. Addresses are unchanged.
- Audience headings name the product ("A taxi booking app for fleets and cities", "A delivery app for restaurants and marketplaces"). Two questions added per page: what a white-label app is, and whether it is an app like Uber / like Talabat or Uber Eats, with a line that we are not connected to those companies.
- Words chosen from Google autocomplete and the pages that rank, not from search volumes.

## Portfolio wording pass (2026-12-27)
- Checked /portfolio and all 14 case studies with the unslop skill. Long sentences are split, sentences that repeated their heading are rewritten, figures of speech ("ate the margin", "a detective", "behind the scenes") are replaced with plain words, and curly quotes are straight. No numbers changed and no claim was removed.

## Captions under the case study pictures removed (2026-12-27)
- The lines "From our Gliden app, with sample data. Car model: Eric Chadwick, DGG, CC BY 4.0." and "From our Kitcho app, with sample data." are gone, and so are "Concept design with sample data." and "App screens with sample data." on the others, at the user's request. Each page still states its status at the top. The car model's licence (CC BY 4.0) asks for a credit; it still appears on `/ride-hailing`, not next to the case study picture.

## Real screens in the product phones, smaller pictures on case studies (2026-12-27)
- The phones for AIVA, Trasys AI, Zero-Commission Storefronts and Bus Operator Platform show real screens instead of drawn ones, everywhere they appear (/portfolio hero and tiles, case studies, home, industry, location and service cards). Files: `public/images/portfolio/screens/`. Sources: AIVA film stills (`public/images/aiva/film`), Thribute's own template previews (clothes photos in them are from Unsplash), the public SafarWay demo (demo.safarway.in; its headline carries the name of a bus operator, changed to "SafarWay" in these two pictures at the user's request) and the feature pages of trasys.dev. Pieces of a page are moved closer together to fit a phone; nothing in them is redrawn.
- The drawn notification over the phones is gone for these four, so it does not cover a real screen.
- Case studies: app screens and architecture sit in the same two columns as the challenge section, words on the left and the picture on the right at 56% of the page (were the full 1344px). Selecting a picture opens it at full size.

## All 14 case study pages share one format, and no picture is cropped (2026-12-27)
- `components/page/CaseStudy.tsx` holds the sections; `ProjectPage`, `DesignStudyPage` and `DevStudyPage` only pass content to it. Order: hero, at a glance, challenge, solution, parts, app screens, architecture, tech stack, hard parts, results, plan, next, more, call to action. `lib/caseStudies.ts` gives every study the same summary (status, sector, intro, picture) for heroes and cards. `DevStudyCards.tsx` is replaced by `CaseCards`.
- The four live products (AIVA, Trasys AI, Zero-Commission Storefronts, Bus Operator Platform) moved to this format. New `headline` and `challengeTitle` per product in `lib/catalog.ts`, written from the existing text. The stats row and the "Our own product" chip became "Status: Live product" and the at-a-glance band; the counts of platforms and technologies are gone, the lists stay. Main button reads "Plan a system like this" on every page.
- Pictures: 4:3 frames in heroes and cards, 16:9 for app screens, always shown whole. The Gliden and Kitcho stills, which had blurred side strips and one cut-off phone, are now one board of three whole phones each (`-gliden.webp`, `-kitcho.webp`); the Kitcho home screen still is replaced by the payment screen. The car model credit (CC BY 4.0) moved from the picture to its caption.
- Architecture diagrams use dark versions (`-architecture-dark.webp`). On phones, tables stack into blocks and wide pictures fit the screen and open full size when tapped, instead of running off the side.
- /portfolio: the two wide tiles show both phones whole, and tiles in a row have equal height.

## Six development case studies: one updated, five added (2026-12-27)
- `lib/devStudies.ts` holds six case studies from the "Client case studies: Development" PDF, rendered by `components/page/DevStudyPage.tsx`. In progress: Field Registration Platform, Job-Site and Office System. Planning: Healthcare Booking, Multi-Vendor E-commerce, Ride-Hailing, Multi-Vendor Food Delivery.
- Field Registration keeps its URL but moved out of `projects` in `lib/catalog.ts`, because it is still in progress. The computed counts drop with it: "4+ projects done" and 4 industries (were 5+ and 5). It is also off the Portfolio hero line-up of shipped products.
- Every page shows its status. Numbers are labelled as estimates or targets, as in the PDF.
- /portfolio has a new "In progress and planned" section; the Portfolio > Development menu lists all six after the delivered projects (menu limit raised from 6 to 8); the sitemap includes them.
- App screens and architecture diagrams are cut from the PDF (`public/images/portfolio/<slug>-app`, `-panels`, `-architecture`) and captioned as concept designs with sample data.

## Two more AI automation case studies (2026-12-28)
- Added from the updated "AI automation case studies" PDF: `/portfolio/delivery-rescue-agent` (Delivery Rescue Agent) and `/portfolio/safe-ai-gateway` (Safe AI Gateway for Company Tools). Same template and honesty rules as the other four: design stage, every result "Not measured yet".
- They appear automatically in the Portfolio menu, the AI Solutions list ("Six systems we have designed"), "More case studies" on the other study pages and the sitemap.
- Photos from Wikimedia Commons, credited on the page: a delivery van with parcels (Kgbo, CC BY-SA 4.0) and a man at a laptop in an office (Bench Accounting, CC0). No AI-generated problem/fix pictures yet for these two.
- The architecture diagram's "way back" label is now optional (`flow.loop`), since the gateway's flow has no loop.

## Blog made easier to find, as "Insights" (2026-12-27)
- Header: a plain "Insights" link to /blog after Academy (desktop and mobile menu). 11 of 13 competitor studios checked link their blog from the header, most as "Blog" or "Insights".
- Homepage: a "Latest insights" section with the 3 newest posts, after Industries and before the FAQ (`LatestInsights` in `components/page/BlogPosts.tsx`); the homepage now refreshes every 5 minutes like /blog.
- The blog is named "Insights" everywhere on the site: the /blog title ("Insights | Konsilience Engineering & AI Blog"), breadcrumbs on /blog and every post (page and structured data), and the footer. The URL stays /blog. The Trasys blog keeps "Blog" (`blogLabel` in `lib/blog/sites.ts`).
- "Related insights" lists on topic pages (`RelatedInsights`, map in `lib/guides.ts`): the app cost post on /app-like-uber and /app-like-talabat; app, AI, RAG, cloud and legacy posts on the matching service pages.

## More ways to reach the "app like" guides (2026-12-27)
- Footer (Services column, every page): "App like Uber" and "App like Talabat", so both are one click from the homepage.
- `/ride-hailing` and `/delivery`: a visible "Planning your own? Read how to launch an app like Uber/Talabat" link under the hero (new optional `hero.guide`).
- `/services/web-and-mobile-apps` and `/services/saas-and-mvp-development`: a "Guides to launching your own app" section with both guides.
- Country service pages for mobile and delivery app development: the Uber guide everywhere, plus the Talabat guide in the Gulf (UAE, Saudi Arabia, Qatar, Bahrain, Kuwait, Oman). Logic in `lib/guides.ts`.
- Result: /app-like-uber is linked from 15 pages in body content and /app-like-talabat from 11, plus the footer everywhere.

## SEO audit fixes on new pages (2026-12-27)
- Headings split over several lines (LineReveal, PageHero, home Hero, PortfolioHero) now put a space between the lines, so their text reads "The three apps you need" instead of "appsyou" for search engines and screen readers. No visual change.
- Titles shortened to 60 characters or less with " | Konsilience": the four AI design studies and five in-progress/planned studies (`lib/designStudies.ts`, `lib/devStudies.ts`).
- Meta descriptions: `/portfolio` shortened to 144 characters, `/services/ai-solutions` lengthened to 145.
- `/blog`: a visually hidden "Latest articles" H2 so headings go H1, H2, H3; the featured post's cover loads eagerly (it is above the fold).

## Internal links to the new pages (2026-12-27)
- Every new page now has at least 4 pages linking to it from body content (checked by crawling all 156 sitemap pages):
  - `/app-like-uber` and `/ride-hailing`: also linked from `/industries/on-demand` ("Our apps and guides") and `/portfolio/ride-hailing-platform`.
  - `/app-like-talabat` and `/delivery`: also linked from `/industries/food-delivery` and `/portfolio/multi-vendor-food-delivery-platform`.
  - The four AI automation case studies: also linked from `/services/ai-solutions` (new "AI automation case studies" section).
- Code: `INDUSTRY_GUIDES` in `app/industries/[slug]/page.tsx`, `related` links in `lib/devStudies.ts` (shown beside the tech stack), and the new section in `components/page/AiOverview.tsx`.

## Pricing and seasonal offers, editable in the admin panel (2026-12-27)
- New admin page `/admin/pricing` (nav: Pricing): base prices for the Launch, Growth and Custom packages (one-time USD, "from" switch, monthly fee, timeline, what is included), an AED rate, and any number of offers (occasion label, % off, first and last day, which packages, on/off). A preview shows what the site shows today.
- Stored as one document (`_id: "pricing"`) in the MongoDB `settings` collection (`lib/server/pricing.ts`, API `app/api/admin/pricing`, admin only). Offer maths in `lib/pricing.ts`: the running offer is the active one whose dates include today (UTC); the bigger discount wins; prices round down to $100.
- Shown on `/app-like-uber` and `/app-like-talabat` (`components/page/PricingSection.tsx`, inside `LikeAppPage`) only when "Show prices on the site" is on; off by default. Saving refreshes both pages, and they also refresh hourly so offers start and end on their dates.
- Default numbers (used until the first save): standard prices $18k Launch ($900/month), $35k Growth ($1,200/month), from $90k Custom, with a "New Year 2027" offer of 30% off Launch and Growth from 27 Dec 2026 to 31 Jan 2027 ($12,600 and $24,500). They stay hidden until the founders confirm and publish them.

## Planned food delivery and ride-hailing studies show our own app screens (2026-12-27)
- `/portfolio/multi-vendor-food-delivery-platform` now shows three stills from our Kitcho app film, and `/portfolio/ride-hailing-platform` three from our Gliden app film, in place of the concept screen boards (`lib/devStudies.ts`, helpers `kitcho()` and `gliden()`). Captions say "From our Kitcho/Gliden app, with sample data." The first still is also the hero and the card picture on /portfolio.
- The concept boards for the website, vendor portal, staff and admin panels are no longer shown on those two pages; their files stay in `public/images/portfolio/`.

## /portfolio polish (unslop, 2026-12-27)
- Hero: text left-aligned over the phone stage; the stage is one solid brand blue instead of a gradient. Stats left-aligned with tabular figures; "Projects done" shows the plain count (4).
- Project tiles: only the first wide tile stands on the brand blue, the rest are graphite with a hairline; hover changes the border and lifts the phones 4px (was a blue gradient fade, an 8px lift and an icon redraw). Small tiles size to their content (min 520px).
- In-progress cards show the whole screen board instead of a crop that cut a phone in half.
- Copy: "modelled on a proven product category" removed from the hero, the meta description and "How to read these case studies"; the CTA headline lost its full stop.
- Impeccable critique fixes: "View case study" on every tile; filter counts at 4.5:1; breadcrumb links 24px tall (also in the shared PageHero); a 2px white focus ring on tabs, tiles and cards; in-progress screen boards set in a dark frame and dimmed until hover; the "How to read" column capped at 56ch; balanced line breaks on card text.
- Not changed, waiting for a decision: "100% IP ownership". The Testimonials section has no quotes, so it does not render.

## 13 case studies removed: products that are not ours (2026-12-27)
- Removed from `lib/catalog.ts` (the user's list): Omnichannel Helpdesk, Legal Practice Suite, Enterprise HRMS, Field Service Platform, Property Management Cloud, Shared Inbox Help Desk, Browser Telehealth, Trade Job Manager, Landlord Management App, Visual Inventory Tracker, Construction Field Reporting, Salon & Spa Booking, AI Hair Intelligence Platform. Each was modelled on another company's product and linked to it.
- Kept: AIVA, Trasys AI, Zero-Commission Storefronts, Bus Operator Platform, Field Registration Platform.
- Each removed `/portfolio/<slug>` now 301-redirects to `/portfolio` (`next.config.ts`).
- Counts that are computed from the catalog drop with it: "5+ projects done" and "5 industries" (were 18+ and 13).
- Country pages (`app/[country]/[service]/page.tsx`) list only case studies that still exist; the Portfolio hero line-up uses remaining projects.
- Left in place, now unused: the removed projects' phone screens, logos, icons and images (`components/ui/PhoneMockups.tsx`, `ProjectIcon.tsx`, `Artwork.tsx`, `app/render-kit/logos.tsx`, `lib/image-registry.ts`).

## Four AI automation case studies added (2026-12-27)
- `lib/designStudies.ts` holds four design-stage case studies from the "Four AI automation case studies" PDF: Autonomous Incident Investigator, Call-to-CRM Agent, Self-Healing Driver Onboarding, Invoice and GST Reconciliation Engine. Each has its problem, steps, three-stage architecture, hard parts, technology and test plan.
- They live at `/portfolio/<slug>` (rendered by `components/page/DesignStudyPage.tsx`), are in the sitemap, and are the only entries in Portfolio > AI Automation & Integrations (desktop and mobile menu). The six delivered AI projects were taken out of that menu list; their pages and the /portfolio grid are unchanged.
- Visuals: each study opens with a free-licence photo from Wikimedia Commons, cropped to 4:3 and credited under it with its licence (`public/images/case-studies/`, credits in `lib/designStudies.ts`): a blue-lit data centre (BalticServers.com, CC BY-SA 3.0), a call centre (Singhira, CC BY-SA 4.0), a phone on a car dashboard (Shixart1985, CC BY 2.0) and a warehouse loading bay (PattayaPatrol, CC BY-SA 4.0). The "at a glance" row is a brand-blue band, and the "More case studies" cards show the photos. The earlier line illustrations, phone mockups and tab pill were removed.
- AI-generated pictures replaced the Wikimedia photos on the four pages: a "problem" picture in the challenge section, and a "fix" picture in the hero, the solution section and the "More case studies" cards. They carry no caption (the "AI-generated illustration" caption was removed at the user's request). Made with FLUX.2 Klein; files are `public/images/case-studies/<slug>-problem` and `-fix` (`.jpg` and `.webp`), set in `scenes` in `lib/designStudies.ts`. The Wikimedia photos and their credits stay in the repo as a fallback.
- The page order follows an analysis of 10 studio and AI-company case studies (`docs/case-study-pattern-analysis.md`): hero, at a glance, challenge, solution with the worked example and a concept screen (`components/page/DesignShowcase.tsx`), architecture, hard parts, results (not measured yet, with how it will be tested), tech stack, next and related case studies, call to action. Titles and descriptions are set per study in `lib/designStudies.ts`.
- They are labelled "Design stage". Every results table reads "Not measured yet", as in the PDF, and no figure beyond the PDF is stated.
- They are kept out of `projects` in `lib/catalog.ts`, so the "projects done" count and the portfolio grid are unchanged.

## Ridora and Delivora renamed to Gliden and Kitcho (2026-12-27)
- `lib/products.ts`: `RIDE_APP_NAME` is now "Gliden" and `DELIVERY_APP_NAME` is "Kitcho"; pages, menus and metadata follow.
- `components/ui/ProductLogo.tsx`: own logo marks for both (Gliden: a navigation arrow on brand blue; Kitcho: a steaming bowl on orange).
- Renamed `public/ridora-…` and `public/delivora-…` videos/posters and `public/app-screens/{ridora,delivora}` to the new names.
- The two hero films (now `…-v8.mp4`, with posters) and the 12 film stills had the old name in the top-left lockup and on the end card. The lockup was removed with ffmpeg `delogo` and redrawn with the new mark and name, so the films are the same footage. The film source for the v7 videos is not in the repo, so a full re-render from `scripts/demo-videos` (which builds older v6/v4 films) was not possible.

## Phase 1: Discovery and inventory (2026-11-17)

### Added
- `site.config.ts`: single source for every link, ID and contact detail. Placeholders (`{{NAME}}`) are hidden on the site until filled.
- `app/llms.txt/route.ts`: `/llms.txt` is now generated, so its contact lines come from the config. Output is byte-identical to the old static file.
- `scripts/audit/crawl.mjs`: site crawler used for the inventory, and again in Phase 11.
- `reports/01-discovery.md`, `reports/01-inventory.csv`, `reports/01-lighthouse-baseline.csv`.

### Changed
- Contact details, site URL, office address, social links, form endpoint and Trasys URL are now read from `site.config.ts` instead of being hard-coded in `lib/content.ts`, `lib/routes.ts`, `lib/schema.ts`, `components/Footer.tsx`, `app/layout.tsx`, `lib/submitForm.ts` and `app/api/contact/route.ts`. No visible change.
- Small refactors the repo's TypeScript lint hook required while these files were edited: named constants for the claimed project count (`CLAIMED_PROJECT_COUNT`, still 35), the industry mega-menu columns and the OG image size. No visible change.

### Removed
| What | Where | Reason |
| --- | --- | --- |
| X, Facebook, Instagram and YouTube icons | Footer, every page | All four linked to the LinkedIn page, so they were misleading. They reappear automatically once real profile URLs are set in `site.config.ts` (`social.*`). |
| `https://twitter.com/konsilience` in Organization `sameAs` | JSON-LD, every page | Account not verified. It returns when `social.x` is set. |
| `twitter:creator = @konsilience` | `<head>`, every page | Same reason. It returns when `social.xHandle` is set. |
| `public/llms.txt` (static file) | n/a | Replaced by the generated route at the same URL. |
| `public/llm.txt` | `/llm.txt` | Duplicate of `/llms.txt` under a non-standard name. **301 → `/llms.txt`**. |

## Phase 1 follow-up: docs folder, links reference, registered office (2026-11-17)

### Changed
- All website-fix documents moved to `docs/`: brief and companion files → `docs/brief/`, reports → `docs/reports/`, `CHANGELOG.md` and `OPEN_QUESTIONS.md` → `docs/`. Index in `docs/README.md`.
- `GOOGLE_SEARCH_CONSOLE_REINDEXING.md` → `docs/archive/`. Its URL list is out of date once pages are merged or removed in later phases.
- `README.md`: create-next-app boilerplate replaced with a short project README.
- `site.config.ts`: placeholder names now match `konsilience_links_reference.md`. Added the support email, map embed, founder Calendly, GTM, Clarity, Turnstile, notify email, Trasys GitHub/npm/Discord, GitHub, directory profiles and team LinkedIn placeholders. Dropped the Facebook and X-handle fields (not in the reference; the X handle is now derived from `{{X_URL}}`).
- Organization schema `address` now uses the **registered office (Jind)**. ProfessionalService, LocalBusiness and JobPosting keep the team office.
- Footer bottom line and legal pages now show "Registered office: …".
- `/llms.txt`: "Headquarters" line split into "Team office" and "Registered office" (Jind).

### Removed
| What | Reason |
| --- | --- |
| `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | create-next-app leftovers, referenced nowhere |
| `links.md` (untracked) | Every value in it (tawk.to IDs, three Calendly links) is now in `site.config.ts` |

## Founder inputs (2026-11-17)

- `site.config.ts`: GA4 ID, WhatsApp number, Turnstile site key and legal name "Konsilience Private Limited" added. Registered-office spelling confirmed.
- Turnstile **secret** stored only in git-ignored `.env.local`; `TURNSTILE_SECRET_KEY=` added to `.env.example`.
- Footer and legal pages now read "Konsilience Private Limited · Registered office: …". Organization schema gains `legalName`.
- GA4, WhatsApp and Turnstile are stored but **not yet active on the site**: they ship with Phase 6 (forms, WhatsApp) and Phase 9 (GA4 behind cookie consent).
- Portfolio and project work deferred by the founders.

## "Since 2021" clarified (2026-11-17)

Founders confirmed 2021 is when the **team formed and shipped its first project**, not when the company was incorporated.

| Where | Before | After |
| --- | --- | --- |
| Organization schema | `foundingDate: "2021"` | Removed. Returns when `{{INCORPORATION_YEAR}}` is set. |
| Footer | © 2021–2026 Konsilience | © 2026 Konsilience (the legal-name line follows) |
| /about timeline | "2021 · Konsilience founded" | "2021 · Team formed, first project shipped" |
| /about intro | "Founded in 2021, we have grown into…" | "We started in 2021 and have grown into…" |
| /about and /about/team stats | "2021 · Founded" | "2021 · Team since" |
| Home stats card | "shipping products since 2021" | "our team has shipped products since 2021" |
| `site.config.ts` | `company.founded` | `company.teamSince` plus `company.incorporatedYear` (placeholder) |

The "35+ projects" wording on these pages is unchanged; it is handled with the portfolio (deferred).

## Booking and chat live on the branch (Phase 6, partial) (2026-11-17)

### Added
- **"Book a 15-min call"** opens the Calendly intro-call popup from the header (replaces "Contact Us"), the mobile menu, and a new sticky button on mobile (bottom-left). Calendly's script loads only on first hover or click, so it adds nothing to page load. If it can't load, the booking page opens in a new tab. Visitor UTM tags are passed to Calendly.
- **tawk.to chat** on every page (bottom-right). It loads at the first idle moment, at most 5 s after the page becomes interactive, or on the first scroll, tap or key press. (`next/script` `lazyOnload` was tried first: on desktop the animated home hero keeps the browser busy, so the chat never loaded.)
- GA4-ready events: `booking_click` (with placement), `generate_lead` (Calendly booking made), `chat_started`. They are recorded once GA4 is installed (Phase 9).
- `site.config.ts` → `booking.introCallMinutes` (15, matching the Calendly event).

### Changed
| What | Why |
| --- | --- |
| Header "Contact Us" button → "Book a 15-min call" (shorter "Book a call" between 1024 and 1280 px) | The brief's main CTA. /contact stays in menus, and the mobile menu has an "Or send us a message" link. |
| Back-to-top button moved up (`bottom-24`) | It sat where the chat bubble now is |
| Colour tester (ThemePicker) hidden below 1024 px | It sat where the sticky booking button now is. The whole tester is still due for removal (Phase 8). |
| Home-page contact pop-up no longer opens after the visitor clicked to book or started a chat | It was opening on top of the Calendly popup |
| `ContactModal` apostrophe escaped | Pre-existing lint error |
| Header and modal timing numbers named as constants | Required by the repo's TypeScript lint hook. No visible change. |

### Not yet done (rest of Phase 6)
Inline Calendly embeds on /contact, /trasys-ai and the free-audit thank-you page; WhatsApp button; Turnstile on forms; UTM capture in forms; cookie consent for chat (Phase 9).

## Phase 6 complete: booking, chat, forms, cookie consent (2026-11-17)

### Added
- **Cookie consent** (`components/consent/CookieBanner.tsx`, `lib/consent.ts`): accept, reject, or choose per category. EU/EEA, UK and Switzerland visitors opt in; everyone else has analytics and chat on until they reject. Region comes from Vercel's country header via `/api/geo`, with a time-zone fallback. "Cookie settings" link in the footer.
- **GA4 with Consent Mode v2** (`lib/analytics.ts`): `gtag.js` loads only when analytics is allowed, after the page is idle. Advertising signals stay denied. Withdrawing consent stops measurement and deletes `_ga*` cookies. Measurement ID `G-0FV9HNCG9Q`.
- **Free SEO audit**: `/free-seo-audit` form (name, work email, website, main goal) and `/free-seo-audit/thank-you` with the audit-review calendar. Both are `noindex` until the copy is confirmed.
- **Trasys design-partner form** at `/trasys-ai#design-partners`: "free for everyone while we are in early access". Submissions go to the sales inbox as `design_partner`.
- **Inline Calendly calendars** on /contact, /trasys-ai, /thank-you and the audit thank-you page. Each loads when scrolled near and after consent, or when the visitor clicks "Show the booking calendar".
- **WhatsApp** (+91 82838 81336, pre-filled greeting): header, mobile bottom bar, /contact, footer.
- **Spam protection** on every form: honeypot plus Cloudflare Turnstile (`components/FormGuard.tsx`). `/api/contact` verifies the token server-side with `TURNSTILE_SECRET_KEY`.
- **Lead-source capture** (`lib/utm.ts`): UTM tags, gclid, landing page and referrer are kept for the visit (sessionStorage). They are sent with every form and booking, and listed in the lead email.
- **Click events** for `click_to_call`, `whatsapp_click`, `email_click`, plus `booking_click`, `generate_lead` (form or Calendly booking), `chat_started`, `audit_form_submit`, `sign_up` (newsletter).
- `docs/reports/06-conversion-checklist.md`: test result per Phase 6 item.

### Changed
- **tawk.to chat**: on desktop it loads after consent, once the banner is closed. On mobile it does not load until the visitor taps our chat button, so the "Hi! How can we help?" pop-up no longer covers the page. Taps open the chat straight away. If tawk.to is blocked, the button opens tawk's hosted chat page.
- **Home "Have a project in mind?" pop-up**: desktop only, on exit intent (pointer leaves through the top), after 15 s, at most once per session. Never after a booking, a chat, or while the cookie banner is open. It no longer opens on a 10-second timer on phones.
- **Privacy and cookie policies** rewritten to list the actual services, cookies (names confirmed in a browser test) and choices. Dated 17 Nov 2026. **Needs lawyer or CA review** (see OPEN_QUESTIONS).
- **Digital Marketing** CTAs point to `/free-seo-audit`. "Schedule Growth Call" opens the booking popup. The closing band no longer says "30-minute".
- **Forms**: contact, application and newsletter now use FormGuard. Newsletter keeps its layout; the spam check sits below the pill.
- **Contact page**: the "Careers" card in the four-card row is replaced by a WhatsApp card. Careers is still in the header menu and footer, and `/careers` still works.
- **Header and mobile menu**: "Contact Us" becomes "Book a 15-min call" (opens the Calendly popup). The mobile menu has an "Or send us a message" link to /contact.
- **Footer**: WhatsApp link, "Cookie settings" link.
- **Thank-you page**: the calendar is shown straight after a form submission.
- **Office map**: loads only after consent or when the visitor clicks "Show the map". Otherwise a placeholder with a directions link.

### Removed
| What | Reason |
| --- | --- |
| Timed 10-second home contact pop-up | Intrusive on mobile (Google's intrusive-interstitial guidance). Replaced by desktop exit intent. |
| `<Script lazyOnload>` for tawk.to | Never ran on desktop: the animated hero kept the browser busy. Replaced by the idle-or-interaction loader in `lib/idle.ts`. |
| Header "Contact Us" button | Replaced by the booking button (brief: primary CTA is "Book a 15-min call"). |
| "Careers" card on /contact | Replaced by WhatsApp to make a direct contact route available. `/careers` is still linked elsewhere. |
| "30-minute" in the Digital Marketing closing band | The booking is not defined as 30 minutes. |

## Calendly popup: no scrollbar, page locked, banner hidden (2026-11-17)

- The scrollbar on the right of the booking popup is hidden. Calendly's iframe is cross-origin, so it is widened by 20 px and its frame clips the overflow. Scrolling still works. Verified in headless Edge: popup and page scrollbar widths are 0.
- While the popup is open the page behind it does not scroll (`html.calendly-open`). Removed when the popup closes.
- The cookie banner is hidden while the booking popup is open, so it never covers the calendar. It returns when the popup closes, if the visitor has not chosen yet.

## Trasys sign-up link set (2026-11-17)

- `site.config.ts` → `trasys.signupUrl` = `https://www.trasys.dev/sign-up` (verified 200). Used by the Trasys "Try free" buttons, the free-plan FAQ answer and the header menu item. Previously these linked to the Trasys home page.

## Sitemap dates, noindex pages removed, IndexNow automation (2026-11-17)

### Changed
- `app/sitemap.ts`: `<lastmod>` is the real change date. Blog posts use their publish date; other pages use `CONTENT_UPDATED` in `site.config.ts` (bump it when page content changes). Before, every URL was stamped with the build time, which tells Google nothing.
- Priority and change-frequency values are unchanged, but are now named constants.

### Removed
| What | Reason |
| --- | --- |
| `/resources/guides`, `/resources/whitepapers`, `/resources/press-releases`, `/resources/webinars` from the sitemap and the HTML sitemap | These pages are `noindex`, so listing them sent mixed signals. The pages still exist and still work. |

### Added
- IndexNow: key file `public/07fac34dfe38e2da4d5d8f682e1aa368.txt`, `scripts/indexnow.mjs` (submits every sitemap URL to Bing, Yandex and other engines; not Google), `npm run indexnow`, and `.github/workflows/indexnow.yml` (runs on each push to `main`, after a 3-minute wait for the Vercel deploy).

## Mobile booking bar shown at the footer only (2026-11-17)

- On phones, the "Book a 15-min call" and WhatsApp bar is hidden while reading and fades in once the footer is in view. The chat bubble stays visible throughout. Desktop is unchanged.
- The footer has extra bottom padding on phones so the bar never covers the last links.

## Shorter page slugs (2026-11-28)

### Changed
| Old URL | New URL |
| --- | --- |
| `/trasys-ai` | `/trasys` |
| `/ai-solutions` and `/ai-solutions/<solution>` | `/ai` and `/ai/<solution>` |
| `/digital-marketing` | `/digital` |

- Each old URL has a 301 to its new one in `next.config.ts`. Internal links, canonicals, schema, the sitemap, `llms.txt` and the blog drafts' `target_page` now use the new URLs.
- Not changed: the `/portfolio/trasys-ai` case study, the regional `/<country>/digital-marketing-agency-…` pages, and image file names under `ai-solutions/`.

## SEO audit fixes (2026-12-20)

From `KONSILIENCE_SEO_ISSUE_REGISTER.md` (audit of 2026-11-24). IDs in brackets.

### Changed
- `robots.txt`: `/_next/*` is no longer blocked for Bingbot and other crawlers without their own group, so they can load CSS and JS; dropped the non-standard `Host` line (KSA-014). `/api/media/` is allowed so crawlers can fetch admin-uploaded images; the rest of `/api` stays blocked (KSA-030).
- Page titles no longer show the brand twice ("… | Konsilience | Konsilience"): regional and location titles use `title.absolute`, and static pages drop their own suffix (KSA-004).
- `/<country>` and `/<country>/<service>` pages now have an `og:image` (KSA-008).
- The homepage canonical is set in `app/page.tsx`, not the root layout, so other routes no longer inherit it (KSA-027).
- Homepage hero paragraph slides in without fading, so it counts for LCP from the first paint (KSA-016).
- Homepage Services section is rendered once for all widths instead of a desktop and a mobile copy: one H2, five H3s and 23 links instead of twice that (KSA-034, KSA-017).
- Each `/locations/<slug>` page links to its `/<country>` hub (KSA-007).
- `/llms.txt`: "Field Services" relabelled to match `/industries/on-demand`; added `/digital` and a Regional Hubs section (KSA-032).
- Schema: location, country hub, regional service and `/digital` pages describe a `Service` provided by the Organization `@id` instead of a `ProfessionalService` in each country; removed `priceRange "$$$$"`; Trasys GitHub URL uses https (KSA-020).
- Contact form: phone number is optional (KSA-019).
- Homepage meta description shortened from 203 to 142 characters; AI solution titles no longer end "| Agentic AI" (KSA-013).
- `next` and `eslint-config-next` 16.3.6 → 16.4.6, clearing every Next.js advisory including two critical RCEs fixed only from 16.4.5 (KSA-001). `nodemailer` 10.0.12 → 10.6.8.
- `Permissions-Policy` header: camera, microphone, geolocation, payment and USB disabled (KSA-023, part 1).
- JobPosting schema: `datePosted` comes from each job's new `posted` field (both current roles: 2026-09-29, when they were added) instead of a fixed 2026-01-01; `validThrough` is sent only when a job has a `closes` date, instead of a fixed 2027-12-31 (KSA-038).

- Smooth scrolling (Lenis) runs on mouse and trackpad devices only and is loaded on demand; phones keep native scrolling and skip the library and its per-frame loop (KSA-040).
- IndexNow workflow runs on pushes to `master` (it listened for `main`, which this repo doesn't use, so it never ran).
- The mobile menu now includes About (Company, Trust, Global Hubs). It is always in the HTML, so its links are also how crawlers reach `/security`, `/compliance`, `/training` and the other About pages; the desktop mega menus render only on hover.

### Removed
| What | Reason |
| --- | --- |
| Guides, Whitepapers and Press Releases links in the footer | Noindexed placeholder pages whose buttons do nothing (KSA-021). The pages still exist. |
| `/resources` (redirect to `/resources/guides`) | It sent visitors to a noindexed placeholder with a 307. **301 → `/blog`** (KSA-036). |

## Academy placement (2026-12-21)

### Changed
- `/training` is now **Konsilience Academy** at `/academy`, and the roadmap moved to `/academy/developer-roadmap`. Old URLs: **301 `/training/:path*` → `/academy/:path*`**.
- Header: "Academy" is a plain top-level link after Services and Portfolio (desktop and mobile menu). It left the About menu.
- Footer: new "Academy" column (Academy, Developer Roadmap, Batches, How It Works, Reserve a Seat); "Training" left the Company column.
- Homepage: one Academy band below Case Studies (`components/sections/AcademyBand.tsx`).
- Sitemaps (`/sitemap`, `/sitemap.xml`): Academy pages are their own group.
- Academy SEO: new titles and meta descriptions for `/academy` and `/academy/developer-roadmap`; `Course` JSON-LD for both programs (with month-by-month syllabus on the roadmap); Academy section in `/llms.txt`.
- Internal links: Developer Roadmap in the footer Resources column; an Academy link on `/careers`.
- Removed unused code: `app/training/GitJourney.tsx` (never imported; moved to `.claude-tmp/unused/`) and its CSS, plus unused `.kr-track*`, `.kt-blank` and `.kt-soon` rules.

## Academy styles match the other landing pages (2026-12-23)

### Changed
- `/academy` and `/academy/developer-roadmap` now share one stylesheet, `app/academy/academy.css`, scoped under `.kc`, the same way `/ai`, `/digital` and `/trasys` each have one file and prefix. It replaces `training.css` and `developer-roadmap/roadmap.css`.
- Fixed a class-name clash: the Academy used `.kt`, which belongs to `/trasys`, so Trasys card headings changed font and size after a visit to the Academy.
- Section heading, FAQ and closing banner are shared by both Academy pages (`app/academy/Sections.tsx`); the FAQ now uses the site's `FaqList`.

## Single office address: Jind (2026-12-25)

### Changed
- The registered office (1034/25, Ground Floor, Bhatnagar Colony, Jind, Haryana 126102) is now the only company address: `/contact`, footer, `/llms.txt`, ProfessionalService, LocalBusiness and JobPosting schema. The separate team office is gone.
- Backend Engineer (Golang) and Motion Graphics Designer jobs are Remote, with `TELECOMMUTE` in the JobPosting schema.
- Docs updated to match.

### Removed
| What | Where | Reason |
| --- | --- | --- |
| New-office press release, its image and artwork | `/resources/press-releases` | It announced the old team office. |

## AIVA and Konsilience AI pages match Trasys AI (2026-12-26)

### Added
- Looping 15-second card videos in the hero of `/aiva` and `/ai` (`public/aiva-voice-agent-ad-4x5-v1.mp4`, `public/konsilience-ai-ad-4x5-v1.mp4`, each with a poster), in the same player as `/trasys`.
- Four feature-card images: `aiva-booking`, `aiva-order`, `ai-agent-run`, `ai-cited-answer`.

### Changed
- `/aiva` and `/ai` now have the same eight sections as `/trasys`, in the same order, and share `app/trasys/trasys.css`. `app/ai/ai.css` and `app/ai/Interactive.tsx` are no longer used.

### Removed
| What | Where | Reason |
| --- | --- | --- |
| Sample call, business-type cards and handover section | `/aiva` | Not in the Trasys layout. Business types moved to the marquee; handover stays in the features and FAQ. |
| Case-study cards, solution tabs and trace illustration | `/ai` | Not in the Trasys layout. Solutions are feature cards; the closing banner links to `/portfolio`. |

## Ridora and Delivora product pages (2026-12-26)

### Added
- Playable hero demos in `components/demos/`: `RideDemo` on `/ride-hailing` (map, fares, driver offer, PIN, trip) and `FoodDemo` on `/delivery` (menu, kitchen, courier ride, doorstep). They play by themselves, hand over on the first tap and do not auto-play with reduced motion. All names, prices and orders in them are sample data.
- Four feature-card images: `ride-matching`, `ride-fares`, `food-dispatch`, `food-tracking` (`app/render-kit/compositions-f.tsx`).

### Changed
- `/ride-hailing` and `/delivery` now have the same eight sections as `/trasys` and `/aiva`, in the same order, through `components/page/AppProductPage.tsx`, and share `app/trasys/trasys.css`.

## AIVA hero video and feature cards match the live product (2026-12-26)

### Added
- `public/aiva-voice-agent-demo-4x5-v2.mp4` and its poster: a 21-second video, played once, built from the look and features of aiva.konsilience.tech and `/demo` (orb, business and language selectors, Start/End button). It shows a booking, a switch to Spanish, a pickup order and the call summary. The conversations are sample calls. Source and renderer: `scripts/demo-videos/aiva/`.
- Four feature cards on `/aiva`: remembers callers, call analytics, drafts its own setup, learns as you edit. All are listed on aiva.konsilience.tech.

### Changed
- `/aiva` hero plays the new video, and the two floating labels moved so they no longer cover its text.
- Feature-card texts and the `aiva-booking` and `aiva-order` images now use the businesses and examples from the live demo.
- Header Products menu: all cards share one brand-blue background and the site's card hover.

## Portfolio menu and page redesign (2026-12-26)

### Changed
- The header's Portfolio menu is now a dark, brand-blue showcase (`components/PortfolioMenu.tsx`): category tabs, the full project list without scrolling, and a live preview of the project pointed at. Its code loads only when someone reaches for the header.
- AIVA and Trasys AI show their official logos, and every other case study has an icon from one custom line set (`components/ui/ProjectIcon.tsx`), including Field Registration Platform, whose image was missing. The menu no longer uses `components/ui/ProjectLogo.tsx`.
- `/portfolio` has its own look, matching the menu: a hero with five product screens on the blue stage (`components/page/PortfolioHero.tsx`), and all 18 projects in one dark blue style with the new icons, in rows of two and three (`components/page/PortfolioGrid.tsx`). The project texts and figures are unchanged, and "How to read these case studies" now follows the projects.

### Fixed
- Field Registration Platform showed the helpdesk app's screens in its previews. It now shows its own, everywhere the previews appear.

### Removed
| What | Where | Reason |
| --- | --- | --- |
| "Platforms We've Engineered" name wall | `/portfolio` | It repeated project names from the grid above it. Still on the home, about and contact pages. |

## Delivora film and feature cards (2026-12-26)

### Added
- `public/delivora-food-delivery-film-4x5-v4.mp4` and its poster: a 27-second video at 60 frames a second, played once. One bowl of food on a plain background, followed from order to door, with a moment for each of the six features. Source: `scripts/demo-videos/delivora/`. Dishes, prices and the commission are sample data.
- Six feature-card images, in the same plain style (`public/images/food-delivery/bowl/`), registered as `filmImages`.
- Food photos are from Unsplash (no credit needed). Credit to keep, already in the video and image: map data © OpenStreetMap contributors (ODbL).

### Removed
| What | Where | Reason |
| --- | --- | --- |
| Playable `FoodDemo` in the hero | `/delivery` | Replaced by the film. The component is still in `components/demos/`. |
| Old `food-dispatch` and `food-tracking` images and `app/render-kit/compositions-f.tsx` | `/delivery` | Replaced by the film images. |

## Ridora film and feature cards (2026-12-26)

### Added
- `public/ridora-ride-hailing-film-4x5-v6.mp4` and its poster: a 27.2-second video at 60 frames a second, played once. Ridora's blue logo tile turns into each part of the app in turn: search, map, ride choice, driver, chat, PIN, live trip and payment. Source: `scripts/demo-videos/ridora/`.
- Six feature-card images, each one moment of the film (`public/images/ride-hailing/cards/`), registered as `filmImages` in `lib/image-registry.ts`.
- Credits to keep, already in the video and images: map data © OpenStreetMap contributors (ODbL); car model by Eric Chadwick, Darmstadt Graphics Group (CC BY 4.0), repainted and reshaped, logos removed.
- One renderer for all product videos: `scripts/demo-videos/render.mjs <product>`.

### Changed
- Product pages whose features all have a picture show it edge to edge at the top of the card, without the icon and number.

### Removed
| What | Where | Reason |
| --- | --- | --- |
| Playable `RideDemo` in the hero | `/ride-hailing` | Replaced by the film. The component is still in `components/demos/`. |
| `ride-matching` and `ride-fares` render-kit images | `/ride-hailing` | Replaced by the film images. |

## Site copy pass with the "unslop" skill (2026-12-26)

Every page's wording was edited against the unslop rules (`cursor/plugins`, `pstack/skills/unslop`). Wording only: no URLs, prices, rates or legal references changed.

- Stock phrases removed (seamless, bespoke, world-class, empowering, mastery, velocity, "not just X").
- Em dashes replaced with full stops, commas or colons.
- Headings, buttons and card titles moved from Title Case to sentence case. H1 text on regional pages, meta titles, menus and the footer keep their case.
- Arabic pages, blog posts stored in MongoDB, admin screens and text inside generated images were not touched.
- `/delivery` had a second, closer pass: headings that were slogans now say what the section covers, and each "How an order works" step is labelled with who does it. `components/page/RefinedProductPage.tsx` was not changed.

### Second pass with the saved "unslop" skill (2026-12-26)

- About 120 more lines on country, service, blog and company pages: leftover hype, "rather than X" contrasts and filler removed.
- Stat labels and "Why ... partner with Konsilience" headings now use sentence case too.
- The Oman software description no longer calls Oman a Kingdom.
- The separate `/delivery` pass was kept as it is.

## Feature cards on the product pages (2026-12-27)

### Changed
- `/trasys` and `/aiva`: the ten feature cards are now live, animated drawings in the site's own graphite and blue (`components/features/`), in rows of one wide and one narrow card. Titles, texts and sample data are unchanged.
- `/ride-hailing` and `/delivery`: the twelve feature cards show the same app screens as before, now each on a drawn phone in equal cards (`components/features/AppScreen.tsx`). The screens are short clips cut from the product films (`public/app-screens/`).
- Every card plays once when scrolled to and replays when pointed at. With reduced motion switched on, only the finished picture is shown.
- Credit to keep, now a line under the Ridora cards: car model by Eric Chadwick, Darmstadt Graphics Group (CC BY 4.0), and map data © OpenStreetMap contributors.

### Removed
| What | Where | Reason |
| --- | --- | --- |
| Film-still and screenshot pictures in the feature cards | The four product pages | Replaced as above. The image files are kept. |
| Four feature images in the image sitemap | `/aiva`, `/trasys` | No longer on those pages. |
