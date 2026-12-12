import type { Locale } from "@/i18n/routing";

/**
 * Link previews on social platforms and chat apps. Screenshots are stored as WebP, but several
 * crawlers still skip WebP, so the previews are rendered as JPEG instead.
 */
export const PROJECT_SHARE_IMAGE = { width: 1200, height: 630, type: "image/jpeg" } as const;

export function getProjectShareImageFileName(slug: string): string {
  return `${slug}.jpg`;
}

/** Served by `src/app/og/projects/[locale]/[image]/route.ts`. The file extension keeps the path out of the locale proxy. */
export function getProjectShareImagePath(locale: Locale, slug: string): string {
  return `/og/projects/${locale}/${getProjectShareImageFileName(slug)}`;
}
