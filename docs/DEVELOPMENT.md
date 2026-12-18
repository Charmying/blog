# Development Guide

**English** | [繁體中文](./DEVELOPMENT.zh-TW.md)

This document covers environment setup, development guidelines, and common tasks.

---

## Table of Contents

- [Environment Requirements](#environment-requirements)
- [Quick Start](#quick-start)
- [Development Workflow](#development-workflow)
- [Development Guidelines](#development-guidelines)
- [Common Tasks](#common-tasks)
- [Performance Optimization](#performance-optimization)

---

## Environment Requirements

### Required Tools

| Tool | Version | Description |
|------|---------|-------------|
| Node.js | >= 20.9.0 | JavaScript runtime |
| npm | >= 10.0.0 | Package manager |
| Git | >= 2.0.0 | Version control |

### Recommended Tools

| Tool | Purpose |
|------|---------|
| VS Code | Code editor |
| Chrome DevTools | Debugging and performance analysis |
| React DevTools | React component debugging |

---

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",             // ESLint
    "esbenp.prettier-vscode",             // Prettier
    "bradlc.vscode-tailwindcss",          // Tailwind CSS IntelliSense
    "unifiedjs.vscode-mdx",               // MDX syntax support
    "ms-vscode.vscode-typescript-next"    // TypeScript
  ]
}
```

---

## Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd blog
```

---

### 2. Install Dependencies

```bash
npm install
```

**Notes:**
- Requires Node.js 20.9.0 or later
- If the install fails, delete `node_modules` and run `npm install` again

---

### 3. Start the Development Server

```bash
npm run dev
```

**Development server features:**
- 🔥 Hot Module Replacement (HMR)
- ⚡ Fast Refresh
- 🔍 Detailed error messages
- 📊 Real-time compilation status

---

### 4. Verify the Setup

Open `http://localhost:3000` and check that:
- ✅ The page renders correctly
- ✅ Navigation works
- ✅ Language switching works
- ✅ Theme switching works
- ✅ The article list renders correctly

---

## Development Workflow

### Daily Workflow

```bash
# 1. Pull the latest changes
git pull origin master

# 2. Install new dependencies (if any)
npm install

# 3. Start the development server
npm run dev

# 4. Make your changes...

# 5. Check code quality
npm run lint

# 6. Make sure the build passes
npm run build

# 7. Commit changes
git add .
git commit -m "feat: add new feature"
git push
```

---

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server (port 3000) |
| `npm run build` | Build for production |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint checks |

---

### Git Workflow

**Branch strategy:**
```
master                # Always deployable
    ├─ feature/xxx    # New features
    ├─ fix/xxx        # Bug fixes
    └─ docs/xxx       # Documentation updates
```

**Development flow:**
```bash
# 1. Create a branch
git checkout -b feature/new-feature

# 2. Develop and commit
git add .
git commit -m "feat: add new feature"

# 3. Push the branch
git push origin feature/new-feature

# 4. Merge into master (locally or through a PR)
git checkout master
git merge feature/new-feature

# 5. Delete the branch
git branch -d feature/new-feature
```

---

## Development Guidelines

### Commit Message Convention

**Format:** `<type>: <description>`

**Type categories:**
- `feat` — New feature
- `fix` — Bug fix
- `content` — New or updated article
- `docs` — Documentation update
- `refactor` — Code refactoring
- `style` — Code formatting
- `chore` — Miscellaneous (dependency updates, config changes, etc.)

**Examples:**
```bash
✅ feat: add search
✅ fix: resolve mobile menu issue
✅ content: add binary search
✅ docs: update README
✅ refactor: simplify post parsing logic
✅ chore: update dependencies

❌ Update code
❌ Fix bug
❌ WIP
```

---

### Code Style

**TypeScript conventions:**
```typescript
// ✅ Use const/let, avoid var
const name = "Charmy";
let count = 0;

// ✅ Explicit type definitions
interface User {
    name: string;
    age: number;
}

// ✅ Use arrow functions
const greet = (name: string) => `Hello, ${name}`;

// ✅ Destructuring
const { title, date } = metadata;

// ✅ Optional chaining
const userName = user?.profile?.name;

// ❌ Avoid any
const data: any = await res.json();     // Bad
const data: User = await res.json();    // Good
```

---

**React conventions:**
```typescript
// ✅ Use function components
export function MyComponent() {
  return <div>Hello</div>;
}

// ✅ Use TypeScript for props
interface Props {
  title: string;
  count?: number;
}

export function MyComponent({ title, count = 0 }: Props) {
  return <div>{title}: {count}</div>;
}

// ✅ Default to Server Component
export function ServerComponent() {
  // Can use async/await directly
  return <div>Server Component</div>;
}

// ✅ Use a Client Component only when it needs interactivity
// ("use client" goes at the top of its own file)
"use client";

export function ClientComponent() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

---

**CSS conventions:**
```tsx
// ✅ Prefer Tailwind
<div className="flex items-center gap-4 p-4">

// ✅ Use CSS variables
<div className="text-(--secondary)">

// ✅ Responsive design
<div className="text-sm md:text-base lg:text-lg">

// ❌ Avoid inline styles (except for dynamic values)
<div style={{ color: "black" }}>     // Bad
<div className="text-foreground">    // Good
```

---

### File Organization Convention

**Component files:**
```typescript
// theme-toggle.tsx

"use client";

import { useState } from "react";

// 1. Type definitions
interface ThemeToggleProps {
  defaultTheme?: "light" | "dark";
}

// 2. Component implementation
export function ThemeToggle({ defaultTheme = "dark" }: ThemeToggleProps) {
  const [theme, setTheme] = useState(defaultTheme);

  // 3. Event handlers
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // 4. Render
  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
```

---

**Utility function files:**
```typescript
// posts.ts

// 1. Type definitions
export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
}

// 2. Constant definitions
const POSTS_DIR = "src/posts";

// 3. Helper functions (not exported)
function parseMetadata(content: string): PostMetadata {
  // ...
}

// 4. Public functions
export function getAllPosts(locale: string): PostMetadata[] {
  // ...
}

export function getPostBySlug(slug: string): PostMetadata {
  // ...
}
```

---

### Naming Conventions

**File naming:**
```
✅ theme-toggle.tsx
✅ main-nav.tsx
✅ search-modal.tsx

❌ ThemeToggle.tsx
❌ mainNav.tsx
❌ SearchModal.tsx
```

**Component naming:**
```typescript
✅ export function ThemeToggle() { }
✅ export function MainNav() { }

❌ export function themeToggle() { }
❌ export function main_nav() { }
```

**Variable naming:**
```typescript
✅ const userName = "Charmy";
✅ const postList = [];
✅ const isLoading = false;

❌ const user_name = "Charmy";
❌ const PostList = [];
❌ const loading = false;    // Booleans should start with is/has
```

**Constant naming:**
```typescript
✅ const THEME_STORAGE_KEY = "blog-theme";
✅ const MAX_POSTS_PER_PAGE = 10;

❌ const themeStorageKey = "blog-theme";
❌ const maxPostsPerPage = 10;
```

---

## Common Tasks

### Adding Articles

**1. Create the MDX file**

Create a new file in `src/posts/[locale]/`:

```bash
# Traditional Chinese article
src/posts/zh-TW/my-new-article.mdx

# English article
src/posts/en/my-new-article.mdx
```

**2. Write the article**

````mdx
export const metadata = {
  title: "My New Article",
  date: "2026-03-01",
  excerpt: "This is the article excerpt",
  tags: ["Frontend", "JavaScript"], // 1 to 3 tags from src/config/tags.ts
};

# Article Title

This is the article content...

## Subheading

More content...

```typescript
const example = "code example";
```

## Architecture Diagram

Use Mermaid syntax to embed diagrams:

```mermaid
graph LR
    Client --> Server
    Server --> Database
```
````

**3. Check the article**

- Start the development server
- Open `/articles`
- Confirm the article appears in the list
- Open the article and check that it renders correctly

---

### Adding Translations

**1. Add the keys to both translation files**

```json
// messages/zh-TW.json
{
  "NewFeature": {
    "title": "新功能標題",
    "description": "新功能描述"
  }
}

// messages/en.json
{
  "NewFeature": {
    "title": "New Feature Title",
    "description": "New feature description"
  }
}
```

**2. Use them in components**

```typescript
// page.tsx (Server Component)
import { getTranslations } from 'next-intl/server';

export default async function Page() {
  const t = await getTranslations('NewFeature');

  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  );
}

// client-component.tsx (Client Component)
"use client";

import { useTranslations } from 'next-intl';

export function ClientComponent() {
  const t = useTranslations('NewFeature');

  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  );
}
```

---

### Adding Pages

**1. Create the page file**

```bash
# Create the page under the (site) group
src/app/[locale]/(site)/new-page/page.tsx
```

**2. Implement the page component**

```typescript
import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function NewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('NewPage');

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold">{t('title')}</h1>
      <p className="mt-4 text-(--secondary)">{t('description')}</p>
    </div>
  );
}

