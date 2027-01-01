import { SITE, absoluteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

/**
 * Everything is open. The named agents are already covered by "*", but listing
 * them records that AI search, AI assistants and AI training are all welcome,
 * and keeps them allowed if a rule is ever added to "*".
 */
const AI_AGENTS = [
  // OpenAI: search index, live browsing, training
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic: search index, live browsing, training
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google Gemini, Apple Intelligence, Meta AI, Amazon, Mistral, DuckDuckGo
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "meta-externalagent",
  "meta-externalfetcher",
  "meta-webindexer",
  "Amazonbot",
  "MistralAI-User",
  "MistralAI-Index",
  "DuckAssistBot",
  // Copilot reads the Bing index. Common Crawl feeds many open models.
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_AGENTS, allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE.url,
  };
}
