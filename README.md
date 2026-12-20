# Blog

**English** | [繁體中文](./README.zh-TW.md)

The source code of Charmy's Lab, a personal tech blog built with Next.js 16 and React 19. It comes in Traditional Chinese and English, with light and dark themes.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

---

## ✨ Core Features

### Technical Highlights
- **Next.js 16+ App Router** — App Router architecture with React Server Components
- **React Compiler** — Memoizes components automatically
- **MDX Content System** — File-based MDX articles that can embed React components
- **Multilingual Support** — i18n for Traditional Chinese and English
- **Dark Mode** — Switch between light and dark themes
- **Syntax Highlighting** — Code highlighting with highlight.js
- **Mermaid Diagrams** — Flowcharts and diagrams rendered directly in articles, with automatic light/dark theme switching

### User Experience
- **Responsive Design** — Layouts for desktop, tablet, and mobile devices
- **Animations** — Transitions and interaction feedback
- **Reading Optimization** — Typography and font system optimized for long-form reading
- **Table of Contents** — Lists the main sections of each article, beside the text on wide screens and collapsed above it on smaller ones
- **Search** — Instant search across articles, interview questions, and tags
- **Reading Time** — Automatic article reading time calculation
- **Related Articles** — Each article ends with up to three others from the same series or with the same tags
- **Comments** — Giscus comments backed by GitHub Discussions
- **RSS Feeds** — One RSS 2.0 feed per language, linked in the footer and auto-discoverable from every page
- **Uses Page** — A `/uses` page listing the hardware and software I use, including the stack behind this site
- **Privacy Policy** — A `/privacy` page covering analytics, cookies, and comments, linked next to the copyright in the footer
- **LeetCode** — A `/leetcode` page listing the problems I have solved, with a page for each one covering the approach, the code, a walkthrough, and the complexity
- **Interview Questions** — An `/interview` page with short answers and likely follow-ups, filtered by topic and difficulty. Opening a question updates the URL, so it can be shared
- **Projects** — A projects section on the home page, with a page for each project covering its highlights, technical decisions, and known limitations

---

## 🏗️ Architecture Highlights

### Next.js Patterns
- **App Router** — File-system-based routing and layouts
- **Server Components** — Pages render as React Server Components by default
- **Route Groups** — The `(site)` group shares one layout across pages
- **Dynamic Routes** — A `[locale]` segment for language routing
- **Metadata API** — SEO-friendly metadata management

### Content Management System
- **File-based CMS** — MDX files are the content source
- **Metadata Extraction** — Automatic article metadata parsing
- **Multilingual Content** — One article directory per language
- **Tag System** — Tags come from a single list and appear in its order, with the tags on each article linking to the filtered list
- **Reading Time Calculation** — Counts English words and Chinese characters separately, plus time for code blocks

---

## 📁 Project Structure

