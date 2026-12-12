import type { Locale } from "@/i18n/routing";
import { profile } from "@/config/profile";
import { projects } from "@/content/projects";
import { getAllPosts } from "@/lib/posts";
import { getCanonicalUrl, getFeedUrl, getSEOConfig } from "@/lib/seo";

export const dynamic = "force-static";

function getArticleLinks(locale: Locale): string[] {
  return getAllPosts(locale).map((post) => `- [${post.title}](${getCanonicalUrl(`/articles/${post.slug}`, locale)}): ${post.excerpt}`);
}

export function GET() {
  const { siteUrl, siteName } = getSEOConfig();

  const lines = [
    `# ${siteName}`,
    "",
    `> ${profile.description.en}`,
    "",
    `${siteName} is a bilingual blog: every article exists in Traditional Chinese (default URLs) and in English (under /en) at parallel URLs.`,
    "",
    "## About",
    "",
    `- [About ${profile.fullName}](${getCanonicalUrl("/about", "en")})`,
    `- [關於${profile.fullNameZh}](${getCanonicalUrl("/about", "zh-TW")})`,
    `- [Uses](${getCanonicalUrl("/uses", "en")}): the hardware and software ${profile.givenName} uses every day`,
    `- [工具與設備](${getCanonicalUrl("/uses", "zh-TW")})`,
    "",
    "## Projects",
    "",
    ...projects.flatMap((project) => [
      `- [${project.name.en}](${getCanonicalUrl(`/projects/${project.slug}`, "en")}): ${project.tagline.en}`,
      `- [${project.name["zh-TW"]}](${getCanonicalUrl(`/projects/${project.slug}`, "zh-TW")}): ${project.tagline["zh-TW"]}`,
    ]),
    "",
    "## Articles (English)",
    "",
    ...getArticleLinks("en"),
    "",
    "## 文章 (繁體中文)",
    "",
    ...getArticleLinks("zh-TW"),
    "",
    "## Optional",
    "",
    `- [Privacy Policy](${getCanonicalUrl("/privacy", "en")})`,
    `- [隱私權政策](${getCanonicalUrl("/privacy", "zh-TW")})`,
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
    `- [RSS (English)](${getFeedUrl("en")})`,
    `- [RSS (繁體中文)](${getFeedUrl("zh-TW")})`,
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
