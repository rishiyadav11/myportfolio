import type { Project } from "@/content/projects";

/**
 * Compact outcomes for project cards: up to three metrics and a short client quote.
 * Renders nothing when a project has neither, so cards never show placeholders.
 */
export function ProjectProof({ metrics = [], testimonial }: Pick<Project, "metrics" | "testimonial">) {
  if (metrics.length === 0 && !testimonial) return null;
  return (
    <div className="mt-5 max-w-xl space-y-4">
      {metrics.length > 0 && (
        <dl className="flex flex-wrap gap-x-8 gap-y-3">
          {metrics.slice(0, 3).map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{m.label}</dt>
              <dd className="font-display text-2xl leading-tight font-semibold text-ink tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {testimonial && (
        <figure className="rounded-2xl bg-surface p-5">
          <blockquote className="text-ink-2">
            <p>&ldquo;{testimonial.quote}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-1 text-sm text-muted">
            {testimonial.author}
            {testimonial.role && `, ${testimonial.role}`}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
