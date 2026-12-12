import { Link } from "@/i18n/navigation";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/routing";
import { ProjectScreenshot } from "@/components/projects/project-screenshot";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale; }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block no-underline">
      <ProjectScreenshot
        image={project.cover}
        locale={locale}
        sizes="(min-width: 48rem) 27rem, 100vw"
        decorative
        className="aspect-16/10 p-6 xs:p-8"
        imageClassName="transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <h3 className="mt-5 text-xl font-semibold tracking-[-0.015em]">{project.name[locale]}</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed">{project.tagline[locale]}</p>
    </Link>
  );
}