```
blog/
├── docs/                                 # Project documentation
│   ├── STRUCTURE.md                      # Architecture and design decisions
│   ├── DEPENDENCIES.md                   # Package list and selection rationale
│   ├── DEVELOPMENT.md                    # Development environment and guidelines
│   └── SEO.md                            # SEO, AEO, and GEO implementation
├── messages/                             # i18n translation files
│   ├── en.json                           # English translations
│   └── zh-TW.json                        # Traditional Chinese translations
├── public/                               # Static assets
├── src/
│   ├── app/                              # Next.js App Router
│   │   ├── [locale]/                     # Dynamic language routing
│   │   │   ├── (site)/                   # Main site pages group
│   │   │   │   ├── about/                # About page
│   │   │   │   ├── articles/             # Article list and details
│   │   │   │   ├── interview/            # Interview questions
│   │   │   │   ├── leetcode/             # LeetCode list and problem pages
│   │   │   │   ├── privacy/              # Privacy policy
│   │   │   │   ├── projects/[slug]/      # Project pages
│   │   │   │   ├── uses/                 # Uses page
│   │   │   │   ├── layout.tsx            # Site layout
│   │   │   │   └── page.tsx              # Home page
│   │   │   ├── feed.xml/                 # RSS feed for other languages (/en/feed.xml)
│   │   │   └── layout.tsx                # Language-level layout
│   │   ├── feed.xml/                     # RSS feed for the default language (/feed.xml)
│   │   ├── llms.txt/                     # Markdown index for LLMs
│   │   ├── og/projects/                  # Share images for project pages
│   │   ├── globals.css                   # Global styles and design tokens
│   │   ├── layout.tsx                    # Root layout
│   │   ├── not-found.tsx                 # 404 page
│   │   └── root-document.tsx             # HTML document shell (global styles, theme script, analytics)
│   ├── assets/                           # Images bundled with the site
│   │   ├── images/                       # Article images, served at /images
│   │   └── projects/                     # Project screenshots, one folder per locale
│   ├── components/                       # React components
│   │   ├── article/                      # Article-related components
│   │   │   ├── article-preview-list.tsx  # Article rows for the home page and related articles
│   │   │   ├── code-block.tsx            # Code block component
│   │   │   ├── comments.tsx              # Comments component
│   │   │   ├── mdx-components.tsx        # Custom MDX components
│   │   │   ├── mermaid-chart.tsx         # Mermaid diagram component
│   │   │   └── table-of-contents.tsx     # Table of contents
│   │   ├── layout/                       # Layout components
│   │   │   ├── main-nav.tsx              # Main navigation
│   │   │   ├── mobile-menu.tsx           # Mobile menu
│   │   │   ├── search-modal.tsx          # Search modal
│   │   │   ├── site-footer.tsx           # Site footer (secondary pages, contact links, RSS, copyright, privacy policy)
│   │   │   └── site-title.tsx            # Site title
│   │   ├── projects/                     # Project components
│   │   │   ├── project-card.tsx          # Project card on the home page
│   │   │   └── project-screenshot.tsx    # Screenshot on a neutral backdrop
│   │   ├── back-arrow.tsx                # Arrow for back links
│   │   ├── dropdown.tsx                  # Dropdown for picking one option
│   │   ├── empty-state.tsx               # Message for an empty list
│   │   ├── json-ld.tsx                   # JSON-LD structured data
│   │   ├── labeled-list.tsx              # Label-and-content rows
│   │   ├── locale-switcher.tsx           # Language switcher
│   │   ├── page-hero.tsx                 # Page title and subtitle
│   │   └── theme-toggle.tsx              # Theme toggle
│   ├── config/                           # Configuration files
│   │   ├── analytics.ts                  # Google Analytics consent defaults
│   │   ├── profile.ts                    # Author identity, name variants, and contact links
│   │   ├── site.ts                       # Site config (header and footer nav items)
│   │   ├── tags.ts                       # Article tags and their order
│   │   └── theme.ts                      # Theme configuration
│   ├── content/                          # Typed page content in both languages
│   │   ├── privacy.ts                    # Privacy policy content
│   │   ├── projects.ts                   # Projects and their pages
│   │   └── uses.ts                       # Uses page content
│   ├── i18n/                             # Internationalization setup
│   │   ├── navigation.ts                 # i18n navigation utilities
│   │   ├── request.ts                    # Request-level i18n
│   │   └── routing.ts                    # Routing and language config
│   ├── interview/                        # MDX interview questions
│   │   ├── en/                           # English questions
│   │   └── zh-TW/                        # Traditional Chinese questions
│   ├── leetcode/                         # MDX LeetCode solutions
│   │   ├── en/                           # English solutions
│   │   └── zh-TW/                        # Traditional Chinese solutions
│   ├── lib/                              # Utility functions
│   │   ├── feed.ts                       # RSS feed generation
│   │   ├── headings.ts                   # Collects article headings for the table of contents
│   │   ├── interview.ts                  # Interview question processing logic
│   │   ├── leetcode.ts                   # LeetCode problem processing logic
│   │   ├── mdx-metadata.ts               # Reads and strips MDX metadata
│   │   ├── posts.ts                      # Article processing logic
│   │   ├── project-share-image.ts        # Share image size and URL for project pages
│   │   ├── render-mdx.ts                 # Compiles MDX for articles, problems, and interview questions
│   │   └── schema.ts                     # JSON-LD structured data graph
│   └── posts/                            # MDX article content
│       ├── en/                           # English articles
│       └── zh-TW/                        # Traditional Chinese articles
├── .gitignore                            # Git ignore list
├── eslint.config.mjs                     # ESLint configuration
├── next.config.ts                        # Next.js configuration
├── package.json                          # Project dependencies and scripts
├── postcss.config.mjs                    # PostCSS configuration
├── tsconfig.json                         # TypeScript configuration
└── README.md
```

