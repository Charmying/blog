# SEO, AEO & GEO

**English** | [繁體中文](./SEO.zh-TW.md)

How the blog is made discoverable by search engines (SEO), answer engines (AEO), and AI crawlers (GEO). Everything is generated at build time.

---

## Table of Contents

- [How It Works](#how-it-works)
- [Rendering Rules](#rendering-rules)
- [Authoring Rules](#authoring-rules)
- [Environment Variables](#environment-variables)
- [After Deploying](#after-deploying)
- [Verify](#verify)

---

## How It Works

| Concern | Where |
|---|---|
| Title, description, canonical, hreflang, Open Graph, Twitter, RSS autodiscovery | `generatePageMetadata()` in `src/lib/seo.ts`. Every page calls it, because Next.js replaces (not merges) `alternates` and `openGraph` from parent layouts |
| Structured data (JSON-LD) | `generateSchemaGraph()` in `src/lib/schema.ts`, rendered by `<JsonLd />`. One `@graph` per page: Person → WebSite → page → BreadcrumbList → BlogPosting on articles and LeetCode problems or SoftwareSourceCode on project pages, linked by stable `@id`s |
| Author identity and name variants | `src/config/profile.ts` |
| `sitemap.xml`, `robots.txt`, `llms.txt` | `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms.txt/route.ts` |
| `feed.xml` (RSS 2.0, one per language) | `src/lib/feed.ts`, served at `/feed.xml` by `src/app/feed.xml/route.ts` and at `/en/feed.xml` by `src/app/[locale]/feed.xml/route.ts`. Linked from the site footer |
| Project share images | `src/app/og/projects/[locale]/[image]/route.ts` renders each project's `cover.webp` as a 1200×630 JPEG at build time, because some crawlers skip WebP |

---

## Rendering Rules

- **Every page is prerendered.** `src/app/[locale]/layout.tsx` sets `<html lang>` through `RootDocument` and the root layout is a pass-through, so each page is static. The root `not-found.tsx` renders its own `RootDocument` for 404 responses. It is a single static page that contains every language, and a script shows the one in the URL
- **One URL, one language.** In `src/i18n/routing.ts`, `localeDetection: false` stops `Accept-Language` redirects, so every crawler and AI fetcher gets the same page at each URL (Google advises against redirecting by language). `alternateLinks: false` keeps the proxy from adding its own host-derived `Link` hreflang header, so hreflang comes only from the metadata and the sitemap and stays correct for an article that has not been translated yet
- **The article list is in the HTML.** `useSearchParams` is isolated in a component that renders nothing inside `<Suspense>`, so crawlers receive every article link
- **Code blocks are escaped in the HTML** (`code-block.tsx`), so crawlers receive the complete code text. Highlighting is applied in the browser
- **Feeds stay out of search results.** `next.config.ts` overrides the site-wide `X-Robots-Tag` with `noindex, follow` for `/feed.xml` and `/en/feed.xml`, so the feed XML never competes with the articles while its links stay crawlable. Feeds are served as `application/xml` so browsers display them instead of downloading them

---

## Authoring Rules

- A new article needs nothing besides its frontmatter. Metadata, JSON-LD, the sitemap, RSS, and `llms.txt` are derived from `title`, `excerpt`, `date`, and `tags`
- `excerpt` becomes the meta description and the Open Graph description. Make the first sentence stand on its own
- Project pages use their cover screenshot as the Open Graph image. Every other page uses `public/og-image.png`
- Link to other articles with `[text](/articles/<slug>)`. The link keeps the reader's language, so the target article must exist in both languages

---

## Environment Variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production origin used for canonical URLs, hreflang, the sitemap, and JSON-LD. No trailing slash. Defaults to `https://charmying-blog.vercel.app` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification meta tag |
| `NEXT_PUBLIC_TWITTER_HANDLE` | `twitter:creator` |
| `NEXT_PUBLIC_GITHUB_URL` | Person `sameAs` |

---

## After Deploying

1. Add the site to Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml`.
2. Run one article through the [Rich Results Test](https://search.google.com/test/rich-results).
3. Link the blog from your GitHub profile and other profiles, and add those profile URLs to `sameAs` in `src/lib/schema.ts`.

Indexing takes days to weeks, and no change can guarantee a ranking.

---

## Verify

```bash
npm run build
```

Every route should be `●` or `○`; only `/images/[...path]` is `ƒ`.

```bash
curl -s https://charmying-blog.vercel.app/articles/web-hydration | grep -E "<title>|rel=\"canonical\"|hrefLang"
```
