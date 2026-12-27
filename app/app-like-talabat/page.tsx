import type { Metadata } from "next";
import AppScreen from "@/components/features/AppScreen";
import LikeAppPage, { type LikeApp } from "@/components/page/LikeAppPage";
import { image, ogImage } from "@/lib/images";
import { DELIVERY_APP_NAME, products } from "@/lib/products";
import { siteUrl } from "@/lib/routes";

const title = "App Like Talabat: How to Launch Your Own";
const description = "What an app like Talabat needs before launch: the four apps, the rules you set, ready-made or custom, and the steps to start your marketplace.";

// Refreshed hourly, so an offer appears on its first day and goes on the day after its last.
export const revalidate = 3600;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/app-like-talabat` },
  openGraph: { title: `${title} | Konsilience`, description, url: `${siteUrl}/app-like-talabat`, images: [ogImage("/industries/food-delivery")!] },
  twitter: { card: "summary_large_image", title: `${title} | Konsilience`, description, images: [ogImage("/industries/food-delivery")!.url] },
};

const page: LikeApp = {
  path: "/app-like-talabat",
  crumb: "App like Talabat",
  placement: "app_like_talabat",
  product: { name: DELIVERY_APP_NAME, href: "/delivery", poster: products.find((p) => p.href === "/delivery")!.poster },
  hero: {
    lines: ["How to launch", "an app like Talabat", "in your market"],
    text: "An app like Talabat or Uber Eats is a marketplace: customers order from many restaurants in one place, and couriers bring the food. It takes four apps. This page covers what each one does, what you have to decide, and how to start.",
    note: `The screens here are from ${DELIVERY_APP_NAME}, our own food delivery app. Konsilience is not connected to Talabat or Uber Eats.`,
  },
  parts: {
    lines: ["The four apps", "you need"],
    text: "Customers only see one of them. The kitchen and the courier need their own, or orders get lost between them.",
    rows: [
      { name: "Customer app", does: "Find a restaurant, order, pay and follow the food to the door.", without: "Orders come by phone and chat, with no menu, price or status in one place." },
      { name: "Restaurant app", does: "Accept orders, show them to the kitchen, and mark dishes ready or sold out.", without: "Staff copy orders by hand, and customers buy dishes that are finished." },
      { name: "Courier app", does: "Get a pickup, find the restaurant and the customer, and see earnings.", without: "Someone has to call couriers one by one for each order." },
      { name: "Admin console", does: "Add restaurants, set commission, handle refunds and pay everyone their share.", without: "Payouts are worked out in a spreadsheet every week." },
    ],
  },
  screens: {
    lines: ["How an order looks", "in a working app"],
    text: `Three moments that decide whether a customer orders again, shown on real ${DELIVERY_APP_NAME} screens with sample data.`,
    items: [
      { title: "Choosing: a clear menu", text: "Dishes, prices and the cart total are visible before checkout.", visual: <AppScreen src="kitcho/menu" alt={image("food-pos").alt} /> },
      { title: "Paying: the usual ways", text: "Card, wallet and cash on delivery sit on one screen.", visual: <AppScreen src="kitcho/payment" alt={image("food-payouts").alt} /> },
      { title: "Waiting: a live map", text: "The customer sees where the courier is and which stage the order has reached.", visual: <AppScreen src="kitcho/tracking" alt={image("food-tracking").alt} /> },
    ],
    credit: "Map data © OpenStreetMap contributors.",
  },
  decisions: {
    lines: ["Five things to", "decide first"],
    text: "A marketplace has three groups to keep happy: customers, restaurants and couriers. Your answers here affect all three.",
    items: [
      { title: "Which area and which food?", text: "Start where you can sign enough good restaurants close together. A town, a campus or a district the big apps serve badly is easier to win than a capital city." },
      { title: "What do restaurants pay?", text: "A commission per order is common, and a monthly fee is another option. Restaurants earn little on each dish, so ask a few of them what they could accept before you set it." },
      { title: "Who delivers?", text: "You can run your own couriers, let restaurants use theirs, or mix both. This changes your costs, the delivery fee and who handles a late order." },
      { title: "How do people pay?", text: "If many customers pay cash, decide how couriers hand it in. For cards, wallets or mobile money, list the services people in your market already trust." },
      { title: "Who pays when an order goes wrong?", text: "Write the refund rules before launch: a missing dish, a cold meal, a customer who does not answer the door. Restaurants and couriers should agree to them when they join." },
    ],
  },
  compare: {
    lines: ["Ready-made app", "or built from zero?"],
    text: "Both can carry your own brand. The choice depends on how different your marketplace is from the usual one.",
    rows: [
      { topic: "Where you begin", ready: "With customer, restaurant, courier and admin apps that already share one order.", custom: "With a plan for four apps that have to be designed, built and connected." },
      { topic: "What you can change", ready: "Brand, restaurants, commission and offers first. New order types are extra development.", custom: "Everything, because nothing exists yet." },
      { topic: "What you test", ready: "Your restaurants, menus, couriers, zones and payments.", custom: "All of that, and whether the four apps stay in step." },
      { topic: "Good fit", ready: "A city marketplace, or a restaurant group that wants its own delivery app.", custom: "A model that ready apps do not support, such as unusual stock or delivery rules." },
    ],
  },
  steps: {
    lines: ["From idea to", "first orders"],
    items: [
      { title: "Sign the first restaurants", text: "Visit them in person. Agree on commission, preparation times and who updates the menu." },
      { title: "Choose the app", text: "Ask to see all four apps in one live demo. Place an order and follow it from the kitchen to the courier." },
      { title: "Load menus and zones", text: "Add your brand, menus, photos, delivery areas and fees. Connect the payment methods." },
      { title: "Open in one area", text: "Start with a small group of customers, watch late orders and refunds, then add the next area." },
    ],
  },
  faqs: [
    { q: "Can a small company compete with Talabat?", a: "In a big city it is hard, because the large apps spend heavily on discounts. Smaller towns, one type of food or a group of restaurants that wants lower commission are more realistic places to start." },
    { q: "What is the difference between a Talabat clone and a white-label delivery app?", a: "People use both for a ready-made delivery app. \"Clone\" often means a script that copies the look of Talabat. A white-label app is a product that carries your own name and design. Do not copy Talabat's name, logo or design, as they belong to Talabat." },
    { q: "Can one restaurant use an app like this?", a: "Yes. A single restaurant or a group can run the same apps with only its own menus. It then takes orders directly, without a marketplace in between." },
    { q: "Do I need my own couriers from the first day?", a: "Not always. Some restaurants already have drivers. If yours do, decide whether they will use the courier app, so customers can still follow the order." },
    { q: `How is ${DELIVERY_APP_NAME} related to this?`, a: `${DELIVERY_APP_NAME} is our ready-made food delivery app that you run under your own brand. The [${DELIVERY_APP_NAME} page](/delivery) shows what customers, restaurants, couriers and your team can do in it.` },
  ],
  other: { label: "an app like Uber", href: "/app-like-uber" },
  cta: { lines: ["Planning a food app", "for your market?"], text: "Tell us the area, the restaurants and how food is delivered there today. We will show you the four apps and what would need to change for you." },
};

export default function AppLikeTalabatPage() {
  return <LikeAppPage page={page} />;
}
