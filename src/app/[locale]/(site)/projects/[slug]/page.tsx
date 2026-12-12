import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { LabeledItem, LabeledList } from "@/components/labeled-list";
import { ProjectScreenshot } from "@/components/projects/project-screenshot";
import { getNextProject, getProject, projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getProjectShareImagePath, PROJECT_SHARE_IMAGE } from "@/lib/project-share-image";
import { generatePageMetadata, getFullUrl } from "@/lib/seo";
import { generateSchemaGraph } from "@/lib/schema";

const PROJECTS_ANCHOR = { pathname: "/", hash: "projects" };
const SCREENSHOT_SIZES = "(min-width: 50rem) 42rem, (min-width: 30rem) calc(100vw - 8rem), calc(100vw - 6.5rem)";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }>; }) {
  const { locale, slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  const localeKey = locale as Locale;

  return generatePageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: project.name[localeKey],
    description: project.overview[0][localeKey],
    image: { url: getFullUrl(getProjectShareImagePath(localeKey, slug)), ...PROJECT_SHARE_IMAGE, alt: project.cover.alt[localeKey] },
  });
}

function BackArrow() {
  return (
    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ForwardArrow() {
  return (
    <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl xs:text-3xl font-semibold tracking-[-0.02em] mb-8 xs:mb-10">{children}</h2>;
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }>; }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "ProjectPage" });
  const localeKey = locale as Locale;
  const name = project.name[localeKey];
  const nextProject = getNextProject(slug);
  const path = `/projects/${slug}`;

  const graph = generateSchemaGraph({
    locale,
    path,
    name,
    description: project.overview[0][localeKey],
    breadcrumbs: [{ name, path }],
    sourceCode: {
      codeRepository: project.repositoryUrl,
      programmingLanguage: project.programmingLanguage,
      keywords: project.stack,
      image: getFullUrl(project.cover.src[localeKey].src),
    },
  });

  return (
    <article>
      <JsonLd graph={graph} />

      {/* ── Header ── */}
      <header className="px-4 pt-16 xs:pt-20 sm:pt-24 pb-12 xs:pb-14 sm:pb-16 text-center">
        <div className="mx-auto max-w-3xl">
          <Link href={PROJECTS_ANCHOR} className="inline-flex items-center text-sm font-medium opacity-60 hover:opacity-100 hover:-translate-x-1 transition-all duration-300 mb-8 no-underline">
            <BackArrow />
            <span>{t("allProjects")}</span>
          </Link>
          <h1 className="text-4xl xs:text-5xl sm:text-6xl font-semibold tracking-[-0.025em] leading-[1.05] mb-5 wrap-break-word">
            {name}
          </h1>
          <p className="text-lg xs:text-xl sm:text-2xl leading-[1.35] font-light mb-8">
            {project.tagline[localeKey]}
          </p>
          <ul className="flex flex-wrap justify-center gap-1.5 mb-10" aria-label={t("stack")}>
            {project.stack.map((item) => (
              <li key={item} className="text-[11px] px-2.5 py-1 rounded-full font-medium bg-(--button-bg)">
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-3">
            {project.downloadUrl && (
              <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full px-6 py-2.5 text-[15px] font-medium no-underline transition-all duration-200 hover:opacity-80 active:scale-[0.98]" style={{ backgroundColor: "var(--foreground)", color: "var(--background)" }}>
                {t("download")}
              </a>
            )}
            <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full px-6 py-2.5 text-[15px] font-medium no-underline bg-(--button-bg) transition-all duration-200 hover:opacity-80 active:scale-[0.98]">
              {t("sourceCode")}
            </a>
          </div>
        </div>
      </header>

      {/* ── Cover ── */}
      <div className="mx-auto max-w-3xl px-4">
        <ProjectScreenshot image={project.cover} locale={localeKey} sizes={SCREENSHOT_SIZES} preload maxHeight="40rem" className="p-5 xs:p-8" />
      </div>

      {/* ── Overview ── */}
      <div className="mx-auto max-w-3xl px-4 py-12 xs:py-14 sm:py-16 space-y-5">
        {project.overview.map((paragraph) => (
          <p key={paragraph.en} className="text-lg xs:text-xl leading-relaxed">{paragraph[localeKey]}</p>
        ))}
      </div>

      {/* ── Highlights ── */}
      <section className="mx-auto max-w-3xl px-4 pb-12 xs:pb-14 sm:pb-16">
        <SectionHeading>{t("highlights")}</SectionHeading>
        <div className="space-y-14 xs:space-y-16 sm:space-y-20">
          {project.highlights.map((highlight) => (
            <div key={highlight.title.en}>
              <div className="mb-6 xs:mb-8">
                <h3 className="text-xl font-semibold tracking-[-0.015em] mb-2">{highlight.title[localeKey]}</h3>
                <p className="text-[17px] leading-relaxed">{highlight.description[localeKey]}</p>
              </div>
              <ProjectScreenshot image={highlight.image} locale={localeKey} sizes={SCREENSHOT_SIZES} maxHeight="36rem" className="p-5 xs:p-8" />
            </div>
          ))}
        </div>
      </section>

      {/* ── Decisions ── */}
      <section className="mx-auto max-w-3xl px-4 py-12 xs:py-14 sm:py-16">
        <SectionHeading>{t("decisions")}</SectionHeading>
        <LabeledList>
          {project.decisions.map((decision) => (
            <LabeledItem key={decision.title.en} label={decision.title[localeKey]} headingLevel={3}>
              <p className="text-[17px] leading-relaxed">{decision.description[localeKey]}</p>
            </LabeledItem>
          ))}
        </LabeledList>
      </section>

      {/* ── Limitations ── */}
      <section className="mx-auto max-w-3xl px-4 py-12 xs:py-14 sm:py-16">
        <SectionHeading>{t("limitations")}</SectionHeading>
        <ul className="list-disc space-y-3 pl-5 marker:text-(--secondary)">
          {project.limitations.map((limitation) => (
            <li key={limitation.en} className="text-[17px] leading-relaxed text-(--secondary)">{limitation[localeKey]}</li>
          ))}
        </ul>
      </section>

      {/* ── Footer ── */}
      <footer className="mx-auto max-w-3xl px-4 pb-16 sm:pb-20">
        <nav aria-label={t("projectNavigation")} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-(--border) pt-10">
          <Link href={PROJECTS_ANCHOR} className="inline-flex items-center text-[15px] sm:text-[17px] font-medium hover:opacity-60 hover:-translate-x-1 transition-all duration-300 no-underline">
            <BackArrow />
            <span>{t("allProjects")}</span>
          </Link>
          {nextProject.slug !== slug && (
            <Link href={`/projects/${nextProject.slug}`} className="inline-flex items-center text-[15px] sm:text-[17px] font-medium hover:opacity-60 hover:translate-x-1 transition-all duration-300 no-underline">
              <span>{nextProject.name[localeKey]}</span>
              <ForwardArrow />
            </Link>
          )}
        </nav>
      </footer>
    </article>
  );
}
