import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

/**
 * AI search and answer crawlers are named explicitly. `*` already lets them in,
 * but some hosting setups and CDN bot filters treat an unnamed AI crawler as
 * blocked-by-default — listing them is a statement that we want to be quoted.
 *
 * A crawler that matches a named group ignores the `*` group entirely, so every
 * group must repeat the same disallow list.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

const DISALLOW = ["/admin", "/admin/*", "/login", "/login/*"];

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  const host = new URL(siteUrl).host;

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host,
  };
}
