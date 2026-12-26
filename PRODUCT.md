# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Founders and CTOs choosing a studio to build a product, SaaS platform or AI system. They want proof, then a booked call.
- Enterprise buyers, often arriving by search on country and service pages (US, UK, India and others). They vet security, compliance posture and delivery process.
- Product buyers for Trasys AI, AIVA, Gliden and Kitcho (clinics, salons, restaurants, hotels, AI teams). They evaluate a specific product, not custom work.
- Learners and job seekers using the Academy, blog and careers pages.

## Product Purpose
konsilience.tech is the marketing and lead-generation site for Konsilience, an AI-first digital engineering and product studio (team of 12). It presents services, industries, locations, portfolio, products, blog, academy and careers. Success is qualified enquiries and booked calls through the contact forms, plus discoverability by search engines and AI answer engines.

## Positioning
All three, together: a studio that also ships and runs its own products (Trasys AI, AIVA, Gliden, Kitcho), so it knows production AI first-hand. It delivers AI-first engineering end to end (strategy, design, cloud, autonomous agents). It has multi-country delivery presence with country hubs and local pages.

## Operating Context
Next.js 16 App Router site with Tailwind v4, deployed on Vercel. Contact forms post to `app/api/contact`. Admin area exists under `app/admin`. Content lives in `lib/content.ts`, `lib/catalog.ts` and `lib/*Data.ts`. SEO and AI-crawler surfaces (llms.txt, sitemap, JSON-LD) are actively maintained. Changes are made one at a time, explained simply, and committed only after approval; merge and deploy are handled by other people.

## Capabilities and Constraints
- Every link, ID and contact detail comes from `site.config.ts`. Unfilled `{{PLACEHOLDER}}` values stay hidden.
- No unverified claims: say "built to", never "compliant" or "certified" (not SOC 2, PCI or HIPAA certified). Ask before removing any claim, and show a numbered list for the user to keep, reword or remove. Do not delete ranking-helping claims that Google does not fact-check; reframe geo terms instead.
- Project status facts, such as client permission for portfolio work, stay marked open until confirmed.
- Next.js here has breaking changes from older versions: read `node_modules/next/dist/docs/` before writing framework code (see AGENTS.md).

## Brand Commitments
- Name: Konsilience. Flagship products: Trasys AI (LLM observability), AIVA (multilingual AI voice agent), Gliden (ride-hailing), Kitcho (food delivery).
- App products show real app screens on phones, not drawings.
- github.com/trasys is the correct sameAs link.

## Evidence on Hand
- Real product pages and app screens for Trasys, AIVA, Gliden and Kitcho.
- Portfolio content in `lib/` data files, with some entries still awaiting client permission. Do not fabricate clients, testimonials, metrics or certifications.
- Reports and open questions in `docs/`.

## Product Principles
1. Proof over promise: every claim is backed by something real, or it is reworded.
2. Show the real product: real screens and real flows, not illustrations of them.
3. Serve many visitors from one clear path: each audience reaches its page and its next step without detours.
4. One source of truth: details live in config and data files, not scattered through components.
5. Findable by people and by machines: search, structured data and AI crawlers are first-class audiences.

## Accessibility & Inclusion
WCAG AA baseline: sufficient contrast, full keyboard use, visible focus and reduced-motion support.
