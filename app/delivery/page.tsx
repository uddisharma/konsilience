import type { Metadata } from "next";
import { type AppProduct } from "@/components/page/AppProductPage";
import AppScreen from "@/components/features/AppScreen";
import RefinedProductPage from "@/components/page/RefinedProductPage";
import AdVideo from "@/components/ui/AdVideo";
import { image, ogImage } from "@/lib/images";
import { DELIVERY_APP_NAME } from "@/lib/products";
import { siteUrl } from "@/lib/routes";

const title = `${DELIVERY_APP_NAME}: Food Delivery App Platform`;
const description = "A food delivery platform with customer, restaurant and courier apps and an admin console: courier dispatch, live tracking, kitchen display and payouts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/delivery` },
  openGraph: { title: `${title} | Konsilience`, description, url: `${siteUrl}/delivery`, images: [ogImage("/industries/food-delivery")!] },
  twitter: { card: "summary_large_image", title: `${title} | Konsilience`, description, images: [ogImage("/industries/food-delivery")!.url] },
};

// App screen for each feature card, in feature order: [image id for the description, clip in public/app-screens].
const SCREENS: [string, string][] = [
  ["food-dispatch", "kitcho/dispatch"],
  ["food-tracking", "kitcho/tracking"],
  ["food-kitchen", "kitcho/kitchen"],
  ["food-pos", "kitcho/menu"],
  ["food-payouts", "kitcho/payment"],
  ["food-peak", "kitcho/home"],
];

const product: AppProduct = {
  name: DELIVERY_APP_NAME,
  kind: "Food delivery app",
  path: "/delivery",
  placement: "delivery",
  hero: {
    lines: ["Your own food", "delivery app, from", "kitchen to door"],
    text: "Customer, restaurant and courier apps with one admin console, all working from the same live order.",
    note: "Customer app · Restaurant app · Courier app · Admin console",
    demo: (
      <AdVideo
        src="/kitcho-food-delivery-app-4x5-v8.mp4"
        poster="/kitcho-food-delivery-app-poster-v8.jpg"
        loop={false}
        label={`${DELIVERY_APP_NAME} video: one order in the customer app on a phone, from browsing and searching for a Margherita pizza to the cart, payment, live tracking and delivery`}
      />
    ),
    pins: ["Search and compare", "Check out and track it to the door"],
    facts: [
      ["4 apps", "Customer, restaurant, courier, admin"],
      ["Live status", "Shared by all four apps"],
      ["POS sync", "Matches your billing system"],
      ["One console", "Orders, offers and payouts"],
    ],
  },
  why: {
    lines: ["Where food", "delivery orders", "go wrong"],
    text: `Orders often run late because the kitchen, the courier and the customer cannot see the same status. ${DELIVERY_APP_NAME} shows all three the same live order.`,
    items: [
      { tag: "dispatch", title: "Food waits for a courier", text: "If the courier is sent too late, the meal goes cold. If they are sent too early, they wait at the counter while the kitchen cooks." },
      { tag: "status", title: "Where is my order?", text: "Without a live status, customers call the restaurant, and the restaurant calls the courier." },
      { tag: "menu", title: "Sold out, but still on the app", text: "When the app menu does not match the billing system, customers order dishes the kitchen cannot make." },
      { tag: "settlement", title: "Payouts by spreadsheet", text: "Someone has to work out commission, refunds and what each restaurant and courier is owed. Doing it by hand takes time and causes disputes." },
    ],
  },
  features: {
    lines: ["One live order", "across"],
    accent: "all four apps",
    text: "The kitchen, the courier and the customer see the same order, so nobody has to call and ask for its status.",
    images: SCREENS.map(([id]) => id),
    visuals: Object.fromEntries(SCREENS.map(([id, src]) => [id, <AppScreen key={id} src={src} alt={image(id).alt} scroll={id === "food-peak"} />])),
    items: [
      { icon: "clock", title: "Smart courier dispatch", text: "Sends the courier based on how busy the kitchen is, so they arrive as the food is packed." },
      { icon: "pin", title: "Live order tracking", text: "Customers follow the order from the kitchen to their door, with an arrival time that keeps updating." },
      { icon: "food", title: "Kitchen display", text: "New orders ring in the kitchen and show every change to a dish. Staff mark them ready in one tap." },
      { icon: "layers", title: "POS sync", text: "Sold-out dishes and prices in the app match the restaurant's own billing system." },
      { icon: "bank", title: "Commission and payouts", text: "Set a commission for each restaurant, and settle with restaurants and couriers from one place." },
      { icon: "bolt", title: "Ready for peak hours", text: "Menus and checkout are designed to stay quick through lunch, dinner and festival rushes." },
    ],
  },
  steps: {
    eyebrow: "How an order works",
    lines: ["An order in", "four steps"],
    items: [
      { tag: "customer", title: "Order", text: "The customer picks a restaurant, fills the cart and pays." },
      { tag: "restaurant", title: "Cook", text: "The restaurant accepts the order, and the kitchen sees every item and change." },
      { tag: "courier", title: "Pick up", text: `${DELIVERY_APP_NAME} sends a nearby courier, who arrives as the food is packed.` },
      { tag: "courier", title: "Deliver", text: "The customer tracks the courier to the door and rates the order." },
    ],
  },
  audience: {
    lines: ["For restaurants", "and marketplaces"],
    text: "Run it for one restaurant group, or for a marketplace that covers a whole city. Customers, kitchens, couriers and your own staff each get their own screens.",
    labels: ["Built for", "Includes"],
    rows: [
      ["Restaurant groups", "Cloud kitchens", "Food courts", "Cafes", "Bakeries", "City marketplaces", "Hotel kitchens"],
      ["Restaurant search", "Cart and offers", "Order alerts", "Menu and stock", "Courier routes", "Courier earnings", "Daily sales", "Refunds", "Support", "Commission"],
    ],
  },
  demo: {
    lines: ["Walk through it", "with our team"],
    text: "Book a call with the team that builds it. We will show you the four apps and plan how you would run your orders on them.",
    points: ["Follow one order through all four apps", "See the kitchen and courier side", "Talk through your menu, zones and launch"],
  },
  faqs: [
    { q: `What is ${DELIVERY_APP_NAME}?`, a: `${DELIVERY_APP_NAME} by Konsilience is a food delivery platform you run under your own brand. Customer, restaurant and courier apps share one live order, and you manage it all from an admin console.` },
    { q: "Which apps are included?", a: "There are four: a customer app to order and track, a restaurant app to accept orders and manage the menu, a courier app for pickups and drop-offs, and an admin console for orders, restaurants, offers, refunds and support." },
    { q: "How does courier dispatch work?", a: "It checks how busy the kitchen is, then sends a nearby courier who arrives as the food is packed. It does not send one the moment the order is placed." },
    { q: "Does it work with a restaurant's billing system?", a: "POS sync matches sold-out dishes and prices in the app to the restaurant's own system. On the call, tell us which system you use and we will plan the connection." },
    { q: "How do commission and payouts work?", a: "You set a commission for each restaurant, and settle with restaurants and couriers from the admin console." },
    { q: "Can we use our own brand?", a: "Yes. The apps run under your brand, and we plan the branding and the launch with you." },
  ],
  cta: { lines: ["Want a delivery app", "for your market?"], text: "Tell us how you deliver today and we will plan the apps with you." },
};

export default function DeliveryPage() {
  return <RefinedProductPage product={product} />;
}
