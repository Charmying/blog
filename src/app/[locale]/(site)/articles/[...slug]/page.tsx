import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { compileMDX } from "next-mdx-remote/rsc";
import { Link } from "@/i18n/navigation";
import { getAllPostSlugs, getPostMetadata, getPostContent, getRelatedPosts } from "@/lib/posts";
import { rehypeCollectHeadings, type Heading } from "@/lib/headings";
import { getSeriesName } from "@/lib/series-utils";
import { routing, type Locale } from "@/i18n/routing";
import { mdxComponents } from "@/components/article/mdx-components";
import { ArticlePreviewList } from "@/components/article/article-preview-list";
import { Comments } from "@/components/article/comments";
import { TableOfContents } from "@/components/article/table-of-contents";
import { JsonLd } from "@/components/json-ld";
import { profile } from "@/config/profile";
import { generatePageMetadata, getCanonicalUrl } from "@/lib/seo";
import { generateSchemaGraph } from "@/lib/schema";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllPostSlugs(locale).map((post) => ({
      locale,
      slug: post.slugParts,
    })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug: slugParts } = await params;
  const decodedSlug = slugParts.map(decodeURIComponent).join("/");

  try {
    const post = getPostMetadata(locale as Locale, decodedSlug);

    const allLocales = routing.locales as readonly string[];
    const availableLocales = allLocales.filter((loc) => {
      try { getPostMetadata(loc as Locale, decodedSlug); return true; } catch { return false; }
    });

    return generatePageMetadata({
      locale,
      path: `/articles/${decodedSlug}`,
      title: post.title,
      description: post.excerpt,
      type: "article",
      availableLocales,
      article: {
        publishedTime: new Date(post.date).toISOString(),
        authors: [getCanonicalUrl("/about", locale)],
        tags: post.tags,
      },
    });
  } catch {
    const t = await getTranslations({ locale, namespace: "ArticlesPage" });
    return { title: t("notFound") };
  }
}

function BackArrow() {
  return (
    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg className="w-3.5 h-3.5 opacity-40 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18l6-6-6-6" />
    </svg>
  );
}

export default async function ArticlePage({ params }: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug: slugParts } = await params;
  const decodedSlug = slugParts.map(decodeURIComponent).join("/");
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "ArticlesPage" });

  let post;
  let source;

  try {
    post = getPostMetadata(locale as Locale, decodedSlug);
    source = getPostContent(locale as Locale, decodedSlug);
  } catch {
    notFound();
  }

  const headings: Heading[] = [];
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [
          rehypeSlug,
          [rehypeCollectHeadings, headings],
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          rehypeKatex,
        ],
      },
    },
  });

  const relatedPosts = getRelatedPosts(locale as Locale, decodedSlug);
  const articlesLabel = t("title");

  const seriesBreadcrumbs = post.series
    ? ([
        { label: articlesLabel, href: "/articles" as const },
        {
          label: getSeriesName(post.series, locale),
          href: `/articles?series=${post.series}` as const,
        },
        ...(post.category
          ? [
              {
                label: getSeriesName(post.category, locale),
                href: `/articles?series=${post.series}` as const,
              },
            ]
          : []),
      ] as { label: string; href: string }[])
    : null;

  const graph = generateSchemaGraph({
    locale,
    path: `/articles/${decodedSlug}`,
    name: post.title,
    description: post.excerpt,
    breadcrumbs: [
      ...(seriesBreadcrumbs ?? [{ label: articlesLabel, href: "/articles" }]).map(({ label, href }) => ({ name: label, path: href })),
      { name: post.title, path: `/articles/${decodedSlug}` },
    ],
    article: { date: post.date, tags: post.tags, readingTime: post.readingTime },
  });

  return (
    <article>
      <JsonLd graph={graph} />

      {/* ── Header ── */}
      <header className="pt-16 xs:pt-20 sm:pt-24 pb-12 xs:pb-14 sm:pb-16 px-4 text-center">
        <div className="mx-auto max-w-3xl">
          {seriesBreadcrumbs ? (
            <nav aria-label="breadcrumb" className="mb-8">
              <ol className="inline-flex items-center flex-wrap justify-center gap-1.5 text-sm font-medium list-none p-0 m-0">
                {seriesBreadcrumbs.map((crumb, i) => (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    {i > 0 && <ChevronRight />}
                    <Link href={crumb.href} className="opacity-65 hover:opacity-100 transition-opacity duration-200 no-underline">
                      {crumb.label}
                    </Link>
                  </li>
                ))}
                <li className="inline-flex items-center gap-1.5" aria-current="page">
                  <ChevronRight />
                  <span className="opacity-65 max-w-[20ch] truncate">{post.title}</span>
                </li>
              </ol>
            </nav>
          ) : (
            <Link href="/articles" className="inline-flex items-center text-sm font-medium opacity-65 hover:opacity-100 hover:-translate-x-1 transition-all duration-300 mb-8 no-underline">
              <BackArrow />
              <span>{t("backToArticles")}</span>
            </Link>
          )}

          <h1 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.1] mb-6 wrap-break-word">
            {post.title}
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs sm:text-sm opacity-65 mb-6">
            <span>{locale === "zh-TW" ? profile.fullNameZh : profile.fullName}</span>
            <time dateTime={post.date}>{post.date}</time>
            <span>{t("readingTime", { time: post.readingTime })}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-1.5">
            {post.tags.map((tag) => (
              <Link key={tag} href={`/articles?tag=${encodeURIComponent(tag)}`} className="text-[11px] px-2.5 py-1 rounded-full font-medium no-underline bg-(--button-bg) transition-colors duration-200 hover:bg-(--button-hover)">
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* ── Content ── */}
      <div className="relative mx-auto max-w-3xl">
        <TableOfContents headings={headings} />
        <div className="px-4 py-12 xs:py-14 sm:py-16 prose-custom">{content}</div>
      </div>

      {/* ── Related articles ── */}
      {relatedPosts.length > 0 && (
        <section className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] mb-6">{t("relatedTitle")}</h2>
          <ArticlePreviewList posts={relatedPosts} />
        </section>
      )}

      {/* ── Comments ── */}
      <div className="mx-auto max-w-3xl px-4">
        <Comments />
      </div>

      {/* ── Footer ── */}
      <footer className="mx-auto max-w-3xl px-4 pb-16 sm:pb-20">
        <div className="border-t border-(--border) pt-10">
          <Link href="/articles" className="inline-flex items-center text-[15px] sm:text-[17px] font-medium hover:opacity-60 hover:-translate-x-1 transition-all duration-300 no-underline">
            <BackArrow />
            <span>{t("backToArticles")}</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
