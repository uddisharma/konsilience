import type { Metadata } from "next";
import type { AppProduct } from "@/components/page/AppProductPage";
import AppScreen from "@/components/features/AppScreen";
import RefinedProductPage from "@/components/page/RefinedProductPage";
import AdVideo from "@/components/ui/AdVideo";
import { image, ogImage } from "@/lib/images";
import { RIDE_APP_NAME } from "@/lib/products";
import { siteUrl } from "@/lib/routes";

const title = "White-Label Taxi App & Ride-Hailing Platform";
const description = `${RIDE_APP_NAME} is a white-label taxi app you launch under your own brand: rider app, driver app and admin console, with live tracking and driver payouts.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/ride-hailing` },
  openGraph: { title: `${title} | Konsilience`, description, url: `${siteUrl}/ride-hailing`, images: [ogImage("/industries/on-demand")!] },
  twitter: { card: "summary_large_image", title: `${title} | Konsilience`, description, images: [ogImage("/industries/on-demand")!.url] },
};

// App screen for each feature card, in feature order: [image id for the description, clip in public/app-screens].
const SCREENS: [string, string][] = [
  ["ride-matching", "gliden/matching"],
  ["ride-fares", "gliden/fares"],
  ["ride-tracking", "gliden/tracking"],
  ["ride-pin", "gliden/pin"],
  ["ride-chat", "gliden/chat"],
  ["ride-wallet", "gliden/wallet"],
];