---

## 🎨 Design System

### Semantic Color System
The project uses a CSS variable-driven semantic color system defined in `src/app/globals.css`:

- **Surface Tokens** — Background color hierarchy (background, card-bg, nav-bg)
- **Text Tokens** — Text color hierarchy (foreground, secondary)
- **Interactive Tokens** — Interactive elements (accent, button-bg, button-hover)
- **Border Tokens** — Borders and dividers (border, divider)
- **Shadow Tokens** — Shadow levels (shadow-sm, shadow, shadow-lg)

### Theme Implementation
- **Light and Dark Themes** — Supports both light and dark themes
- **No Flicker** — The saved theme is applied before the page paints
- **Persistence** — User preference stored in localStorage
- **CSS Variables** — All theme values driven by CSS custom properties

### Styling Architecture
- **Tailwind CSS v4** — Tailwind v4 with `@theme` syntax
- **Fluid Typography** — Responsive fonts using clamp()
- **Custom Breakpoints** — Custom breakpoint system (xs, sm, md, lg, xl, 2xl)
- **Design Tokens** — Unified design token management

---

## 🌍 Internationalization (i18n)

### Translation System
- **next-intl** — i18n built on next-intl
- **Structured Keys** — Semantic translation key organization
- **URL-based Locale** — Traditional Chinese at the root, English under `/en`
- **Fallback** — Unknown locales fall back to Traditional Chinese

### Translation Resources
```
messages/
├── en.json       # English translations
└── zh-TW.json    # Traditional Chinese translations
```

### Key Organization Structure
Translation keys are grouped by page or feature:
- `Site.*` — Site-level information (title, description)
- `Nav.*` — Navigation items
- `Footer.*` — Site footer
- `HomePage.*` — Home page content
- `ArticlePreview.*` — Article rows on the home page and below each article
- `AboutPage.*` — About page content
- `ProjectPage.*` — Project pages
- `LeetCodePage.*` — LeetCode pages
- `InterviewPage.*` — Interview questions page
- `UsesPage.*` — Uses page
- `PrivacyPage.*` — Privacy policy
- `NotFoundPage.*` — 404 page
- `ArticlesPage.*` — Articles page content
- `Search.*` — Search functionality
- `CodeBlock.*` — Code block

### Usage Examples
```typescript
// In a Server Component
import { getTranslations } from 'next-intl/server';
const t = await getTranslations('HomePage');

// In a Client Component
import { useTranslations } from 'next-intl';
const t = useTranslations('Nav');
```

---

## 📝 Content Management

### MDX Article Structure
Each article is an `.mdx` file containing metadata and content:

```typescript
export const metadata = {
  title: "Article Title",
  date: "2026-03-01",
  excerpt: "Article excerpt",
  tags: ["Frontend", "JavaScript"], // 1 to 3 tags from src/config/tags.ts
};

// Article content using MDX syntax
```

### Article Organization
```
src/posts/
├── en/                    # English articles
│   ├── article-1.mdx
│   └── article-2.mdx
└── zh-TW/                 # Traditional Chinese articles
    ├── article-1.mdx
    └── article-2.mdx
```

### Content Features
- **Automatic Metadata Extraction** — Parses metadata from MDX files
- **Reading Time Calculation** — Counts English words and Chinese characters separately, plus time for code blocks
- **Tag Check** — Every tag must be in `src/config/tags.ts`, so a typo stops the build
- **Date Sorting** — Articles automatically sorted by date
- **Syntax Highlighting** — Automatic code block highlighting
- **Mermaid Diagram Rendering** — Diagrams rendered client-side with theme-aware styling

---

## 🔧 Development Workflow

### Local Development
```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Start the production server
npm start

# Run ESLint
npm run lint
```

### Adding Articles
1. Create a new `.mdx` file in `src/posts/[locale]/`
2. Export the article metadata, with 1 to 3 tags from `src/config/tags.ts`, the same ones in both languages
3. Write MDX content
4. The article appears in the article list automatically

