import type { Metadata } from "next";
import AppScreen from "@/components/features/AppScreen";
import LikeAppPage, { type LikeApp } from "@/components/page/LikeAppPage";
import { image, ogImage } from "@/lib/images";
import { products, RIDE_APP_NAME } from "@/lib/products";
import { siteUrl } from "@/lib/routes";

const title = "App Like Uber: How to Launch Your Own";
const description = "What an app like Uber needs before launch: the three apps, the rules you set, ready-made or custom, and the steps to start rides in your city.";

// Refreshed hourly, so an offer appears on its first day and goes on the day after its last.
export const revalidate = 3600;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/app-like-uber` },
  openGraph: { title: `${title} | Konsilience`, description, url: `${siteUrl}/app-like-uber`, images: [ogImage("/industries/on-demand")!] },
  twitter: { card: "summary_large_image", title: `${title} | Konsilience`, description, images: [ogImage("/industries/on-demand")!.url] },
};

const REGISTRATION_SOURCE = "https://www.sanews.gov.za/south-africa/e-hailing-app-providers-urged-register-transport-dept";

const page: LikeApp = {
  path: "/app-like-uber",
  crumb: "App like Uber",
  placement: "app_like_uber",
  product: { name: RIDE_APP_NAME, href: "/ride-hailing", poster: products.find((p) => p.href === "/ride-hailing")!.poster },
  hero: {
    lines: ["How to launch", "an app like Uber", "in your city"],
    text: "An app like Uber is three apps that share one live trip: one for riders, one for drivers and one for the team that runs the service. This page covers what each one does, what you have to decide, and how to start.",
    note: `The screens here are from ${RIDE_APP_NAME}, our own ride-hailing app. Konsilience is not connected to Uber.`,
  },
  parts: {
    lines: ["The three apps", "you need"],
    text: "Most people picture the rider app. The other two decide whether the service works on a busy evening.",
    rows: [
      { name: "Rider app", does: "Set a destination, see the fare, book, follow the car, pay and rate the trip.", without: "People call or message for a car, and someone has to answer every time." },
      { name: "Driver app", does: "Receive an offer, accept or pass, reach the pickup, finish the trip and see earnings.", without: "Drivers get trips by phone, and nobody can see who is free." },
      { name: "Admin console", does: "Approve drivers, set prices, watch trips on a map and answer complaints.", without: "Prices, drivers and disputes are managed in spreadsheets and chat groups." },
    ],
  },
  screens: {
    lines: ["How a trip looks", "in a working app"],
    text: `Three moments every rider judges the service on, shown on real ${RIDE_APP_NAME} screens with sample data.`,
    items: [
      { title: "Before booking: the price", text: "The rider sees a fare for each ride type first, so there is nothing to argue about at the end.", visual: <AppScreen src="gliden/fares" alt={image("ride-fares").alt} /> },
      { title: "At the pickup: the right car", text: "The driver enters the rider's 4-digit PIN before the trip can start.", visual: <AppScreen src="gliden/pin" alt={image("ride-pin").alt} /> },
      { title: "On the way: the live map", text: "Rider and admin follow the same car until drop-off.", visual: <AppScreen src="gliden/tracking" alt={image("ride-tracking").alt} /> },
    ],
    credit: "Car model: Eric Chadwick, Darmstadt Graphics Group, CC BY 4.0, modified. Map data © OpenStreetMap contributors.",
  },
  decisions: {
    lines: ["Five things to", "decide first"],
    text: "The software follows these answers. Settle them before you talk to any developer, including us.",
    items: [
      { title: "Which area do you start in?", text: "Riders leave when no car is near. One town or a few busy districts with enough drivers works better than a whole country with a few." },
      { title: "How do you earn?", text: "You can take a commission from each trip, or charge drivers a fixed fee per day or week. Drivers compare this with what the big apps take, so it is also your main argument for getting them to join." },
      { title: "How are fares set?", text: "Decide the base fare, the price per kilometre and minute, and how far prices may rise when demand is high." },
      { title: "How do people pay?", text: "Cards, cash, mobile money and wallets differ by country. List the ones your riders already use, because each one has to be connected and tested." },
      {
        title: "What does the law ask for?",
        text: (
          <>
            Rules differ by country and sometimes by city. In South Africa, for example, e-hailing platforms have to{" "}
            <a href={REGISTRATION_SOURCE} target="_blank" rel="noopener noreferrer" className="av-link">register their app with the National Public Transport Regulator</a>. Ask your local transport authority before you sign up drivers.
          </>
        ),
      },
    ],
  },
  compare: {
    lines: ["Ready-made app", "or built from zero?"],
    text: "Both can end up looking like your own brand. They differ in where you begin and what you can change.",
    rows: [
      { topic: "Where you begin", ready: "With rider, driver and admin apps that already run a full trip.", custom: "With designs and a plan. Every screen is still to be built." },
      { topic: "What you can change", ready: "Brand, prices and settings first. Changes to how a trip works are extra development.", custom: "Everything, because nothing exists yet." },
      { topic: "What you test", ready: "Your city: maps, payments, drivers and prices.", custom: "Your city and the whole software." },
      { topic: "Good fit", ready: "A taxi fleet or new local service that works the usual way: book, match, ride, pay.", custom: "A service whose trips work in a way no ready app supports." },
    ],
  },
  steps: {
    lines: ["From idea to", "first trips"],
    items: [
      { title: "Check rules and drivers", text: "Confirm the licence you need, and talk to drivers about what would make them switch." },
      { title: "Choose the app", text: "Ask for a live demo of all three apps, not only the rider app. Follow one trip from request to payout." },
      { title: "Set it up for your city", text: "Add your brand, fares, service area and payment methods. Approve the first drivers." },
      { title: "Test small, then open", text: "Run real trips with a small group. Fix what goes wrong before you invite the public." },
    ],
  },
  faqs: [
    { q: "Can I start my own app like Uber?", a: "Yes. You need rider, driver and admin apps, enough drivers in one area, a way to take payments, and any licence your country asks for. The app is one part of it. Finding drivers and riders is the larger job." },
    { q: "What is the difference between an Uber clone and a white-label taxi app?", a: "People use both for a ready-made ride app. \"Clone\" often means a script or source code that copies the look of Uber. A white-label app is a product that carries your own name and design. Do not copy Uber's name, logo or design, as they belong to Uber." },
    { q: "Do I need both an iPhone and an Android app?", a: "It depends on your riders and drivers. Check which phones they use in your city, then decide what to open with." },
    { q: "Can a taxi company use an app like this?", a: "Yes. A fleet that takes bookings by phone can give its drivers the driver app and let regular customers book in the rider app. The office sees every trip in the admin console." },
    { q: `How is ${RIDE_APP_NAME} related to this?`, a: `${RIDE_APP_NAME} is our ready-made ride-hailing app that you run under your own brand. The [${RIDE_APP_NAME} page](/ride-hailing) shows what riders, drivers and your team can do in it.` },
  ],
  other: { label: "an app like Talabat", href: "/app-like-talabat" },
  cta: { lines: ["Planning a ride app", "for your city?"], text: "Tell us the city, the kind of rides and how drivers work today. We will show you the three apps and what would need to change for you." },
};

export default function AppLikeUberPage() {
  return <LikeAppPage page={page} />;
}
