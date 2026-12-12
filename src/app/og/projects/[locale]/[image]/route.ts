import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { projects } from "@/content/projects";
import { routing } from "@/i18n/routing";
import { getProjectShareImageFileName, PROJECT_SHARE_IMAGE } from "@/lib/project-share-image";

export const dynamic = "force-static";
export const dynamicParams = false;

/** The light theme's `--card-bg`, the same backdrop the project pages put behind screenshots. */
const BACKDROP = "#f5f5f7";
const MAX_SCREENSHOT = { width: 1040, height: 510 };
const CORNER_RADIUS = 12;
const SHADOW = { offsetY: 10, blur: 16, opacity: 0.18 };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, image: getProjectShareImageFileName(project.slug) })),
  );
}

/** Centers the screenshot on the backdrop with rounded corners and a soft shadow, like the cover on the page. */
async function renderShareImage(screenshot: Buffer): Promise<Buffer> {
  const { width, height } = PROJECT_SHARE_IMAGE;
  const { data, info } = await sharp(screenshot)
    .resize({ ...MAX_SCREENSHOT, fit: "inside", withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const left = Math.round((width - info.width) / 2);
  const top = Math.round((height - info.height) / 2);
  const cornerMask = Buffer.from(
    `<svg width="${info.width}" height="${info.height}"><rect width="100%" height="100%" rx="${CORNER_RADIUS}"/></svg>`,
  );
  const rounded = await sharp(data, { raw: info }).composite([{ input: cornerMask, blend: "dest-in" }]).png().toBuffer();
  const shadow = Buffer.from(
    `<svg width="${width}" height="${height}">
      <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${SHADOW.blur}"/></filter>
      <rect x="${left}" y="${top + SHADOW.offsetY}" width="${info.width}" height="${info.height}" rx="${CORNER_RADIUS}" fill-opacity="${SHADOW.opacity}" filter="url(#shadow)"/>
    </svg>`,
  );

  return sharp({ create: { width, height, channels: 3, background: BACKDROP } })
    .composite([{ input: shadow }, { input: rounded, left, top }])
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string; image: string }> }) {
  const { locale, image } = await params;
  const project = projects.find((candidate) => getProjectShareImageFileName(candidate.slug) === image);

  if (!project) {
    return new Response(null, { status: 404 });
  }

  // Every project keeps its cover as cover.webp in each locale folder.
  const cover = await readFile(path.join(process.cwd(), "src/assets/projects", project.slug, locale, "cover.webp"));
  const body = await renderShareImage(cover);

  return new Response(new Uint8Array(body), { headers: { "Content-Type": PROJECT_SHARE_IMAGE.type } });
}
