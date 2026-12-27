// Package prices and seasonal offers for the ready-made apps (Gliden, Kitcho). The values are edited in
// /admin/pricing and stored in MongoDB; this file holds the shape, the defaults and the offer maths, and is safe
// to import on the server and in the browser.
//
// Nothing is shown on the site until an admin turns on "Show prices on the site" (`published`).

export type PackageId = "launch" | "growth" | "custom";

export type PricePackage = {
  id: PackageId;
  name: string;
  priceUsd: number; // base price, one-time
  startsFrom: boolean; // shown as "from $X" (custom work)
  monthlyUsd: number | null; // hosting, updates and support; null = quoted
  timeline: string;
  includes: string[];
};

export type Offer = {
  id: string;
  label: string; // the occasion, shown on the site: "New Year 2027", "Eid offer"
  percent: number; // discount on the one-time price, 1 to 90
  startsAt: string; // YYYY-MM-DD, first day, inclusive
  endsAt: string; // YYYY-MM-DD, last day, inclusive
  packages: PackageId[]; // which packages it applies to
  active: boolean; // a switch to pause an offer without deleting it
};

export type Pricing = {
  published: boolean;
  aedPerUsd: number; // for the AED line under each price
  packages: PricePackage[];
  offers: Offer[];
  updatedAt?: string;
};

export const DEFAULT_PRICING: Pricing = {
  published: false,
  aedPerUsd: 3.67,
  packages: [
    {
      id: "launch",
      name: "Launch",
      priceUsd: 18000,
      startsFrom: false,
      monthlyUsd: 900,
      timeline: "4 to 6 weeks",
      includes: ["The app in your brand: name, logo and colours", "Rider or customer app, driver or courier app, and admin console", "One city", "App Store and Google Play publishing"],
    },
    {
      id: "growth",
      name: "Growth",
      priceUsd: 35000,
      startsFrom: false,
      monthlyUsd: 1200,
      timeline: "8 to 12 weeks",
      includes: ["Everything in Launch", "Local payments and cash", "Arabic and right-to-left screens", "More cities, and your own pricing, zones and commission", "Two or three custom features"],
    },
    {
      id: "custom",
      name: "Custom",
      priceUsd: 90000,
      startsFrom: true,
      monthlyUsd: null,
      timeline: "From 4 months",
      includes: ["Built around your business model", "The integrations you need", "Your own roadmap"],
    },
  ],
  // The launch offer: standard prices above, 30% off Launch and Growth until the end of January.
  offers: [{ id: "new-year-2027", label: "New Year 2027", percent: 30, startsAt: "2026-12-27", endsAt: "2027-01-31", packages: ["launch", "growth"], active: true }],
};

/** Today's date as YYYY-MM-DD in UTC, so the day boundary is the same on every server. */
export const today = (now = new Date()) => now.toISOString().slice(0, 10);

/** The offer running today, or null. With two at once, the bigger discount wins. */
export function currentOffer(p: Pricing, now = new Date()): Offer | null {
  const d = today(now);
  const live = p.offers.filter((o) => o.active && o.percent > 0 && o.startsAt <= d && d <= o.endsAt);
  return live.sort((a, b) => b.percent - a.percent)[0] ?? null;
}

/** The one-time price after an offer, rounded down to the nearest 100. */
export function offerPrice(pkg: PricePackage, offer: Offer | null): number {
  if (!offer || !offer.packages.includes(pkg.id)) return pkg.priceUsd;
  return Math.floor((pkg.priceUsd * (1 - offer.percent / 100)) / 100) * 100;
}

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
export const aed = (n: number, rate: number) => `AED ${(Math.round((n * rate) / 100) * 100).toLocaleString("en-US")}`;

/** "31 Jan 2027" from YYYY-MM-DD. */
export const dayLabel = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
