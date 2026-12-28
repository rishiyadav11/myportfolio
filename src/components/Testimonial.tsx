import type { ProjectTestimonial } from "@/content/projects";

/** A real client quote. Only render when the quote is confirmed (see projects.ts). */
export function Testimonial({ quote, author, role, className = "" }: ProjectTestimonial & { className?: string }) {
  return (
    <figure className={`rounded-[clamp(20px,2.4vw,40px)] bg-surface p-6 md:p-12 ${className}`}>
      <blockquote className="font-display text-2xl leading-[1.1] font-semibold text-ink md:text-5xl">
        <p>&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 text-[0.9375rem] text-ink-2">
        <span className="font-semibold text-ink">{author}</span>
        {role && <span className="text-muted">, {role}</span>}
      </figcaption>
    </figure>
  );
}
