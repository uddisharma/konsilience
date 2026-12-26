# Visual / Mobile SEO Audit — konsilience.tech

Date: 2026-12-25
Pages audited:
1. Homepage — https://www.konsilience.tech
2. UAE country hub — https://www.konsilience.tech/ae
3. Qatar service page — https://www.konsilience.tech/qa/software-development-company-qatar
4. Arabic service page — https://www.konsilience.tech/ae/mobile-app-development-company-dubai/ar

Browser runtime: Playwright/Chromium via `claude-seo`, sandboxed (`sandbox: true` for all live renders — no sandbox warning needed).

Screenshots saved to `docs/konsilience.tech-audit/screenshots/`:
- `home_desktop.png`, `home_laptop.png`, `home_tablet.png`, `home_mobile.png`
- `ae_desktop.png`, `ae_laptop.png`, `ae_tablet.png`, `ae_mobile.png`
- `qa_desktop.png`, `qa_laptop.png`, `qa_tablet.png`, `qa_mobile.png`
- `ar_desktop.png`, `ar_laptop.png`, `ar_tablet.png`, `ar_mobile.png`

---

## 1. Homepage (https://www.konsilience.tech)

**Above the fold (desktop 1920x1080):**
- H1 "Engineering the Next Generation of Digital Systems with AI" — visible, no scroll needed.
- Primary CTA "Book a Free Consultation" visible, high-contrast blue button, plus secondary "5.0 rated on Clutch" trust badge.
- Minor issue: the horizontal service-chip strip (SAAS / MOBILE / WEB / CLOUD / MVP / DESIGN / AI AGENTS...) is clipped at the left edge ("TS ... ilots" truncated text visible) — appears to be an infinite/marquee carousel bleeding past the viewport by design, but worth confirming it isn't an unintended overflow/clipping bug. Not a correctness blocker since it reads as a scrolling ticker, but the truncated label at frame edge looks visually unpolished on first load.

**Above the fold (mobile 375x812):**
- H1, subcopy, and CTA all fully visible without scrolling — good mobile-first hero.
- CTA button "Book a Free Consultation" is full-width with generous height (~70px tall in screenshot-space, well above the 48x48px touch-target guideline).
- Hamburger menu icon top-right is a reasonably sized tappable icon.
- Sticky announcement bar ("The Enterprise AI Playbook 2026 is live...") with a small "X" close control — the close icon appears visually small (~24px glyph with modest padding); recommend verifying it meets the 24x24 CSS px WCAG 2.2 AA minimum and ideally bump toward 48x48 for easier dismissal on mobile.

**CLS risk:** Hero text and CTA are present in the initial screenshot capture with no placeholder/empty states observed; no obvious layout-shift-prone elements (no late-loading ads/iframes above the fold).

---

## 2. UAE country hub (/ae)

**Desktop & mobile:**
- Breadcrumb-style locale badge ("United Arab Emirates Regional Technology Hub • Dubai") with UAE flag icon, renders cleanly, wraps correctly to two lines on mobile without overflow.
- H1 "Mobile App & Custom Software Development in Dubai, UAE" fully visible above the fold on both viewports.
- Primary CTA "Book a Consultation for United Arab Emirates" and secondary "View All Global Locations" both visible without scrolling on mobile — stacked, full-width, good touch target height.
- Three feature cards (Timezone Alignment / Offshore Economics / Regulatory Rigor) sit just below the fold on mobile (acceptable — primary CTA is still above the fold, which is what matters most).
- No horizontal scroll, no overlapping elements observed.

---

## 3. Qatar service page (/qa/software-development-company-qatar)

**Desktop & mobile:**
- Same template pattern as the UAE hub — consistent design system.
- H1 "Custom Software Development Company in Qatar" and dual CTAs ("Book a Regional Discovery Call" / "Explore Qatar Hub") fully visible above the fold on mobile.
- Qatar flag + badge row renders correctly, no clipping.
- No visual issues found; consistent with the UAE hub template, good signal for template-level consistency across regional pages.

