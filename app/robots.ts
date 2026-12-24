import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/routes";

// /api/media/ serves media-library images used in blog posts and share cards; the rest of /api stays blocked.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "Googlebot",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      // LLM Crawlers & AI Search Agents
      {
        userAgent: "ChatGPT-User",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "PerplexityBot",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "ClaudeBot",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "anthropic-ai",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "Google-Extended",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "Applebot-Extended",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "cohere-ai",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      // AI search crawlers (distinct from the training bots above): OpenAI's ChatGPT Search and
      // Anthropic's Claude search. Named explicitly so they are not left to the "*" default.
      {
        userAgent: "OAI-SearchBot",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
      {
        userAgent: "Claude-SearchBot",
        allow: ["/", "/api/media/"],
        disallow: ["/thank-you", "/admin", "/api/*"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
