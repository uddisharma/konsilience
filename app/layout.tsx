import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import MotionToggle from "@/components/MotionToggle";
import ConversionWidgets from "@/components/ConversionWidgets";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import SiteChrome from "@/components/SiteChrome";
import SmoothScroll from "@/components/SmoothScroll";
import { brand, office } from "@/lib/content";
import { siteUrl } from "@/lib/routes";
import { themeBootScript } from "@/lib/theme";
import { xHandle } from "@/site.config";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from "@/lib/og";


const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brand.name} | AI-First Digital Engineering & Product Studio`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Konsilience is an AI-first product studio. Our senior engineers, designers and AI specialists build SaaS platforms, mobile apps and AI agents.",
  keywords: [
    "AI Digital Engineering",
    "AI Product Studio",
    "SaaS Platform Development",
    "Custom AI Agent Development",
    "LLM Integration & Fine-Tuning",
    "Full Stack Software Development Studio",
    "Mobile App Engineering",
    "AI Observability Platform",
    "Trasys AI",
    "CTO as a Service",
    "Digital Transformation Agency",
    `${office.city} Software Studio`,
    "Konsilience Tech",
  ],
  authors: [{ name: "Konsilience", url: siteUrl }],
  creator: brand.name,
  publisher: brand.name,
  category: "Technology & Software Engineering",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: brand.name,
    title: `${brand.name} | AI-First Digital Engineering & Product Studio`,
    description:
      "Build secure, scalable SaaS platforms, mobile apps, and custom agentic AI systems with senior engineers at Konsilience.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: `${brand.name} - AI-First Digital Engineering & Product Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} | AI-First Digital Engineering Studio`,
    description:
      "Senior software and AI engineering studio building SaaS platforms, custom AI agents, and mobile applications.",
    images: [`${siteUrl}/og-image.jpg`],
    ...(xHandle ? { creator: xHandle } : {}),
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/logo-white.png",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = (await headers()).get("x-pathname") ?? "";
  const isArabic = pathname.endsWith("/ar");

  return (
    <html
      lang={isArabic ? "ar" : "en"}
      dir={isArabic ? "rtl" : "ltr"}
      className={`${jakarta.variable} ${barlow.variable}`}
      suppressHydrationWarning
    >
      <body>
        <JsonLd />
        {/* Re-applies a saved brand colour before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <SiteChrome
          header={
            <>
              <SmoothScroll />
              <Header />
            </>
          }
          footer={
            <>
              <Footer />
              <BackToTop />
              <MotionToggle />
              <ConversionWidgets />
            </>
          }
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