---

## 4. Arabic page (/ae/mobile-app-development-company-dubai/ar) — lang/dir bug check

**Live-site HTML inspection (rendered via Playwright, confirmed via raw HTML content captured today):**

```html
<html lang="en" class="t0mrfW_variable _c8B_a_variable">
```

- Confirmed: the live site's root `<html>` tag still reports `lang="en"` and has **no `dir` attribute at all** on the `<html>` element. The fix committed locally (setting `lang="ar" dir="rtl"` on the document root) has **not yet reached production** — this is a deploy-pending issue, not a residual code bug.
- However, the page body does wrap its localized content in a scoped container:
  ```html
  <div lang="ar" dir="rtl" class="text-right">...</div>
  ```
  This inner wrapper is present and correctly scoped around the Arabic hero/body content.

**Visual result (screenshots `ar_desktop.png`, `ar_mobile.png`):**
- Despite the `<html>`-level bug, the page **visually renders correctly as RTL** where it matters: the H1, breadcrumbs, badge pill, body copy, and feature cards are all right-aligned, Arabic text flows correctly right-to-left, and the breadcrumb order ("الرئيسية ‹ United Arab Emirates ‹ شركة تطوير...") reads correctly in RTL visual order.
- The top navigation bar (Services / Portfolio / About / Academy / Trasys AI / Konsilience AI / Konsilience Digital / "Book a 15-min call") remains in LTR English, which is expected since global nav is shared across locales and not part of the localized content wrapper.
- No visible overlap, no text cutoff, no mixed-direction glitches (e.g., no reversed punctuation, no left-aligned Arabic paragraphs) were observed in either desktop or mobile captures.
- **Residual risk despite the wrapper working visually:** because `dir` is unset at the `<html>` level, any content that falls outside the scoped `<div lang="ar" dir="rtl">` (modals, toasts, the cookie/announcement banner, third-party widgets like the chat bubble, browser-native UI like address-bar suggestions, find-in-page, or any parts of the SSR output that stream before hydration completes) could render LTR-default. This is a correctness/accessibility issue for screen readers and browser language-detection (translate prompts, pronunciation) even though the pixels look fine in this capture. Recommend confirming the local fix deploys to production and re-verifying the `<html>` tag afterward.

---

## Touch Target / WCAG 2.2 AA Summary (mobile, 375x812)

| Element | Page(s) | Observed size (approx.) | Assessment |
|---|---|---|---|
| Primary CTA buttons | Home, /ae, /qa | Full-width, ~60-70px tall | Pass — well above 48x48 guideline |
| Hamburger menu icon | All | Icon ~24px with padding, tappable area appears ≥44px | Likely pass, recommend DOM measurement to confirm |
| Announcement-bar close "X" | All (shared layout) | Small glyph, modest padding | Borderline — verify ≥24x24 CSS px tap area; recommend enlarging toward 48x48 |
| Badge/locale pill (non-interactive) | /ae, /qa, /ar | N/A | Not an interactive target, no WCAG concern |

No horizontal scrollbars or overflow were observed on any of the four mobile captures.

---

## Overall Assessment

- **Above-the-fold quality:** Strong across all four pages — H1 and primary CTA are visible without scrolling on both desktop and mobile for every page tested.
- **Mobile responsiveness:** Good. Consistent template, no overlapping elements, no horizontal scroll, readable text sizes.
- **CLS risk:** Low based on static capture; no empty-state flashes observed, but recommend a Lighthouse/CrUX CLS check in the performance audit to confirm with real paint timing (this visual audit only captures settled state, not the loading sequence).
- **Arabic/RTL page:** Visually correct RTL layout today thanks to the scoped inner wrapper, but the root-level `lang="en"` / missing `dir` bug is still live in production. This is an accessibility and SEO hreflang-signal issue (screen readers, translation prompts, and search engines all read the `<html lang>` attribute as the page's authoritative language) even though human readers won't notice a visual problem. Priority: confirm deployment of the already-committed fix.