### Adding a LeetCode Problem
1. Create `src/leetcode/[locale]/[slug].mdx` for both languages, using the slug from the problem's URL on leetcode.com
2. Export the metadata: `number`, `title`, `difficulty` (`Easy`, `Medium`, or `Hard`), `topics`, `date`, and `excerpt`
3. The list, the problem page, the sitemap, and `llms.txt` pick it up automatically

The build fails and names the file if a problem is missing in one language or a metadata field is missing or invalid.

### Adding an Interview Question
1. Create `src/interview/[locale]/[slug].mdx` for both languages
2. Export the metadata: `question`, `topic` (a tag from `src/config/tags.ts`), `difficulty` (`Basic`, `Intermediate`, or `Advanced`), and `order` (its position within the topic). Add `isHandsOn: true` for a hands-on question, and `article` with the slug of a related article
3. Write the answer. Keep it short, and write an article when it needs more. Write each follow-up as `**Follow-up: ...**` (`**追問：...**` in Chinese) on its own line, so search can find it
4. The list and its filters pick it up automatically

Pick the `difficulty` by what a good answer has to cover:
- `Basic` — What it is, how it differs, and when to use it
- `Intermediate` — Also why it works that way, or when not to use it
- `Advanced` — How several mechanisms work together, to find a problem or make a design decision

A question is never easier than one it builds on.

The build fails and names the file if a question is missing in one language, a metadata field is missing or invalid, or `article` points to an article that doesn't exist.

### Updating the Uses Page
Edit `src/content/uses.ts`. Each section lists items with a name and a description in both languages.

### Adding a Project
1. Put the screenshots in `src/assets/projects/[slug]/[locale]/` as WebP, with the cover named `cover.webp`
2. Add an entry to `src/content/projects.ts`, importing the screenshots for both languages
3. The home page section, the project page and its share image, the sitemap, and `llms.txt` pick it up automatically

### Adding Translations
1. Add new translation keys in `messages/[locale].json`
2. Use `useTranslations()` or `getTranslations()` in components
3. Each page shows the translation for the current language

---

## 🎯 Performance Optimization

### Build Optimization
- **React Compiler** — Automatic memoization of React components
- **Tree Shaking** — Unused code is removed from bundles
- **Code Splitting** — Route-level code splitting
- **Image Optimization** — Images are optimized by `next/image`

### Runtime Performance
- **Server Components** — Server Components by default keep client-side JS small
- **Static Generation** — Article pages are generated at build time
- **Font Optimization** — System fonts only, so there are no web fonts to download
- **Native CSS** — Theme values live in CSS variables, with no CSS-in-JS runtime

---

## 📱 Responsive Design

### Breakpoint Strategy
```css
--breakpoint-xs: 30rem;         /* 480px */
--breakpoint-sm: 30.0625rem;    /* 481px */
--breakpoint-md: 48rem;         /* 768px */
--breakpoint-lg: 64rem;         /* 1024px */
--breakpoint-xl: 80rem;         /* 1280px */
--breakpoint-2xl: 100rem;       /* 1600px */
```

### Device Support
- **Mobile Devices** — Touch-friendly layout and a mobile menu
- **Tablet Support** — Adapted for medium screen sizes
- **Desktop Experience** — Full-featured desktop interface
- **Cross-browser** — Current versions of major browsers

---

## 📚 Related Documentation

### Project Documentation
- [**Architecture Guide**](./docs/STRUCTURE.md) — Folder structure and design decisions
- [**Dependencies Reference**](./docs/DEPENDENCIES.md) — Package descriptions and selection rationale
- [**Development Guide**](./docs/DEVELOPMENT.md) — Environment setup and development guidelines
- [**SEO Guide**](./docs/SEO.md) — SEO, AEO, and GEO implementation

### Technical Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [next-intl Documentation](https://next-intl-docs.vercel.app)
- [Tailwind CSS v4](https://tailwindcss.com/docs)

---

## 📊 Project Maturity

**Status:** 🟢 Active Development

- ✅ Core features complete
- ✅ Multilingual support
- ✅ Responsive design
- ✅ Dark mode
- ✅ MDX content system
- ✅ Comments system (Giscus)
- 🚧 Ongoing improvements and new features
