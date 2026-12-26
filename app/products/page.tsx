import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CardGrid, CtaBand, Split } from "@/components/page/Blocks";
import PageHero from "@/components/page/PageHero";
import { PhoneArt } from "@/components/ui/Artwork";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ProductLogo from "@/components/ui/ProductLogo";
import { brand } from "@/lib/content";
import { ogImage } from "@/lib/images";
import { products } from "@/lib/products";
import { siteUrl } from "@/lib/routes";
import { buildBreadcrumbSchema, getAivaSchema, getTrasysSchema } from "@/lib/schema";

const title = "Products: AI, Ride-Hailing & Delivery Apps";
const description = "Four Konsilience products: Trasys AI for LLM observability, AIVA the AI voice agent, a ride-hailing app and a delivery app for your business.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/products` },
  openGraph: { title: `${title} | Konsilience`, description, url: `${siteUrl}/products`, images: [ogImage("/ai")!] },
  twitter: { card: "summary_large_image", title: `${title} | Konsilience`, description, images: [ogImage("/ai")!.url] },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", item: siteUrl },
            { name: "Products", item: `${siteUrl}/products` },
          ]),
          {
            "@type": "ItemList",
            name: `${brand.name} products`,
            itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${siteUrl}${p.href}` })),
          },
          getTrasysSchema(),
          getAivaSchema(),
        ]}
      />
      <PageHero
        crumbs={[{ label: "Products" }]}
        eyebrow="Our products"
        title={["Four products,", <span key="2" className="text-primary">one team</span>]}
        text="Two AI products and two app platforms, built by the same engineers. Use them as they are, or have us shape them around your business."
        actions={
          <>
            <Button>Get a free consultation</Button>
            <Button variant="outline" href="/portfolio">See our work</Button>
          </>
        }
        aside={
          <ul className="grid gap-3 sm:grid-cols-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={p.href} className="flex h-full flex-col rounded-3xl border border-line bg-card p-5 transition-colors hover:border-primary lg:p-6">
                  <ProductLogo product={p} className="size-12 rounded-2xl" />
                  <span className="subtitle mt-5">{p.name}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{p.line}</span>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-white">
                    Learn more <Icon name="upRight" className="size-4 text-primary" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        }
      />

      {products.map((p, i) => (
        <section key={p.slug} id={p.slug} className="sec scroll-mt-20 border-t border-line bg-black">
          <Split
            title={[<ProductLogo key="logo" product={p} className="mb-6 size-16 rounded-2xl" />, p.name]}
            text={p.line}
            action={<Button href={p.href}>{p.cta}</Button>}
            reverse={i % 2 === 1}
          >
            <div className="relative mb-10 flex h-[360px] items-start justify-center overflow-hidden rounded-3xl border border-line bg-card pt-10">
              <div className="absolute inset-x-10 bottom-0 h-3/4 rounded-t-[2rem] bg-white/[.04]" />
              <PhoneArt slug={p.slug} accent={p.accent} dark className="relative w-[58%] max-w-xs" />
            </div>
            <CardGrid cols={2} items={p.features} />
          </Split>
        </section>
      ))}

      <CtaBand title="Need a product built for your business?" text="The team behind Trasys AI and AIVA can build yours too." />
    </>
  );
}