const product: AppProduct = {
  name: RIDE_APP_NAME,
  kind: "Ride-hailing app",
  path: "/ride-hailing",
  placement: "ride_hailing",
  hero: {
    lines: ["White-label", "taxi app, ready", "for your brand"],
    text: `${RIDE_APP_NAME} is a ride-hailing platform you run under your own name. The rider app, driver app and admin console work as one, with upfront fares, live tracking and driver payouts built in.`,
    note: "Rider app · Driver app · Admin console",
    guide: { label: "Planning your own? Read how to launch an app like Uber", href: "/app-like-uber" },
    demo: (
      <AdVideo
        src="/gliden-ride-hailing-app-4x5-v8.mp4"
        poster="/gliden-ride-hailing-app-poster-v8.jpg"
        loop={false}
        label={`${RIDE_APP_NAME} video: one trip in the rider app on a phone, from choosing a destination and fare to the driver match, chat, pickup PIN, live tracking, wallet payment and rating`}
      />
    ),
    pins: ["Driver matched", "Paid from wallet"],
    facts: [
      ["3 apps", "Rider, driver and admin"],
      ["4 ride types", "Priced before booking"],
      ["4-digit PIN", "Checked at every pickup"],
      ["Live map", "From accept to drop-off"],
    ],
  },
  why: {
    lines: ["The parts of a", "ride service that", "go wrong"],
    text: `Booking a car is the easy part. ${RIDE_APP_NAME} is built around the moments where riders and drivers lose patience.`,
    items: [
      { tag: "matching", title: "The wrong driver gets the ride", text: "The nearest driver is not always the right one. Offers go unanswered while the rider keeps waiting." },
      { tag: "fares", title: "A fare nobody expected", text: "Riders who only learn the price at the end of the trip argue about it, and think twice before booking again." },
      { tag: "pickup", title: "The wrong car at the kerb", text: "At a busy pickup spot, it is easy to get into a car that was sent for somebody else." },
      { tag: "operations", title: "No view of the whole fleet", text: "Drivers, trips, prices and complaints sit in different places, so the team finds out about problems late." },
    ],
  },
  features: {
    lines: ["More than a map", "with"],
    accent: "cars on it",
    text: "Matching, pricing, safety and payouts are all part of the same platform, so a trip runs from request to receipt without leaving it.",
    images: SCREENS.map(([id]) => id),
    visuals: Object.fromEntries(SCREENS.map(([id, src]) => [id, <AppScreen key={id} src={src} alt={image(id).alt} />])),
    credit: "Car model: Eric Chadwick, Darmstadt Graphics Group, CC BY 4.0, modified. Map data © OpenStreetMap contributors.",
    items: [
      { icon: "bolt", title: "Smart driver matching", text: "Scores nearby drivers by distance, rating and acceptance, then offers the ride to one driver at a time. If they pass, it moves to the next one." },
      { icon: "bank", title: "Upfront fares", text: "Riders see the price of all four ride types before booking, with surge kept under the cap you set." },
      { icon: "pin", title: "Live trip tracking", text: "The driver's position updates on the map from accept to drop-off, for the rider and the admin." },
      { icon: "lock", title: "PIN-verified pickups", text: "A trip starts only after the driver enters the rider's 4-digit PIN." },
      { icon: "chat", title: "In-ride chat", text: "Riders and drivers agree on the pickup spot without sharing phone numbers." },
      { icon: "layers", title: "Wallet and payouts", text: "Riders pay from a wallet or in cash. Drivers cash out their earnings to a bank account." },
    ],
  },
  steps: {
    eyebrow: "How a ride works",
    lines: ["From request", "to receipt"],
    items: [
      { tag: "request", title: "Set the destination", text: "Search an address or tap the map. Fares for every ride type appear." },
      { tag: "match", title: "Get matched", text: "The best nearby driver gets the offer. If they pass, it moves to the next one." },
      { tag: "verify", title: "Verify and ride", text: "The driver arrives, enters the rider's PIN and the trip starts." },
      { tag: "settle", title: "Pay and rate", text: "The fare is settled from the wallet or in cash, and both sides leave a rating." },
    ],
  },
  audience: {
    lines: ["A taxi booking app", "for fleets and cities"],
    text: "From a taxi fleet going digital to a new ride service for one city, with a screen for everyone in the trip.",
    labels: ["Built for", "Includes"],
    rows: [
      ["Taxi fleets", "City ride services", "Airport transfers", "Corporate travel", "Car rental companies", "Cab operators"],
      ["Upfront fares", "Trip history", "Receipts", "Wallet", "In-ride chat", "Driver approvals", "Live fleet map", "Surge caps", "Bank payouts", "Support inbox"],
    ],
  },
  demo: {
    lines: ["Walk through it", "with our team"],
    text: "Book a call with the team that builds it. We will go through the three apps and plan what your market needs.",
    points: ["Follow a trip from request to receipt", "See what drivers and admins see", "Talk through branding, pricing and launch"],
  },
  faqs: [
    { q: `What is ${RIDE_APP_NAME}?`, a: `${RIDE_APP_NAME} by Konsilience is a ride-hailing platform you run under your own brand. It has a rider app, a driver app and an admin console that share the same live trip.` },
    { q: "What is a white-label taxi app?", a: "It is a taxi app that is already built and carries your brand instead of the maker's. Riders and drivers see your name, logo and colours. You start from working apps instead of building them from zero." },
    { q: "Is it an app like Uber?", a: `It works in a similar way: a rider books, a nearby driver accepts, and both follow the trip on a map. The difference is that you run the service, set the fares and approve the drivers. ${RIDE_APP_NAME} is our own product and is not connected to Uber, Bolt or Careem. Read [how to launch an app like Uber](/app-like-uber).` },
    { q: "What can riders do in the app?", a: "Set a destination, see the fare for every ride type, book, follow the driver on the map, chat during the trip, and pay from a wallet or in cash. Trip history and receipts stay in the app." },
    { q: "What do drivers get?", a: "One ride offer at a time, a guided flow from accept to drop-off, and an earnings screen where they can cash out to a bank account." },
    { q: "What can we control from the admin console?", a: "You see the fleet on a live map with the key numbers, approve or suspend drivers, set pricing and surge caps, and answer riders and drivers from a support inbox." },
    { q: "How does the pickup PIN work?", a: "The rider sees a 4-digit PIN in the app. The driver has to enter it before the trip can start, so the right rider gets into the right car." },
    { q: "Can it carry our own brand?", a: "Yes. On a call we go through your market, and plan the branding, pricing and launch with you." },
  ],
  cta: { lines: ["Want a ride app", "for your city?"], text: "Tell us your market and we will plan the branding, pricing and launch with you." },
};

export default function RideHailingPage() {
  return <RefinedProductPage product={product} />;
}
