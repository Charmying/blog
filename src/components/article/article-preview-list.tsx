import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PostMetadata } from "@/lib/posts";

function ChevronRightIcon() {
  return (
    <svg className="article-preview__chevron-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 18l6-6-6-6" />
    </svg>
  );
}

export function ArticlePreviewList({ posts }: { posts: PostMetadata[]; }) {
  const t = useTranslations("ArticlePreview");

  return (
    <div className="article-preview-list">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/articles/${post.slug}`}
          className="article-preview"
        >
          <div className="article-preview__content">
            <div className="article-preview__header">
              <div className="article-preview__tags">
                {post.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="article-preview__tag">{tag}</span>
                ))}
              </div>
              <time className="article-preview__date" dateTime={post.date}>{post.date}</time>
            </div>
            <h3 className="article-preview__title">{post.title}</h3>
            {post.excerpt && (
              <div className="article-preview__footer">
                <p className="article-preview__excerpt">{post.excerpt}</p>
                <span className="article-preview__reading-time">
                  {t("readingTime", { time: post.readingTime })}
                </span>
              </div>
            )}
          </div>
          <ChevronRightIcon />
        </Link>
      ))}
    </div>
  );
}
