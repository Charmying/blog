import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { profile } from "@/config/profile";
import { getAllPosts } from "@/lib/posts";
import { getCanonicalUrl, getFeedUrl, getSEOConfig } from "@/lib/seo";

const XML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => XML_ENTITIES[char]);
}

/** RSS 2.0 requires RFC 822 dates, which is the format `toUTCString()` produces. */
function toRfc822(date: string): string {
  return new Date(date).toUTCString();
}

async function generateFeed(locale: Locale): Promise<string> {
  const { siteName } = getSEOConfig();
  const t = await getTranslations({ locale, namespace: "Site" });
  const posts = getAllPosts(locale);
  const feedUrl = escapeXml(getFeedUrl(locale));

  const items = posts.map((post) => {
    const url = escapeXml(getCanonicalUrl(`/articles/${post.slug}`, locale));
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${toRfc822(post.date)}</pubDate>`,
      `      <description>${escapeXml(post.excerpt)}</description>`,
      `      <dc:creator>${escapeXml(profile.fullName)}</dc:creator>`,
      ...post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
      "    </item>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${escapeXml(siteName)}</title>`,
    `    <link>${escapeXml(getCanonicalUrl("/", locale))}</link>`,
    `    <description>${escapeXml(t("description"))}</description>`,
    `    <language>${locale}</language>`,
    // Derived from the newest post rather than the clock, so identical content builds an identical feed.
    ...(posts.length > 0 ? [`    <lastBuildDate>${toRfc822(posts[0].date)}</lastBuildDate>`] : []),
    `    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}

export async function createFeedResponse(locale: Locale): Promise<Response> {
  return new Response(await generateFeed(locale), {
    // Generic XML so every browser displays the feed instead of downloading it. Feed readers identify
    // RSS from the content and from the `application/rss+xml` autodiscovery link, not from this header.
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