// Metadata
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'NewPage' });

  return {
    title: t('title'),
    description: t('description'),
  };
}
```

**3. Add to navigation (if needed)**

Main pages go in `navItems` (header). Secondary pages go in `footerNavItems` (site footer). Both read their labels from the `Nav` namespace.

```typescript
// src/config/site.ts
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
    { href: "/new-page", labelKey: "newPage" },    // New
  ],
} as const;
```

---

### Adding Components

**1. Create the component file**

```bash
# Put it in the right directory
src/components/my-component.tsx
```

**2. Implement the component**

```typescript
// Add "use client" only if the component needs interactivity
"use client";

import { useState } from "react";

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="p-4">
      <h2>{title}</h2>
      <button onClick={() => setIsActive(!isActive)}>
        {isActive ? "Active" : "Inactive"}
      </button>
    </div>
  );
}
```

**3. Use it in a page**

```typescript
import { MyComponent } from "@/components/my-component";

export default function Page() {
  return (
    <div>
      <MyComponent title="Hello" />
    </div>
  );
}
```

---

### Modifying Styles

**1. Global styles**

Edit `src/app/globals.css`:

```css
/* Add CSS variables */
:root {
  --my-color: #ff0000;
}

[data-theme="light"] {
  --my-color: #00ff00;
}

