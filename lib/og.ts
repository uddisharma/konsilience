import type { Metadata } from "next";
import { brand } from "@/lib/content";
import { siteUrl } from "@/lib/routes";

// Size of public/og-image.jpg: the standard 1.91:1 Open Graph / Twitter card image.
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

/**
 * Open Graph block for a page that has no share image of its own.
 * A page-level `openGraph` replaces the layout's whole block, so this repeats the type, locale,
 * site name and default image. `url` is the page itself, matching its canonical, so shares and search agree.
 */
export function pageOpenGraph({ path, title, description }: { path: string; title: string; description: string }): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    locale: "en_US",
    url: `${siteUrl}${path}`,
    siteName: brand.name,
    title,
    description,
    images: [{ url: `${siteUrl}/og-image.jpg`, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: `${brand.name} - AI-First Digital Engineering & Product Studio` }],
  };
}
