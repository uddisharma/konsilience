import type { NextConfig } from "next";

// HTTP 301: the brief asks for 301s (permanent: true would send 308).
const MOVED_PERMANENTLY = 301;

const nextConfig: NextConfig = {
  experimental: {
    // Cap build workers (default is one per CPU core). 11 parallel workers exhausted memory on a
    // 16 GB Windows machine during page generation ("Fatal process out of memory").
    cpus: 4,
    // simple-icons ships no ESM entry, so named imports can pull the whole icon index into the
    // bundle; this rewrites them to per-icon imports (BrandIcon, Partners, WhatsAppIcon).
    optimizePackageImports: ["simple-icons"],
  },

  // Every removed or renamed URL gets a 301 here (logged in docs/CHANGELOG.md).
  async redirects() {
    return [
      // konsilience.net serves a full duplicate of the site from the same deployment, which Google
      // reads as a second copy. Send every .net URL permanently to the same path on the .tech site.
      // Matching is on the Host header, so it covers http and https; www and non-www are two rules.
      { source: "/:path*", has: [{ type: "host", value: "konsilience.net" }], destination: "https://www.konsilience.tech/:path*", statusCode: MOVED_PERMANENTLY },
      { source: "/:path*", has: [{ type: "host", value: "www.konsilience.net" }], destination: "https://www.konsilience.tech/:path*", statusCode: MOVED_PERMANENTLY },
      // AI landing moved into Services (2026-12-27): /ai is now the AI Solutions service page, which carries
      // its solution cards, responsible-AI list and stack. /ai 301s there. The /ai/<solution> pages stay.
      { source: "/ai", destination: "/services/ai-solutions", statusCode: MOVED_PERMANENTLY },
      // Case studies for products that are not ours were removed (2026-12-27); their pages go to the portfolio.
      { source: "/portfolio/omnichannel-helpdesk", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/legal-practice-suite", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/enterprise-hrms", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/field-service-platform", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/property-management-cloud", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/shared-inbox-help-desk", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/browser-telehealth", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/trade-job-manager", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/landlord-management-app", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/visual-inventory-tracker", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/construction-field-reporting", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/salon-and-spa-booking", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/ai-hair-intelligence-platform", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      // Two more removed on 2026-12-28, so the Development list holds the six case studies.
      { source: "/portfolio/zero-commission-storefronts", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      { source: "/portfolio/bus-operator-platform", destination: "/portfolio", statusCode: MOVED_PERMANENTLY },
      // Regional consolidation (2026-12-24): the /locations/<country> overview pages duplicated the
      // /<country> hubs for the same "software development <country>" intent. The hubs now render the
      // former locations content, so each /locations/<slug> 301s to its hub. /locations (index) stays.
      { source: "/locations/usa", destination: "/us", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/uae", destination: "/ae", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/dubai", destination: "/ae", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/canada", destination: "/ca", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/uk", destination: "/uk", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/australia", destination: "/au", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/germany", destination: "/de", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/saudi-arabia", destination: "/sa", statusCode: MOVED_PERMANENTLY },
      // Defensive only: these country/city slugs never existed under /locations (GCC expansion
      // 2026-12), but someone may still guess or link a /locations/<slug> URL for them.
      { source: "/locations/qatar", destination: "/qa", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/doha", destination: "/qa", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/oman", destination: "/om", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/muscat", destination: "/om", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/bahrain", destination: "/bh", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/manama", destination: "/bh", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/kuwait", destination: "/kw", statusCode: MOVED_PERMANENTLY },
      { source: "/locations/kuwait-city", destination: "/kw", statusCode: MOVED_PERMANENTLY },
      // Duplicate of /llms.txt under a non-standard name.
      { source: "/llm.txt", destination: "/llms.txt", statusCode: MOVED_PERMANENTLY },
      // Shorter slugs (2026-11-28): /trasys-ai → /trasys, /ai-solutions → /ai, /digital-marketing → /digital.
      { source: "/trasys-ai", destination: "/trasys", statusCode: MOVED_PERMANENTLY },
      { source: "/ai-solutions/:path*", destination: "/ai/:path*", statusCode: MOVED_PERMANENTLY },
      { source: "/digital-marketing", destination: "/digital", statusCode: MOVED_PERMANENTLY },
      // /resources only led to a noindexed placeholder (2026-12-20); the blog is the resources hub.
      { source: "/resources", destination: "/blog", statusCode: MOVED_PERMANENTLY },
      // Training moved under the Academy (2026-12-21): /training → /academy, /training/developer-roadmap → /academy/developer-roadmap.
      { source: "/training/:path*", destination: "/academy/:path*", statusCode: MOVED_PERMANENTLY },
      // Service list reduced to 22 services under 5 main services (2026-11-28): each removed page goes to its
      // closest replacement, or to /services when there is none.
      { source: "/services/ui-ux-design", destination: "/services/web-and-mobile-apps", statusCode: MOVED_PERMANENTLY },
      { source: "/services/mobile-app-development", destination: "/services/web-and-mobile-apps", statusCode: MOVED_PERMANENTLY },
      { source: "/services/web-development", destination: "/services/web-and-mobile-apps", statusCode: MOVED_PERMANENTLY },
      { source: "/services/custom-software-development", destination: "/services/saas-and-mvp-development", statusCode: MOVED_PERMANENTLY },
      { source: "/services/qa-and-testing", destination: "/services/web-and-mobile-apps", statusCode: MOVED_PERMANENTLY },
      { source: "/services/devops", destination: "/services/managed-devops", statusCode: MOVED_PERMANENTLY },
      { source: "/services/product-management", destination: "/services/saas-and-mvp-development", statusCode: MOVED_PERMANENTLY },
      { source: "/services/search-engine-optimization", destination: "/services/seo-and-local-seo", statusCode: MOVED_PERMANENTLY },
      { source: "/services/performance-marketing-and-ppc", destination: "/services/performance-marketing", statusCode: MOVED_PERMANENTLY },
      { source: "/services/social-media-marketing", destination: "/services/content-and-social-media", statusCode: MOVED_PERMANENTLY },
      { source: "/services/content-marketing-and-copywriting", destination: "/services/content-and-social-media", statusCode: MOVED_PERMANENTLY },
      { source: "/services/conversion-rate-optimization", destination: "/services/website-and-seo-audit", statusCode: MOVED_PERMANENTLY },
      { source: "/services/email-marketing-and-automation", destination: "/services/ai-marketing-automation", statusCode: MOVED_PERMANENTLY },
      { source: "/services/cloud-services", destination: "/services/cloud-migration", statusCode: MOVED_PERMANENTLY },
      { source: "/services/blockchain-development", destination: "/services", statusCode: MOVED_PERMANENTLY },
      { source: "/services/cybersecurity", destination: "/services/application-security-audit", statusCode: MOVED_PERMANENTLY },
      { source: "/services/iot-development", destination: "/services", statusCode: MOVED_PERMANENTLY },
      { source: "/services/ar-vr-development", destination: "/services", statusCode: MOVED_PERMANENTLY },
      { source: "/services/it-consulting", destination: "/services", statusCode: MOVED_PERMANENTLY },
      { source: "/services/software-consulting", destination: "/services", statusCode: MOVED_PERMANENTLY },
      { source: "/services/fintech-consulting", destination: "/services", statusCode: MOVED_PERMANENTLY },
      { source: "/services/mobile-app-consulting", destination: "/services/web-and-mobile-apps", statusCode: MOVED_PERMANENTLY },
      { source: "/services/big-data", destination: "/services/backend-and-api-development", statusCode: MOVED_PERMANENTLY },
      { source: "/services/data-analytics", destination: "/services/backend-and-api-development", statusCode: MOVED_PERMANENTLY },
      { source: "/services/business-intelligence", destination: "/services/backend-and-api-development", statusCode: MOVED_PERMANENTLY },
      { source: "/services/managed-it-services", destination: "/services/managed-devops", statusCode: MOVED_PERMANENTLY },
      { source: "/services/dedicated-teams", destination: "/services", statusCode: MOVED_PERMANENTLY },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            // The site uses none of these; embeds (Tawk, Calendly, YouTube, Clutch, Maps) don't need them either.
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          {
            // Enforced: 'unsafe-inline' is required for Next.js inline hydration + the theme-boot
            // script. Covers every third-party origin actually loaded site-wide: Calendly (/trasys),
            // tawk.to chat (ConversionWidgets), GA4 (lib/analytics.ts), the office map (Office.tsx),
            // and blog video embeds (YouTube-nocookie, Vimeo, Loom — lib/blog/utils.ts).
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'none'",
              "form-action 'self'",
              "upgrade-insecure-requests",
              "script-src 'self' 'unsafe-inline' https://assets.calendly.com https://embed.tawk.to https://cdn.jsdelivr.net/emojione/2.2.7/ https://www.googletagmanager.com https://widget.clutch.co https://challenges.cloudflare.com",
              "style-src 'self' 'unsafe-inline' https://assets.calendly.com https://embed.tawk.to",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data: https://assets.calendly.com https://*.tawk.to",
              "connect-src 'self' https://calendly.com https://assets.calendly.com https://*.cal.com https://*.tawk.to wss://*.tawk.to https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://widget.clutch.co https://challenges.cloudflare.com",
              "frame-src 'self' https://calendly.com https://cal.com https://*.cal.com https://maps.google.com https://www.google.com https://www.youtube-nocookie.com https://*.tawk.to https://player.vimeo.com https://www.loom.com https://challenges.cloudflare.com https://widget.clutch.co",
              "worker-src 'self' blob:",
              "manifest-src 'self'",
              "media-src 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
