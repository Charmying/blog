# Dependencies Reference

**English** | [繁體中文](./DEPENDENCIES.zh-TW.md)

This document explains every npm package the project uses: what it's for, why it was chosen, and the alternatives.

---

## Table of Contents

- [Core Dependencies](#core-dependencies)
- [Content Processing](#content-processing)
- [Image Processing](#image-processing)
- [Internationalization](#internationalization)
- [Analytics](#analytics)
- [Development Tools](#development-tools)
- [Styling Tools](#styling-tools)
- [Dependency Graph](#dependency-graph)

---

## Core Dependencies

### Next.js

| Item | Content |
|------|---------|
| **Package** | `next` |
| **Version** | `16.1.6` |
| **Purpose** | React framework providing SSR, SSG, routing, etc. |
| **Why Chosen** | • Industry-standard React framework<br>• Excellent performance and SEO<br>• App Router provides better DX<br>• Built-in image optimization, font optimization, etc. |
| **Alternatives** | • Remix — More modern but smaller ecosystem<br>• Gatsby — Good for static sites but heavier<br>• Vite + React Router — Lighter but requires manual SSR setup |
| **Core Features** | • App Router routing system<br>• Server Components<br>• Static generation and server rendering<br>• Automatic code splitting |

---

### React

| Item | Content |
|------|---------|
| **Package** | `react`, `react-dom` |
| **Version** | `19.2.3` |
| **Purpose** | UI library for building user interfaces |
| **Why Chosen** | • Most mature UI library<br>• Vast ecosystem<br>• Works with React Compiler for automatic memoization<br>• Server Components improve performance |
| **Alternatives** | • Vue — Simpler but smaller ecosystem<br>• Svelte — Lighter but smaller community<br>• Solid — Better performance but immature ecosystem |
| **Core Features** | • Component-based development<br>• Virtual DOM<br>• Hooks<br>• Server Components |

---

## Content Processing

### next-mdx-remote

| Item | Content |
|------|---------|
| **Package** | `next-mdx-remote` |
| **Version** | `^6.0.0` |
| **Purpose** | Render MDX content in Next.js |
| **Why Chosen** | • Supports Server Components<br>• Customizable MDX components<br>• Excellent performance (server-side compilation)<br>• Great Next.js integration |
| **Alternatives** | • @next/mdx — Requires next.config setup, less flexible<br>• mdx-bundler — Powerful but complex setup<br>• contentlayer — No longer maintained |
| **Use Cases** | • Blog article rendering<br>• Embedding React components in MDX<br>• Custom code block styling |

---

### remark-gfm

| Item | Content |
|------|---------|
| **Package** | `remark-gfm` |
| **Version** | `^4.0.1` |
| **Purpose** | Support GitHub Flavored Markdown |
| **Why Chosen** | • Supports tables, task lists, strikethrough, etc.<br>• GitHub standard syntax<br>• Lightweight and stable |
| **Alternatives** | • None; this is the standard GFM implementation |
| **Supported Features** | • Tables<br>• Task lists<br>• Strikethrough<br>• Autolinks |

---

### rehype-slug

| Item | Content |
|------|---------|
| **Package** | `rehype-slug` |
| **Version** | `^6.0.0` |
| **Purpose** | Automatically add IDs to headings |
| **Why Chosen** | • Supports anchor links<br>• Improves article navigation<br>• Lightweight with no side effects |
| **Alternatives** | • Adding IDs by hand — High maintenance cost |
| **Use Cases** | • Internal article links<br>• Table of contents navigation<br>• Sharing specific sections |

---

### rehype-autolink-headings

| Item | Content |
|------|---------|
| **Package** | `rehype-autolink-headings` |
| **Version** | `^7.1.0` |
| **Purpose** | Add clickable links to headings |
| **Why Chosen** | • Improves user experience<br>• Easy to share specific sections<br>• Customizable link styling |
| **Alternatives** | • Manual implementation — High maintenance cost |
| **Use Cases** | • Link directly to a section<br>• Share specific article sections |

---

### highlight.js

| Item | Content |
|------|---------|
| **Package** | `highlight.js` |
| **Version** | `^11.11.1` |
| **Purpose** | Code syntax highlighting |
| **Why Chosen** | • Supports 200+ languages<br>• No runtime compilation needed<br>• Customizable themes<br>• Lightweight with good performance |
| **Alternatives** | • Prism.js — Similar features but requires manual language loading<br>• Shiki — More beautiful but larger bundle size<br>• react-syntax-highlighter — React wrapper for Prism/highlight.js |
| **Use Cases** | • Code blocks in articles<br>• Dark/light theme support<br>• Custom syntax highlighting colors |

---

### mermaid

| Item | Content |
|------|---------|
| **Package** | `mermaid` |
| **Version** | `^11.13.0` |
| **Purpose** | Render Mermaid diagram syntax into SVG in the browser |
| **Why Chosen** | • Official Mermaid library, most complete dialect support<br>• Client-side SVG rendering, no build-time dependencies<br>• Built-in theme system (default / dark)<br>• Actively maintained with a large community |
| **Alternatives** | • rehype-mermaid — Server-side rendering but requires Playwright/Puppeteer<br>• mermaid-js/mermaid-live-editor — Online tool only, not embeddable |
| **Use Cases** | • Flowcharts, sequence diagrams, class diagrams in articles<br>• Automatic light/dark theme switching<br>• Graceful error fallback |

---

### remark-math and rehype-katex

| Item | Content |
|------|---------|
| **Package** | `remark-math`, `rehype-katex` |
| **Version** | `^6.0.0`, `^7.0.1` |
| **Purpose** | Render LaTeX math in articles |
| **Why Chosen** | • `remark-math` parses `$...$` and `$$...$$`, and `rehype-katex` renders them with KaTeX<br>• Formulas are rendered on the server, so they need no client-side JavaScript<br>• KaTeX is faster and lighter than MathJax |
| **Alternatives** | • MathJax — Broader LaTeX coverage, but heavier and slower |
| **Use Cases** | • Time complexity and formulas in algorithm articles<br>• The KaTeX stylesheet is imported in `src/app/root-document.tsx` |

---

## Image Processing

### sharp

| Item | Content |
|------|---------|
| **Package** | `sharp` |
| **Version** | `^0.34.5` |
| **Purpose** | Render the share images for project pages |
| **Why Chosen** | • Resizes screenshots, rounds their corners, adds a shadow, and encodes the result as JPEG<br>• Next.js already uses it for image optimization<br>• Runs only at build time and adds nothing to the client bundle |
| **Alternatives** | • `next/og` (`ImageResponse`) — Outputs PNG only, which is much larger for screenshots |
| **Use Cases** | • 1200×630 share images served from `/og/projects/[locale]/[image]` |

---

## Internationalization

### next-intl

| Item | Content |
|------|---------|
| **Package** | `next-intl` |
| **Version** | `^4.8.3` |
| **Purpose** | Next.js internationalization solution |
| **Why Chosen** | • Designed specifically for App Router<br>• Supports Server Components<br>• Type-safe translation keys<br>• Clean API<br>• Excellent performance |
| **Alternatives** | • next-i18next — Designed for Pages Router, not suitable for App Router<br>• react-intl — Powerful, but more complex<br>• i18next — General-purpose, but needs more setup |
| **Core Features** | • Route-level language switching<br>• Server/Client Component support<br>• Date and number formatting<br>• Plural form handling |

---

## Analytics

### @vercel/analytics

| Item | Content |
|------|---------|
| **Package** | `@vercel/analytics` |
| **Version** | `^2.0.1` |
| **Purpose** | Cookieless page view statistics through Vercel Web Analytics |
| **Why Chosen** | • Zero-config on Vercel, one component in the root layout<br>• No cookies, so no consent banner needed<br>• Dashboard for quick checks on top pages, referrers, and countries |
| **Alternatives** | • Google Analytics 4 — Longer history but cookie-based<br>• Plausible / Umami — Privacy-friendly but need a paid plan or self-hosting<br>• Cloudflare Web Analytics — Free but shorter history |
| **Limitations** | • Hobby plan keeps only 1 month of data, capped at 50,000 events per month<br>• Long-term trends are covered by GA4 |

---

### @next/third-parties

| Item | Content |
|------|---------|
| **Package** | `@next/third-parties` |
| **Version** | `16.1.6` (keep in sync with `next`) |
| **Purpose** | Official Next.js component for loading Google Analytics 4 |
| **Why Chosen** | • Maintained by the Next.js team<br>• Tracks client-side route changes automatically<br>• Standard reports are not affected by the data retention setting, so daily / weekly / monthly / yearly history stays available<br>• Script loads after the page becomes interactive, limiting performance impact |
| **Alternatives** | • Manual `next/script` with the gtag snippet — More boilerplate<br>• Google Tag Manager — More flexible but heavier setup |
| **Configuration** | • Set `NEXT_PUBLIC_GA_ID` (Measurement ID, `G-XXXXXXXXXX`) in Vercel environment variables, Production only<br>• Nothing is loaded when the variable is unset<br>• `src/config/analytics.ts` sets the consent mode defaults: no advertising data anywhere, and no analytics cookies in the EEA, the UK, or Switzerland, so no consent banner is needed there |

---

## Development Tools

### TypeScript

| Item | Content |
|------|---------|
| **Package** | `typescript` |
| **Version** | `^5` |
| **Purpose** | Typed superset of JavaScript |
| **Why Chosen** | • Type safety<br>• Better DX (autocomplete, refactoring)<br>• Reduces runtime errors<br>• Industry standard |
| **Alternatives** | • JavaScript — No type checking<br>• Flow — Smaller community |
| **Key Settings** | • `strict: true` — Enable strict mode<br>• `paths` — Path aliases (`@/*`)<br>• `jsx: "react-jsx"` — New JSX transform |

---

### ESLint

| Item | Content |
|------|---------|
| **Package** | `eslint`, `eslint-config-next` |
| **Version** | `^9`, `16.1.6` |
| **Purpose** | JavaScript/TypeScript code linting |
| **Why Chosen** | • Unified code style<br>• Early detection of potential issues<br>• Next.js official config<br>• TypeScript support |
| **Alternatives** | • Biome — Faster, but with a smaller ecosystem<br>• TSLint — Deprecated |
| **Key Settings** | • Uses the official Next.js config<br>• TypeScript support<br>• Custom ignore rules |

---

### babel-plugin-react-compiler

| Item | Content |
|------|---------|
| **Package** | `babel-plugin-react-compiler` |
| **Version** | `1.0.0` |
| **Purpose** | React Compiler, which memoizes components automatically |
| **Why Chosen** | • Automatic memoization<br>• Reduces unnecessary re-renders<br>• No manual optimization needed<br>• Official React tool |
| **Alternatives** | • Manual useMemo/useCallback — High maintenance cost<br>• Not using it — Worse performance |
| **Performance Gains** | • Fewer re-renders without hand-written memoization<br>• Better runtime performance |

---

## Styling Tools

### Tailwind CSS

| Item | Content |
|------|---------|
| **Package** | `tailwindcss`, `@tailwindcss/postcss` |
| **Version** | `^4` |
| **Purpose** | Utility-first CSS framework |
| **Why Chosen** | • Rapid development<br>• Consistent design system<br>• Excellent tree-shaking<br>• v4 significantly improved performance<br>• Integrates with CSS variables |
| **Alternatives** | • CSS Modules — More traditional, but slower to develop with<br>• styled-components — Runtime overhead<br>• UnoCSS — Faster, but with a smaller ecosystem |
| **v4 Features** | • `@theme` syntax<br>• Faster compilation<br>• Better CSS variable support<br>• Simplified configuration |

---

### PostCSS

| Item | Content |
|------|---------|
| **Package** | `@tailwindcss/postcss` |
| **Version** | `^4` |
| **Purpose** | CSS processing tool |
| **Why Chosen** | • Required for Tailwind CSS<br>• Supports CSS transformations<br>• Great Next.js integration |
| **Alternatives** | • None, required for Tailwind |
| **Features** | • Process Tailwind directives<br>• CSS optimization<br>• Browser compatibility handling |

---

## Type Definitions

### @types Packages

| Package | Purpose |
|---------|---------|
| `@types/node` | Node.js API type definitions |
| `@types/react` | React type definitions |
| `@types/react-dom` | React DOM type definitions |

**Why needed:**
- Provide TypeScript type support
- Improve development experience
- Type checking and autocomplete

---

## Dependency Graph

### Core Dependency Chain

```
Next.js
    ├─ React
    │   └─ react-dom
    ├─ next-intl (i18n)
    ├─ @vercel/analytics (Vercel Web Analytics)
    ├─ @next/third-parties (Google Analytics 4)
    ├─ sharp (Project share images)
    └─ next-mdx-remote (MDX)
        ├─ remark-gfm (Markdown extensions)
        ├─ remark-math + rehype-katex (Math formulas)
        ├─ rehype-slug (Heading IDs)
        ├─ rehype-autolink-headings (Heading links)
        ├─ highlight.js (Code syntax highlighting)
        └─ mermaid (Diagram rendering)
```

### Development Toolchain

```
TypeScript
    ├─ @types/node
    ├─ @types/react
    └─ @types/react-dom

ESLint
    └─ eslint-config-next

Tailwind CSS
    └─ @tailwindcss/postcss
```

---

## Package Selection Principles

### 1. Prefer Official Solutions

**Principle:** Prioritize framework-recommended packages

**Examples:**
- ✅ next-intl (listed in the Next.js internationalization docs)
- ✅ eslint-config-next (Next.js official config)

**Rationale:**
- Better integration
- More timely updates
- Better documentation support

---

### 2. Evaluate Maintenance Status

**Principle:** Choose actively maintained packages

**Evaluation metrics:**
- Date of the latest release
- Issue response speed
- Community activity
- Download count

**Examples:**
- ✅ highlight.js (actively maintained)
- ❌ Deprecated packages

---

### 3. Consider Bundle Size

**Principle:** When features are similar, choose lighter solutions

**Examples:**
- ✅ next-intl (lightweight, designed for Next.js)
- ❌ i18next (powerful but heavier)

**Tools:**
- [Bundlephobia](https://bundlephobia.com/) — Check package size
- Next.js Bundle Analyzer — Analyze bundle

---

### 4. Type Safety First

**Principle:** Prefer packages with TypeScript support

**Examples:**
- ✅ next-intl (complete TypeScript support)
- ✅ next-mdx-remote (complete type definitions)

**Benefits:**
- Better development experience
- Fewer runtime errors
- Easier refactoring

---

### 5. Avoid Over-dependency

**Principle:** Only introduce new packages when necessary

**Evaluation questions:**
1. Is this feature necessary?
2. Can it be implemented with existing packages?
3. Can we implement it ourselves (if cost is reasonable)?
4. What are the long-term maintenance costs?

**Examples:**
- ✅ highlight.js (syntax highlighting is complex, worth introducing)
- ❌ lodash (most features can be implemented with native JS)

---

## Package Update Strategy

### Version Management

**Semantic versioning:** `major.minor.patch`

```json
{
  "next": "16.1.6",             // Fixed version
  "react": "19.2.3",            // Fixed version
  "next-intl": "^4.8.3",        // Allow minor updates
  "highlight.js": "^11.11.1"    // Allow minor updates
}
```

**Strategy:**
- **Core frameworks** (Next.js, React) — Pinned versions, updated manually
- **Tool packages** — Allow minor updates (`^`)
- **Dev tools** — Allow minor updates (`^`)

---

### Update Frequency

**Monthly check:**
- Security updates
- Important bug fixes

**Quarterly updates:**
- Minor version updates
- New feature evaluation

**Annual evaluation:**
- Major version updates
- Package replacement evaluation

---

### Update Process

1. **Check for updates**
    ```bash
    npm outdated
    ```

2. **Read the changelog**
    - Understand changes
    - Assess the impact

3. **Test the update**
    ```bash
    npm update [package]
    npm run build
    npm run dev
    ```

4. **Verify functionality**
    - Manually test core features
    - Check console errors
    - Confirm the build succeeds

5. **Commit changes**
    ```bash
    git commit -m "chore: update dependencies"
    ```

---

## Future Packages to Consider

### Testing Tools

| Package | Purpose | When to Introduce |
|---------|---------|-------------------|
| Vitest | Unit testing | When complex logic needs testing |
| Playwright | E2E testing | When user flows need testing |
| Testing Library | Component testing | When React components need testing |

---

### Performance Monitoring

| Package | Purpose | When to Introduce |
|---------|---------|-------------------|
| @vercel/speed-insights | Performance monitoring | When website performance monitoring is needed |

---

### Content Management

| Package | Purpose | When to Introduce |
|---------|---------|-------------------|
| Content Collections | Typed content collections | When content becomes complex |
| gray-matter | Frontmatter parsing | When more complex metadata is needed |

---

## Package Removal Considerations

### When to Remove Packages

1. **No longer used**
    - Feature removed
    - Replaced by other packages

2. **Maintenance issues**
    - Unmaintained for a long time
    - Security issues
    - Incompatible with new versions

3. **Performance concerns**
    - Bundle size too large
    - Lighter alternatives available

4. **Over-dependency**
    - Simple enough to implement ourselves
    - Only a small part of it is used

---

### Removal Process

1. **Evaluate impact**
    - Find everywhere it is used
    - Evaluate alternatives

2. **Replace it**
    - Implement the feature ourselves
    - Or switch to another package

3. **Test**
    - Make sure everything still works
    - Confirm the build succeeds

4. **Remove the package**
    ```bash
    npm uninstall [package]
    ```

---

## Summary

### Dependency Management Principles

1. **Keep It Minimal**
    - Only introduce necessary packages
    - Avoid packages with duplicate functionality

2. **Quality First**
    - Choose well-maintained packages
    - Prefer official solutions

3. **Performance**
    - Pay attention to bundle size
    - Evaluate runtime overhead

4. **Long-term Maintenance**
    - Consider update costs
    - Evaluate community activity

### Regular Review

- Monthly security update checks
- Quarterly package status evaluation
- Annual technology stack re-evaluation

### Documentation Maintenance

- Update this document when adding packages
- Record selection rationale
- Record alternatives
- Record use cases
