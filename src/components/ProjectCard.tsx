import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectProof } from "./ProjectProof";
import { ScreenshotFrame } from "./ScreenshotFrame";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const meta = [project.industry, project.city, project.year].filter(Boolean).join(" / ");
  return (
    <article className="group relative flex flex-col">
      <ScreenshotFrame
        src={project.screenshots.desktop}
        alt={project.screenshots.desktopAlt}
        priority={priority}
        className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[0.985]"
      />
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl md:text-3xl">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
              {project.client}
            </Link>
          </h3>
          <p className="mt-3 text-xs font-semibold text-muted uppercase">{meta}</p>
          <p className="mt-2 text-ink-2">{project.summary}</p>
          <ProjectProof metrics={project.metrics} testimonial={project.testimonial} />
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="size-10 shrink-0 rounded-full bg-surface p-2.5 text-ink transition-colors group-hover:bg-accent group-hover:text-accent-ink"
        />
      </div>
    </article>
  );
}
