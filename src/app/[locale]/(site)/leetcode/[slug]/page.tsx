import { getTranslations, setRequestLocale } from "next-intl/server";
import { BackArrow } from "@/components/back-arrow";
import { JsonLd } from "@/components/json-ld";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getAllProblems, getProblem, getProblemContent, getProblemUrl } from "@/lib/leetcode";
import { renderMdx } from "@/lib/render-mdx";
import { generatePageMetadata, getCanonicalUrl } from "@/lib/seo";
import { generateSchemaGraph } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getAllProblems(locale).map((problem) => ({ locale, slug: problem.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }>; }) {
  const { locale, slug } = await params;
  const problem = getProblem(locale as Locale, slug);

  return generatePageMetadata({
    locale,
    path: `/leetcode/${slug}`,
    title: `LeetCode ${problem.number}. ${problem.title}`,
    description: problem.excerpt,
    type: "article",
    article: {
      publishedTime: new Date(problem.date).toISOString(),
      authors: [getCanonicalUrl("/about", locale)],
      tags: problem.topics,
    },
  });
}

export default async function ProblemPage({ params }: { params: Promise<{ locale: string; slug: string }>; }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const localeKey = locale as Locale;
  const t = await getTranslations({ locale, namespace: "LeetCodePage" });
  const problem = getProblem(localeKey, slug);
  const { content } = await renderMdx(getProblemContent(localeKey, slug));
  const name = `${problem.number}. ${problem.title}`;

  const graph = generateSchemaGraph({
    locale,
    path: `/leetcode/${slug}`,
    name: `LeetCode ${name}`,
    description: problem.excerpt,
    breadcrumbs: [
      { name: t("title"), path: "/leetcode" },
      { name, path: `/leetcode/${slug}` },
    ],
    article: { date: problem.date, tags: problem.topics },
  });

  return (
    <article>
      <JsonLd graph={graph} />

      {/* ── Header ── */}
      <header className="px-4 pt-16 xs:pt-20 sm:pt-24 pb-12 xs:pb-14 sm:pb-16 text-center">
        <div className="mx-auto max-w-3xl">
          <Link href="/leetcode" className="inline-flex items-center text-sm font-medium opacity-65 hover:opacity-100 hover:-translate-x-1 transition-all duration-300 mb-8 no-underline">
            <BackArrow />
            <span>{t("allProblems")}</span>
          </Link>
          <h1 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.1] mb-6 wrap-break-word">
            {name}
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs sm:text-sm opacity-65 mb-6">
            <span>{t(`difficulty.${problem.difficulty}`)}</span>
            <time dateTime={problem.date}>{problem.date}</time>
          </div>
          <ul className="flex flex-wrap justify-center gap-1.5 mb-10" aria-label={t("topics")}>
            {problem.topics.map((topic) => (
              <li key={topic} className="text-[11px] px-2.5 py-1 rounded-full font-medium bg-(--button-bg)">
                {topic}
              </li>
            ))}
          </ul>
          <a href={getProblemUrl(slug)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full px-6 py-2.5 text-[15px] font-medium no-underline bg-(--button-bg) transition-all duration-200 hover:opacity-80 active:scale-[0.98]">
            {t("viewOnLeetCode")}
          </a>
        </div>
      </header>

      {/* ── Content ── */}
      <div className="mx-auto max-w-3xl px-4 py-12 xs:py-14 sm:py-16 prose-custom">{content}</div>

      {/* ── Footer ── */}
      <footer className="mx-auto max-w-3xl px-4 pb-16 sm:pb-20">
        <div className="border-t border-(--border) pt-10">
          <Link href="/leetcode" className="inline-flex items-center text-[15px] sm:text-[17px] font-medium hover:opacity-60 hover:-translate-x-1 transition-all duration-300 no-underline">
            <BackArrow />
            <span>{t("allProblems")}</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
