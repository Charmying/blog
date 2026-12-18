import { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { getAllProblems } from '@/lib/leetcode';
import { getAllPosts } from '@/lib/posts';
import { routing, type Locale } from '@/i18n/routing';
import { getAlternateLanguages, getCanonicalUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts(routing.defaultLocale);
  const problems = getAllProblems(routing.defaultLocale);
  const slugs = Object.fromEntries(
    routing.locales.map((locale) => [locale, new Set(getAllPosts(locale).map((post) => post.slug))]),
  );

  const entries: MetadataRoute.Sitemap = [];
  const add = (path: string, locales: readonly Locale[], lastModified?: string) => {
    const languages = getAlternateLanguages(path, locales);
    for (const locale of locales) {
      entries.push({ url: getCanonicalUrl(path, locale), lastModified, alternates: { languages } });
    }
  };

  add('/', routing.locales, posts[0].date);
  add('/articles', routing.locales, posts[0].date);
  add('/about', routing.locales);
  add('/leetcode', routing.locales, problems.map((problem) => problem.date).sort().at(-1));
  add('/interview', routing.locales);
  add('/uses', routing.locales);
  add('/privacy', routing.locales);

  for (const project of projects) {
    add(`/projects/${project.slug}`, routing.locales);
  }

  for (const problem of problems) {
    add(`/leetcode/${problem.slug}`, routing.locales, problem.date);
  }

  for (const post of posts) {
    add(`/articles/${post.slug}`, routing.locales.filter((locale) => slugs[locale].has(post.slug)), post.date);
  }

  return entries;
}
