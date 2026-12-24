import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { siteUrl } from "@/lib/routes";

type Crumb = { name: string; path: string };

/**
 * Emits a BreadcrumbList JSON-LD for a static page, with "Home" prepended and
 * absolute URLs built from siteUrl. Deeper dynamic routes build their own
 * breadcrumb via lib/schema.ts builders; this covers the top-level pages.
 */
export default function BreadcrumbJsonLd({ trail }: { trail: Crumb[] }) {
  return (
    <JsonLd
      data={buildBreadcrumbSchema([
        { name: "Home", item: siteUrl },
        ...trail.map((c) => ({ name: c.name, item: `${siteUrl}${c.path}` })),
      ])}
    />
  );
}
