# Project Architecture

**English** | [繁體中文](./STRUCTURE.zh-TW.md)

This document explains the project's folder structure, naming conventions, and the design decisions behind them.

---

## Table of Contents

- [Overall Architecture](#overall-architecture)
- [Core Directory Descriptions](#core-directory-descriptions)
- [Design Decisions](#design-decisions)
- [Naming Conventions](#naming-conventions)
- [File Organization Principles](#file-organization-principles)

---

## Overall Architecture

```
blog/
├── docs/                 # Project documentation
├── messages/             # i18n translation files
├── public/               # Static assets
├── src/                  # Source code
│   ├── app/              # Next.js App Router
│   ├── assets/           # Bundled images
│   ├── components/       # React components
│   ├── config/           # Configuration files
│   ├── content/          # Typed page content
│   ├── i18n/             # Internationalization setup
│   ├── interview/        # MDX interview questions
│   ├── leetcode/         # MDX LeetCode solutions
│   ├── lib/              # Utility functions
│   └── posts/            # MDX article content
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

---

## Core Directory Descriptions

### `/docs` — Project Documentation

**Responsibility:** Document project architecture, dependencies, and development guidelines

**Contents:**
- `STRUCTURE.md` — Architecture and design decisions
- `DEPENDENCIES.md` — Package list and selection rationale
- `DEVELOPMENT.md` — Development environment and guidelines
- `SEO.md` — SEO, AEO, and GEO implementation

**Why this design:**
- Separates documentation from code, keeping the README concise
- The README is the entry point, and `docs/` holds the details
- Helps new contributors get up to speed quickly

---

### `/messages` — i18n Translation Files

**Responsibility:** Store translation resources for all languages

**Structure:**
```
messages/
├── en.json       # English translations
└── zh-TW.json    # Traditional Chinese translations
```

**Why this design:**
- Keeping them at the project root follows the next-intl convention
- JSON is easy to edit and to diff in version control
- One file per language makes adding a language easy

**Translation key organization:**
```json
{
  "Site": { ... },           // Site-level
  "Nav": { ... },            // Navigation
  "HomePage": { ... },       // Home page
  "ArticlePreview": { ... }, // Article rows
  "AboutPage": { ... },      // About page
  "ProjectPage": { ... },    // Project pages
  "LeetCodePage": { ... },   // LeetCode pages
  "InterviewPage": { ... },  // Interview questions page
  "UsesPage": { ... },       // Uses page
  "PrivacyPage": { ... },    // Privacy policy
  "NotFoundPage": { ... },   // 404 page
  "ArticlesPage": { ... }    // Articles page
}
```

---

### `/public` — Static Assets

**Responsibility:** Store static files that don't need processing

**Contents:**
- Images (avatars, icons, etc.)
- favicon
- Other static files

**Why this design:**
- Next.js serves files from `/public` directly
- Not processed by the bundler, so it suits files that need no optimization
- Accessible directly via `/filename`

---

### `/src/app` — Next.js App Router

**Responsibility:** Define application routes, layouts, and pages

**Structure:**
```
app/
├── [locale]/                       # Dynamic language routing
│   ├── (site)/                     # Route group: main site pages
│   │   ├── about/                  # About page
│   │   │   └── page.tsx
│   │   ├── articles/               # Article-related pages
│   │   │   ├── [slug]/             # Dynamic article routing
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx            # Article list
│   │   ├── interview/              # Interview questions
│   │   │   ├── page.tsx
│   │   │   └── question-list.tsx   # Topic filter and expandable answers
│   │   ├── leetcode/               # LeetCode pages
│   │   │   ├── [slug]/             # Problem pages
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx            # Problem list
│   │   ├── privacy/                # Privacy policy
│   │   │   └── page.tsx
│   │   ├── projects/               # Project pages
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── uses/                   # Uses page
│   │   │   └── page.tsx
│   │   ├── layout.tsx              # Site layout (nav, etc.)
│   │   └── page.tsx                # Home page
│   ├── feed.xml/                   # RSS feed for other languages (/en/feed.xml)
│   │   └── route.ts
│   └── layout.tsx                  # Language-level layout (HTML, metadata, i18n provider)
├── feed.xml/                       # RSS feed for the default language (/feed.xml)
│   └── route.ts
├── llms.txt/                       # Markdown index for LLMs
│   └── route.ts
├── og/projects/                    # Project share images (/og/projects/en/<slug>.jpg)
│   └── [locale]/[image]/route.ts
├── globals.css                     # Global styles
├── layout.tsx                      # Root layout (site-wide metadata)
├── not-found.tsx                   # 404 page
└── root-document.tsx               # HTML document shell (global styles, theme script, analytics)
```

**Why this design:**

1. **`[locale]` Dynamic Routing**
    - Supports multilingual paths (`/`, `/en`)
    - Uses `localePrefix: "as-needed"`, so the default language has no prefix

2. **`(site)` Route Group**
    - The parentheses keep the group name out of the URL
    - Groups related pages
    - The pages share one layout (navigation, footer, etc.)

3. **Nested Layouts**
    - Root layout: site-wide metadata (icons, manifest, robots)
    - Language layout: HTML structure, metadata, theme script, i18n provider
    - Site layout: navigation, footer

4. **File Naming**
    - `page.tsx` — Page component
    - `layout.tsx` — Layout component
    - `not-found.tsx` — 404 page
    - `loading.tsx` / `error.tsx` — Loading and error states (optional)

---

### `/src/components` — React Components

**Responsibility:** Store reusable React components

**Structure:**
```
components/
├── article/                        # Article-related components
│   ├── article-preview-list.tsx    # Article rows for the home page and related articles
│   ├── code-block.tsx              # Code block
│   ├── mdx-components.tsx          # Custom MDX components
│   ├── mermaid-chart.tsx           # Mermaid diagram component
│   └── table-of-contents.tsx       # Table of contents
├── layout/                         # Layout components
│   ├── main-nav.tsx                # Main navigation
│   ├── mobile-menu.tsx             # Mobile menu
│   ├── mobile-menu-context.tsx     # Menu state management
│   ├── search-modal.tsx            # Search modal
│   ├── site-footer.tsx             # Site footer (secondary pages, contact links, RSS, copyright, privacy policy)
│   └── site-title.tsx              # Site title
├── projects/                       # Project components
│   ├── project-card.tsx            # Project card on the home page
│   └── project-screenshot.tsx      # Screenshot on a neutral backdrop
├── back-arrow.tsx                  # Arrow for back links
├── dropdown.tsx                    # Dropdown for picking one option
├── empty-state.tsx                 # Message for an empty list
├── json-ld.tsx                     # JSON-LD structured data
├── labeled-list.tsx                # Label-and-content rows
├── locale-switcher.tsx             # Language switcher
├── page-hero.tsx                   # Page title and subtitle
└── theme-toggle.tsx                # Theme toggle
```

**Why this design:**

1. **Categorized by Function**
    - `article/` — Article display
    - `layout/` — Page layout
    - `projects/` — Project display
    - Root level — Standalone feature components

2. **Naming Convention**
    - Use kebab-case, like Next.js route files
    - The filename matches the component name (`theme-toggle.tsx` → `ThemeToggle`)

3. **Component Responsibility**
    - Each component has one clear job
    - Avoid over-abstraction or over-specificity
    - Prefer Server Components, and use Client Components only when interactivity is needed

---

### `/src/config` — Configuration Files

**Responsibility:** Keep app configuration in one place

**Structure:**
```
config/
├── analytics.ts      # Google Analytics consent defaults
├── profile.ts        # Author identity, name variants, and contact links
├── site.ts           # Site config (header and footer nav items)
├── tags.ts           # Article tags and their order
└── theme.ts          # Theme config (storage key, default theme)
```

**Why this design:**
- Separates configuration from logic
- Easy to modify and maintain
- Type-safe configuration

**Example:**
```typescript
// site.ts
export const siteConfig = {
  navItems: [
    { href: "/", labelKey: "home" },
    { href: "/about", labelKey: "about" },
    { href: "/articles", labelKey: "articles" },
  ],
  footerNavItems: [
    { href: "/leetcode", labelKey: "leetcode" },
    { href: "/interview", labelKey: "interview" },
    { href: "/uses", labelKey: "uses" },
  ],
} as const;
```

---

### `/src/content` — Page Content

**Responsibility:** Store the content of pages that are not articles

**Structure:**
```
content/
├── privacy.ts        # Privacy policy sections
├── projects.ts       # Projects: copy, screenshots, and links
└── uses.ts           # Uses page sections and items
```

**Why this design:**
- Keeps content, which changes on its own schedule, out of page components
- Both languages sit side by side as `Localized` values, and a missing translation fails type checking
- Short structured data suits typed modules better than MDX
- Screenshots are lossless WebP static imports from `src/assets/projects`, which gives Next.js their dimensions and blur placeholders
- Each project's `cover.webp` is also the source of its share image

---

### `/src/i18n` — Internationalization Setup

**Responsibility:** Hold i18n configuration and utilities

**Structure:**
```
i18n/
├── navigation.ts     # i18n navigation utilities (Link, redirect, etc.)
├── request.ts        # Request-level i18n setup
└── routing.ts        # Routing and language configuration
```

**Why this design:**
- Follows the structure recommended in the next-intl docs
- Keeps language configuration in one place
- Provides type-safe navigation utilities

**Core configuration:**
```typescript
// routing.ts
export const routing = defineRouting({
  locales: ["zh-TW", "en"],
  defaultLocale: "zh-TW",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});
```

`routing.ts` also exports `Localized<T>` (`Record<Locale, T>`), the type that keeps both languages of a piece of content side by side.

---

### `/src/interview` — MDX Interview Questions

**Responsibility:** Store the interview questions and their answers

**Structure:**
```
interview/
├── en/                   # English questions
│   └── closure.mdx
└── zh-TW/                # Traditional Chinese questions
    └── closure.mdx
```

**Why this design:**
- The filename is the question's anchor on the page, so a link to a question works in both languages
- Kept apart from `src/posts`, so short answers stay out of the article list, the home page, and RSS, and search lists them in a group of their own
- Rendered with the same MDX setup as the articles (`render-mdx.ts`)
- `interview.ts` checks every file when it reads it, so a question missing in one language or a typo in the metadata fails the build instead of reaching the site

**Question structure:**
```typescript
export const metadata = {
  question: "What is a closure?",
  topic: "JavaScript", // A tag from src/config/tags.ts
  difficulty: "Intermediate", // "Basic", "Intermediate", or "Advanced"
  order: 1, // Position within the topic
  isHandsOn: true, // Optional, marks a hands-on question
  article: "javascript-closure", // Optional, the slug of a related article
};

// The answer in MDX
```

---

### `/src/leetcode` — MDX LeetCode Solutions

**Responsibility:** Store the solutions to LeetCode problems

**Structure:**
```
leetcode/
├── en/                   # English solutions
│   └── two-sum.mdx
└── zh-TW/                # Traditional Chinese solutions
    └── two-sum.mdx
```

**Why this design:**
- The filename is the problem's slug on leetcode.com, so the link to the problem needs no extra field
- Kept apart from `src/posts`, so short solutions stay out of the article list, the home page, search, and RSS
- Rendered with the same MDX setup as the articles (`render-mdx.ts`)
- `leetcode.ts` checks every file when it reads it, so a problem missing in one language or a typo in the metadata fails the build instead of reaching the site

**Problem structure:**
```typescript
export const metadata = {
  number: 1,
  title: "Two Sum",
  difficulty: "Easy", // "Easy", "Medium", or "Hard"
  topics: ["Array", "Hash Table"],
  date: "2026-12-12",
  excerpt: "Problem summary",
};

// MDX content
```

---

### `/src/lib` — Utility Functions

**Responsibility:** Store pure functions and utility logic

**Structure:**
```
lib/
├── feed.ts                 # RSS feed generation
├── headings.ts             # Collects article headings for the table of contents
├── interview.ts            # Interview question processing logic
├── leetcode.ts             # LeetCode problem processing logic
├── mdx-metadata.ts         # Reads and strips MDX metadata
├── posts.ts                # Article processing logic
├── project-share-image.ts  # Share image size and URL for project pages
├── render-mdx.ts           # Compiles MDX for articles, problems, and interview questions
└── schema.ts               # JSON-LD structured data graph
```

**Why this design:**
- Separates business logic from UI
- Easy to test and reuse
- Keeps components clean

**posts.ts responsibilities:**
- Read MDX files
- Parse metadata
- Calculate reading time
- Check tags against `config/tags.ts` and list the ones in use
- Sort and filter
- Pick related articles

---

### `/src/posts` — MDX Article Content

**Responsibility:** Store all blog articles

**Structure:**
```
posts/
├── en/                   # English articles
│   ├── article-1.mdx
│   └── article-2.mdx
└── zh-TW/                # Traditional Chinese articles
    ├── article-1.mdx
    └── article-2.mdx
```

**Why this design:**

1. **Separated by Language**
    - Each language has its own article directory
    - Content in each language is easy to manage
    - Supports language-specific articles

2. **File as Route**
    - The filename is the article slug
    - `article-1.mdx` → `/articles/article-1`

3. **MDX Format**
    - Supports Markdown syntax
    - Can embed React components
    - Flexible authoring

**Article structure:**
```typescript
export const metadata = {
  title: "Article Title",
  date: "2026-03-01",
  excerpt: "Article excerpt",
  tags: ["Frontend", "JavaScript"], // 1 to 3 tags from src/config/tags.ts
};

// MDX content
```

---

## Design Decisions

### 1. Why Use App Router?

**Decision:** Use the Next.js App Router

**Rationale:**
- Better performance (Server Components)
- More intuitive routing and layout system
- Better SEO support
- Where Next.js is heading

**Trade-offs:**
- Steeper learning curve
- Some older libraries still assume the Pages Router
- But the long-term benefits outweigh the short-term costs

---

### 2. Why Use a File-based CMS?

**Decision:** Use MDX files as the content source instead of a database

**Rationale:**
- Simple: no database to set up
- Version control: content lives alongside the code
- Performance: pages are statically generated, with no database queries
- Flexible: MDX can embed React components

**Suitable for:**
- Personal blogs
- Infrequent article updates
- Content managed by developers

**Not suitable for:**
- Sites with non-technical editors
- Frequent content updates
- Advanced content management features

---

### 3. Why Use CSS Variables?

**Decision:** Use native CSS variables for the theme system

**Rationale:**
- No runtime overhead
- Native browser support
- Easy to maintain and extend
- Themes switch instantly

**Alternatives:**
- CSS-in-JS (styled-components, emotion)
    - Drawback: runtime overhead and a larger bundle
- Tailwind's dark mode
    - Drawback: every color needs a `dark:` variant, and the classes aren't semantic

---

### 4. Why Use next-intl?

**Decision:** Use next-intl instead of next-i18next

**Rationale:**
- Designed specifically for App Router
- Better TypeScript support
- Cleaner API
- Better performance (Server Components)

**Core features:**
- Route-level language switching
- Works in both Server and Client Components
- Type-safe translation keys

---

## Naming Conventions

### File Naming

**Rule:** Use kebab-case

```
✅ theme-toggle.tsx
✅ main-nav.tsx
✅ search-modal.tsx

❌ ThemeToggle.tsx
❌ mainNav.tsx
❌ SearchModal.tsx
```

**Rationale:**
- Same style as URLs and npm package names
- Consistent with route files
- Avoids case-sensitivity issues across file systems

---

### Component Naming

**Rule:** Use PascalCase

```typescript
✅ export function ThemeToggle() { ... }
✅ export function MainNav() { ... }

❌ export function themeToggle() { ... }
❌ export function main_nav() { ... }
```

---

### Variable and Function Naming

**Rule:** Use camelCase

```typescript
✅ const siteConfig = { ... }
✅ function getAllPosts() { ... }

❌ const SiteConfig = { ... }
❌ function GetAllPosts() { ... }
```

---

### Type Naming

**Rule:** Use PascalCase

```typescript
✅ type PostMetadata = { ... }
✅ interface NavItem { ... }

❌ type postMetadata = { ... }
❌ interface nav_item { ... }
```

---

### Constant Naming

**Rule:** Use UPPER_SNAKE_CASE

```typescript
✅ const THEME_STORAGE_KEY = "blog-theme"
✅ const THEME_DEFAULT = "dark"

❌ const themeStorageKey = "blog-theme"
❌ const ThemeDefault = "dark"
```

---

## File Organization Principles

### 1. Proximity Principle

**Principle:** Put files as close as possible to where they're used

**Example:**
```
✅ components/article/code-block.tsx  # Only used in articles
✅ components/theme-toggle.tsx        # Used in multiple places, at root level

❌ components/code-block.tsx          # Should be under article/
```

---

### 2. Single Responsibility

**Principle:** Each file does one thing

**Example:**
```typescript
✅ posts.ts  # Only handles article logic
✅ theme.ts  # Only handles theme config

❌ utils.ts  # Too generic, unclear responsibility
```

---

### 3. Avoid Over-abstraction

**Principle:** Don't abstract for the sake of abstraction

**When to abstract:**
- Logic repeated in 3+ places
- Logic is complex and independent
- Needs separate testing

**When not to abstract:**
- Logic used only once
- The logic is trivial
- Abstraction reduces readability

---

### 4. Clear Dependencies

**Principle:** Dependencies flow in one direction

**Dependency hierarchy:**
```
app/ (pages)
    ↓
components/ (components)
    ↓
lib/ (utilities)
    ↓
config/ · content/ (configuration and content)
```

**Forbidden:**
- config depends on components
- lib depends on app
- Circular dependencies

---

## Future Expansion Considerations

### Possible New Directories

```
src/
├── hooks/        # Custom React Hooks
├── utils/        # General utility functions
├── styles/       # Shared style files
├── constants/    # Constant definitions
├── types/        # Shared TypeScript types
└── api/          # API-related logic
```

### When to Add Directories

**hooks/**
- When there are 3+ custom hooks
- When hook logic is complex and reusable

**utils/**
- For general-purpose helpers unrelated to business logic
- e.g., date formatting and string manipulation

**styles/**
- When there are shared CSS modules
- When more complex style organization is needed

**constants/**
- When there are many constant definitions
- When constants need to be grouped by category

**types/**
- When many files share the same types

**api/**
- When backend API integration is needed
- When API logic becomes complex

---

## Summary

### Core Principles

1. **Clarity > Completeness**
    - Structure should be self-evident
    - Don't chase perfect categorization

2. **Proximity > Centralization**
    - Place files closest to where they're used
    - Avoid over-abstraction

3. **Semantics > Form**
    - Naming should express intent
    - Structure should reflect functionality

4. **Simple > Complex**
    - Prefer simple solutions
    - Only add complexity when necessary

### Maintenance Recommendations

- Review the file organization regularly
- Consider abstraction when duplicate logic is found
- Consider splitting when directories become too large
- Keep the structure consistent

### When to Override Rules

Break a rule only when you can clearly answer these questions:
1. Why doesn't the existing structure work?
2. How does the new structure solve the problem?
3. What are the long-term maintenance costs of the new structure?
4. Is there a simpler alternative?
