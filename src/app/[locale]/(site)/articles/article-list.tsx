"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Dropdown } from "@/components/dropdown";
import { EmptyState } from "@/components/empty-state";
import { Link } from "@/i18n/navigation";
import type { PostMetadata } from "@/lib/posts";
import { getSeriesName } from "@/lib/series-utils";
import { useLocalStorage } from "@/lib/hooks";

interface ArticleListProps {
  posts: PostMetadata[];
  tags: string[];
  series: string[];
}

interface Filters {
  activeTag: string | null;
  activeSeries: string | null;
}

interface SearchParamsSyncProps {
  tags: string[];
  series: string[];
  onChange: (filters: Filters) => void;
}

type ViewMode = "grid" | "list";
type SortBy = "date" | "title" | "readingTime";

const SORT_OPTIONS = [
  { value: "date" as const, icon: "📅", key: "sortByDate" },
  { value: "title" as const, icon: "🔤", key: "sortByTitle" },
  { value: "readingTime" as const, icon: "⏱️", key: "sortByReadingTime" },
];

function SearchParamsSync({ tags, series, onChange }: SearchParamsSyncProps) {
  const searchParams = useSearchParams();
  const urlTag = searchParams.get("tag");
  const urlSeries = searchParams.get("series");
  const activeTag = urlTag && tags.includes(urlTag) ? urlTag : null;
  const activeSeries = urlSeries && series.includes(urlSeries) ? urlSeries : null;

  useEffect(() => {
    onChange({ activeTag, activeSeries });
  }, [activeTag, activeSeries, onChange]);

  return null;
}

