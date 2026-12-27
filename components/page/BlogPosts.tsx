import Link from "next/link";
import BlogCard from "@/components/page/BlogCard";
import { SectionHead } from "@/components/page/Blocks";
import Reveal from "@/components/ui/Reveal";
import { konsiliencePosts, toCard } from "@/lib/server/blogSource";

// Blog posts on other pages: the newest ones on the homepage, or chosen ones beside a topic. Each renders nothing
// when there are no matching published posts, so a removed post never leaves an empty section.

async function cards(slugs?: readonly string[], limit = 3) {
  const all = (await konsiliencePosts()).filter((p) => !p.seo.noindex).map(toCard);
  const picked = slugs ? slugs.map((s) => all.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p) : all;
  return picked.slice(0, limit);
}

/** The latest posts, for the homepage. */
export async function LatestInsights() {
  const posts = await cards();
  if (posts.length === 0) return null;
  return (
    <section className="sec bg-black">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead title={["Latest insights"]} text="Guides from our engineers on AI, apps, cloud and product building." />
          <Link href="/blog" className="u-link text-sm font-semibold text-primary">All insights →</Link>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A short list of posts on the same topic, with plain links. */
export async function RelatedInsights({ slugs, className = "" }: { readonly slugs: readonly string[]; readonly className?: string }) {
  const posts = await cards(slugs, 3);
  if (posts.length === 0) return null;
  return (
    <section className={`sec ${className}`}>
      <div className="wrap">
        <h2 className="h3 font-semibold">Related insights</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                <span className="text-lg font-semibold transition-colors group-hover:text-primary">{p.title}</span>
                <span className="text-sm text-white/60">{p.read} min read</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
