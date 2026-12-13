import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArticlePreviewList } from "@/components/article/article-preview-list";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/content/projects";
import { generatePageMetadata } from "@/lib/seo";
import { generateSchemaGraph } from "@/lib/schema";
import { getAllPosts } from "@/lib/posts";
import type { Locale } from "@/i18n/routing";

function ArrowIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HomePage" });

  return generatePageMetadata({
    locale,
    path: "/",
    title: t("title"),
    description: t("description"),
    isAbsoluteTitle: true,
  });
}

export default function HomePage({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("HomePage");
  const localeKey = locale as Locale;
  const recentPosts = getAllPosts(localeKey).slice(0, 4);
  const graph = generateSchemaGraph({ locale, path: "/", name: t("title"), description: t("description") });

  return (
    <>
      <JsonLd graph={graph} />
      {/* Hero */}
      <PageHero title={t("heroTitle")} subtitle={t("heroSubtitle")}>
        <p className="mx-auto mt-6 xs:mt-8 max-w-3xl text-base sm:text-lg leading-relaxed text-(--secondary) animate-fadeIn">
          {t("heroIntro")}
        </p>
      </PageHero>
      {/* Projects */}
      <section id="projects" className="px-4 py-12 xs:py-14 sm:py-16 scroll-mt-13">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl xs:text-3xl font-semibold tracking-[-0.02em] mb-10 xs:mb-12">
            {t("projectsTitle")}
          </h2>
          <div className="grid gap-12 md:grid-cols-2 md:gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} locale={localeKey} />
            ))}
          </div>
        </div>
      </section>
      {/* Latest Articles */}
      <section className="px-4 py-12 xs:py-14 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-baseline justify-between mb-10 xs:mb-12">
            <h2 className="text-2xl xs:text-3xl font-semibold tracking-[-0.02em]">
              {t("latestTitle")}
            </h2>
              <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-medium no-underline text-(--secondary) hover:opacity-100 transition-opacity duration-200"
            >
              <span>{t("viewAll")}</span>
              <ArrowIcon />
            </Link>
          </div>
          <ArticlePreviewList posts={recentPosts} />
        </div>
      </section>
    </>
  );
}