/* Add global styles */
.my-custom-class {
  color: var(--my-color);
}
```

**2. Tailwind configuration**

Edit the `@theme` block in `src/app/globals.css`:

```css
@theme {
  /* Add custom breakpoint */
  --breakpoint-3xl: 120rem;

  /* Add custom container */
  --container-8xl: 100rem;
}
```

**3. Component styles**

Prefer Tailwind classes, and use CSS variables when needed:

```tsx
<div className="p-4 bg-(--card-bg) border border-(--border)">
  <h2 className="text-2xl font-bold text-foreground">Title</h2>
  <p className="text-(--secondary)">Description</p>
</div>
```

---

## Performance Optimization

### During Development

**1. Fast Refresh**
- Component edits show up immediately
- Component state is preserved
- No full page reload

**2. Let React Compiler handle memoization**
```typescript
// ✅ Write plain components; React Compiler memoizes them at build time
export function PostList({ posts }: { posts: Post[] }) {
  return <ul>{posts.map((post) => <li key={post.slug}>{post.title}</li>)}</ul>;
}

// ❌ No need for manual React.memo, useMemo or useCallback
const handleClick = useCallback(() => setOpen(true), []);
```

**3. Optimize imports**
```typescript
// ❌ Import the whole package
import _ from 'lodash';

// ✅ Import only the function you need
import debounce from 'lodash/debounce';

// ✅ Load heavy components on demand
const HeavyChart = dynamic(() => import('./heavy-chart'));
```

---

### Production Optimization

**1. Image optimization**
```typescript
// ✅ Use the Next.js Image component
import Image from 'next/image';

<Image
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  preload   // Above-the-fold images
/>
```

**2. Font optimization**
```css
/* System fonts only, so there are no web fonts to download */
font-family: var(--font-sans);
```

**3. Code splitting**
```typescript
// Dynamically load non-critical components
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./heavy-component'), {
  loading: () => <p>Loading...</p>,
});
```

---

### Performance Monitoring

**1. Use Chrome DevTools**
- Lighthouse — Overall performance score
- Performance — Runtime performance analysis
- Network — Network request analysis

**2. Next.js bundle analyzer**
```bash
# Inspect the bundles in an interactive UI (Turbopack only)
npx next experimental-analyze
```

**3. Key metrics**
- FCP (First Contentful Paint)
- LCP (Largest Contentful Paint)
- CLS (Cumulative Layout Shift)
- INP (Interaction to Next Paint)

---

## Summary

### Development Checklist

**Before you start:**
- ✅ Check the Node.js version
- ✅ Install dependencies
- ✅ Start the development server
- ✅ Confirm everything works

**During development:**
- ✅ Follow naming conventions
- ✅ Follow code style
- ✅ Write clear commit messages
- ✅ Run lint regularly

**Before committing:**
- ✅ Run `npm run lint`
- ✅ Run `npm run build`
- ✅ Test core features
- ✅ Check the console for errors

---

### Further Reading

**Official docs:**
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

**Project documentation:**
- [README](../README.md)
- [Architecture Guide](./STRUCTURE.md)
- [Dependencies Reference](./DEPENDENCIES.md)
