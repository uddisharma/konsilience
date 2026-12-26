import { siteConfig } from "@/site.config";

// Product names: change them here and every page, menu and link follows.
export const RIDE_APP_NAME = "Gliden";
export const DELIVERY_APP_NAME = "Kitcho";

export type ProductFeature = { icon: string; title: string; text: string; href: string };
export type Product = {
  slug: string;
  name: string;
  icon: string; // used where the product has no logo yet (see components/ui/ProductLogo)
  accent: string; // phone mockup, and the logo tile where there is no logo yet (hex)
  line: string;
  cta: string;
  href: string;
  features: ProductFeature[];
};

// Our own products in display order. Feeds the header's Products menu and the /products page.
export const products: Product[] = [
  {
    slug: "trasys-ai",
    name: siteConfig.trasys.name,
    icon: "eye",
    accent: "#12805f",
    line: "See every trace, token and loop in your AI stack, in one place.",
    cta: `Explore ${siteConfig.trasys.name}`,
    href: "/trasys",
    features: [
      { icon: "eye", title: "LLM call tracing", text: "Every prompt, completion and tool call, with latency.", href: "/trasys#features" },
      { icon: "chart", title: "Token cost tracking", text: "Spend per model, feature and customer, with alerts.", href: "/trasys#features" },
      { icon: "bolt", title: "Loop detection", text: "Catch runaway agents and cap spend automatically.", href: "/trasys#features" },
      { icon: "search", title: "Natural-language search", text: "Ask about anomalies in plain English.", href: "/trasys#features" },
    ],
  },
  {
    slug: "aiva",
    name: siteConfig.aiva.name,
    icon: "phone",
    accent: "#6d4bb3",
    line: `Answers your business calls 24/7, in ${siteConfig.aiva.languages.length} languages.`,
    cta: `Explore ${siteConfig.aiva.name}`,
    href: "/aiva",
    features: [
      { icon: "calendar", title: "Books appointments", text: "Books, reschedules and runs the waitlist.", href: "/aiva#features" },
      { icon: "cart", title: "Takes orders", text: "Pickup and delivery orders, confirmed item by item.", href: "/aiva#features" },
      { icon: "users", title: "Hands over to staff", text: "Transfers the caller, or logs a callback request.", href: "/aiva#features" },
      { icon: "doc", title: "Summarises every call", text: "A written summary with the caller's sentiment.", href: "/aiva#features" },
    ],
  },
  {
    slug: "ride-hailing-app",
    name: RIDE_APP_NAME,
    icon: "pin",
    accent: "#1a69fd",
    line: "A ride-hailing app with rider, driver and admin sides.",
    cta: `Explore ${RIDE_APP_NAME}`,
    href: "/ride-hailing",
    features: [
      { icon: "bolt", title: "Smart driver matching", text: "Scores drivers by distance, rating and acceptance.", href: "/ride-hailing#features" },
      { icon: "bank", title: "Upfront fares", text: "The price of every ride type, before booking.", href: "/ride-hailing#features" },
      { icon: "lock", title: "PIN-verified pickups", text: "A trip starts only with the rider's 4-digit PIN.", href: "/ride-hailing#features" },
      { icon: "layers", title: "Wallet and payouts", text: "Riders pay in the app, drivers cash out to a bank.", href: "/ride-hailing#features" },
    ],
  },
  {
    slug: "delivery-app",
    name: DELIVERY_APP_NAME,
    icon: "truck",
    accent: "#c2410c",
    line: "A food delivery app for customers, kitchens and couriers.",
    cta: `Explore ${DELIVERY_APP_NAME}`,
    href: "/delivery",
    features: [
      { icon: "pin", title: "Live order tracking", text: "From the kitchen to the door, with arrival time.", href: "/delivery#features" },
      { icon: "clock", title: "Smart courier dispatch", text: "Sends the courier when the order is nearly packed.", href: "/delivery#features" },
      { icon: "food", title: "Kitchen display", text: "Order alerts and one-tap ready status for staff.", href: "/delivery#features" },
      { icon: "layers", title: "POS sync", text: "Orders and sold-out items stay in step with your POS.", href: "/delivery#features" },
    ],
  },
];
