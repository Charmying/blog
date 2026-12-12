import Image from "next/image";
import type { ProjectImage } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

type ProjectScreenshotProps = {
  image: ProjectImage;
  locale: Locale;
  sizes: string;
  preload?: boolean;
  decorative?: boolean;
  /**
   * Caps the screenshot's height. The screenshot then sizes from its width, so its box is reserved
   * before the image loads. Without a cap it fits inside the frame, which needs a fixed aspect ratio.
   */
  maxHeight?: `${number}rem`;
  className: string;
  imageClassName?: string;
};

export function ProjectScreenshot({ image, locale, sizes, preload = false, decorative = false, maxHeight, className, imageClassName }: ProjectScreenshotProps) {
  const src = image.src[locale];
  const sizing = maxHeight ? "h-auto w-full" : "h-auto max-h-full w-auto max-w-full";
  const imageClasses = `${sizing} rounded-lg border border-(--border) shadow-[0_8px_30px_var(--shadow)]`;

  return (
    <div className={`flex items-center justify-center rounded-2xl bg-(--card-bg) ${className}`}>
      <Image
        src={src}
        alt={decorative ? "" : image.alt[locale]}
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        style={maxHeight ? { maxWidth: `min(${src.width}px, ${maxHeight} * ${(src.width / src.height).toFixed(4)})` } : undefined}
        className={imageClassName ? `${imageClasses} ${imageClassName}` : imageClasses}
      />
    </div>
  );
}
