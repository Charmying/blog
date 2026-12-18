import type { Locale } from "@/i18n/routing";
import { profile } from "@/config/profile";
import { projects } from "@/content/projects";
import { getInterviewQuestions } from "@/lib/interview";
import { getAllProblems } from "@/lib/leetcode";
import { getAllPosts } from "@/lib/posts";
import { getCanonicalUrl, getFeedUrl, getSEOConfig } from "@/lib/seo";

export const dynamic = "force-static";

function getArticleLinks(locale: Locale): string[] {
  return getAllPosts(locale).map((post) => `- [${post.title}](${getCanonicalUrl(`/articles/${post.slug}`, locale)}): ${post.excerpt}`);
}

function getProblemLinks(locale: Locale): string[] {
  return getAllProblems(locale).map((problem) => `- [${problem.number}. ${problem.title}](${getCanonicalUrl(`/leetcode/${problem.slug}`, locale)}): ${problem.excerpt}`);
}

function getProblemSections(): string[] {
  const englishLinks = getProblemLinks("en");
  if (englishLinks.length === 0) return [];

  return [
    "## LeetCode (English)",
    "",
    ...englishLinks,
    "",
    "## LeetCode (繁體中文)",
    "",
    ...getProblemLinks("zh-TW"),
    "",
  ];
}

function getInterviewSection(): string[] {
  if (getInterviewQuestions("en").length === 0) return [];

  return [
    "## Interview Questions",
    "",
    `- [Interview Questions](${getCanonicalUrl("/interview", "en")}): frontend and software interview questions, each with a short answer and a likely follow-up`,
    `- [面試題](${getCanonicalUrl("/interview", "zh-TW")})`,
    "",
  ];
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
    ...getProblemSections(),
    ...getInterviewSection(),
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