export function ArticleList({ posts, tags, series }: ArticleListProps) {
  const t = useTranslations("ArticlesPage");
  const locale = useLocale();
  const [{ activeTag, activeSeries }, setFilters] = useState<Filters>({ activeTag: null, activeSeries: null });
  const [viewMode, setViewMode] = useLocalStorage<ViewMode>("article-view-mode", "grid");
  const [sortBy, setSortBy] = useLocalStorage<SortBy>("article-sort-by", "date");

  const sorted = useMemo(() => {
    let filtered = posts;
    if (activeSeries) filtered = filtered.filter((p) => p.series === activeSeries);
    if (activeTag) filtered = filtered.filter((p) => p.tags.includes(activeTag));
    return [...filtered].sort((a, b) => {
      if (sortBy === "date") return b.date.localeCompare(a.date);
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return b.readingTime - a.readingTime;
    });
  }, [posts, activeTag, activeSeries, sortBy]);

  return (
    <section className="px-4 py-12 xs:py-14 sm:py-16">
      <Suspense fallback={null}>
        <SearchParamsSync tags={tags} series={series} onChange={setFilters} />
      </Suspense>
      <div className="mx-auto max-w-5xl">

        {/* ── Series filter (only shown when series exist) ── */}
        {series.length > 0 && (
          <div className="mb-6">
            <p className="text-[11px] uppercase tracking-widest font-semibold mb-3">
              {t("seriesFilter")}
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href={activeTag ? `/articles?tag=${encodeURIComponent(activeTag)}` : "/articles"} className={`article-tag article-tag--series ${!activeSeries ? "article-tag--active" : ""}`}>
                {t("allSeries")}
              </Link>
              {series.map((s) => (
                <Link key={s} href={`/articles?series=${encodeURIComponent(s)}${activeTag ? `&tag=${encodeURIComponent(activeTag)}` : ""}`} className={`article-tag article-tag--series ${activeSeries === s ? "article-tag--active" : ""}`}>
                  {getSeriesName(s, locale)}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── Tag filter + controls ── */}
        {tags.length > 0 && (
          <div className="mb-10 xs:mb-12 sm:mb-16">
            <div className="flex flex-wrap gap-2 mb-8">
              <Link href={activeSeries ? `/articles?series=${activeSeries}` : "/articles"} className={`article-tag ${!activeTag ? "article-tag--active" : ""}`}>
                {t("all")}
              </Link>
              {tags.map((tag) => (
                <Link key={tag} href={`/articles?${activeSeries ? `series=${encodeURIComponent(activeSeries)}&` : ""}tag=${encodeURIComponent(tag)}`} className={`article-tag ${activeTag === tag ? "article-tag--active" : ""}`}>
                  {tag}
                </Link>
              ))}
            </div>
            <div className="flex items-center justify-between gap-6 flex-wrap">
              <p className="text-sm font-medium tracking-tight">
                {activeTag || activeSeries ? `${sorted.length} / ${posts.length}` : t("articleCount", { count: posts.length })}
              </p>
              <div className="flex items-center gap-3">
                <div className="view-toggle" role="group" aria-label={t("viewToggleLabel")}>
                  <button type="button" onClick={() => setViewMode("grid")} aria-label={t("viewGrid")} aria-pressed={viewMode === "grid"} className={`view-toggle__btn ${viewMode === "grid" ? "view-toggle__btn--active" : ""}`}>
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="3" width="7" height="7" rx="1.5" />
                      <rect x="14" y="3" width="7" height="7" rx="1.5" />
                      <rect x="3" y="14" width="7" height="7" rx="1.5" />
                      <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => setViewMode("list")} aria-label={t("viewList")} aria-pressed={viewMode === "list"} className={`view-toggle__btn ${viewMode === "list" ? "view-toggle__btn--active" : ""}`}>
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                      <line x1="8" y1="6" x2="21" y2="6" strokeLinecap="round" />
                      <line x1="8" y1="12" x2="21" y2="12" strokeLinecap="round" />
                      <line x1="8" y1="18" x2="21" y2="18" strokeLinecap="round" />
                      <rect x="3" y="4.5" width="2" height="3" rx="0.5" />
                      <rect x="3" y="10.5" width="2" height="3" rx="0.5" />
                      <rect x="3" y="16.5" width="2" height="3" rx="0.5" />
                    </svg>
                  </button>
                </div>
                <Dropdown
                  label={t("sortLabel")}
                  options={SORT_OPTIONS.map(({ value, icon, key }) => ({ value, icon, label: t(key) }))}
                  value={sortBy}
                  onChange={setSortBy}
                />
              </div>
            </div>
          </div>
        )}

        {/* ── Article grid / list ── */}
        {sorted.length === 0 ? (
          <EmptyState message={t("noArticles")} />
        ) : (
          <div className={viewMode === "grid" ? "article-grid" : "article-list"}>
            {sorted.map((post) =>
              viewMode === "grid" ? (
                <Link key={post.slug} href={`/articles/${post.slug}`} className="article-card">
                  {/* Series breadcrumb label */}
                  {post.series && (
                    <div className="article-card__series">
                      <span className="article-card__series-name">
                        {getSeriesName(post.series, locale)}
                      </span>
                      {post.category && (
                        <>
                          <span className="article-card__series-sep">›</span>
                          <span className="article-card__series-name">
                            {getSeriesName(post.category, locale)}
                          </span>
                        </>
                      )}
                    </div>
                  )}
                  <div className="article-card__tags">
                    {post.tags.map((tag) => (
                      <span key={tag} className="article-card__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="article-card__title">{post.title}</h2>
                  {post.excerpt && <p className="article-card__excerpt">{post.excerpt}</p>}
                  <div className="article-card__meta">
                    <time dateTime={post.date}>{post.date}</time>
                    <span className="article-card__divider">·</span>
                    <span>
                      {t("readingTime", { time: post.readingTime })}
                    </span>
                  </div>
                </Link>
              ) : (
                <Link key={post.slug} href={`/articles/${post.slug}`} className="article-row">
                  <time className="article-row__date" dateTime={post.date}>{post.date}</time>
                  <div className="article-row__content">
                    {post.series && (
                      <p className="article-row__series">
                        {getSeriesName(post.series, locale)}
                        {post.category && (
                          <> › {getSeriesName(post.category, locale)}</>
                        )}
                      </p>
                    )}
                    <h2 className="article-row__title">{post.title}</h2>
                    {post.excerpt && (
                      <p className="article-row__excerpt">{post.excerpt}</p>
                    )}
                  </div>
                  <div className="article-row__tags">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="article-row__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="article-row__time">
                    {t("readingTime", { time: post.readingTime })}
                  </span>
                </Link>
              ),
            )}
          </div>
        )}
      </div>
    </section>
  );
}
