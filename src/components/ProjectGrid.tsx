"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Industry, Project } from "@/content/projects";
import { ProjectProof } from "./ProjectProof";

export type GridProject = Pick<
  Project,
  "slug" | "client" | "industry" | "city" | "year" | "url" | "summary" | "screenshots" | "metrics" | "testimonial"
>;

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

/** One full-width card, then two rows of pairs, repeating. A card left alone at the end also goes wide. */
const isWide = (i: number, total: number) => i % 5 === 0 || (i === total - 1 && i % 5 % 2 === 1);

/**
 * /work index: industry filter + large screenshot cards.
 * Every project is rendered in the server HTML; the filter only toggles the `hidden` attribute.
 */
export function ProjectGrid({ projects, industries }: { projects: GridProject[]; industries: Industry[] }) {
  const [filter, setFilter] = useState<Industry | "All">("All");
  const visible = useMemo(
    () => projects.filter((p) => filter === "All" || p.industry === filter),
    [projects, filter],
  );

  const chips: { value: Industry | "All"; count: number }[] = [
    { value: "All", count: projects.length },
    ...industries
      .map((i) => ({ value: i, count: projects.filter((p) => p.industry === i).length }))
      .filter((c) => c.count > 0),
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <div role="group" aria-label="Filter case studies by industry" className="flex flex-wrap gap-1.5">
          {chips.map((c) => {
            const on = c.value === filter;
            return (
              <button
                key={c.value}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c.value)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[0.9375rem] font-semibold transition-colors duration-200 ${
                  on ? "bg-accent text-accent-ink" : "bg-surface text-ink hover:bg-surface-2"
                }`}
              >
                {c.value}
                <span className={`text-xs tabular-nums ${on ? "" : "text-muted"}`}>{c.count}</span>
              </button>
            );
          })}
        </div>
        <p className="eyebrow" aria-live="polite">
          {filter === "All"
            ? `${visible.length} case studies`
            : `${visible.length} of ${projects.length} case studies · ${filter}`}
        </p>
      </div>

      <ol className="mt-8 grid gap-x-(--edge) gap-y-14 md:mt-12 md:grid-cols-2 md:gap-y-24">
        {projects.map((p) => {
          const i = visible.indexOf(p);
          const wide = isWide(i, visible.length);
          const meta = [p.industry, p.city, p.year].filter(Boolean).join(" / ");
          return (
            <li key={p.slug} hidden={i < 0} className={wide ? "md:col-span-2" : undefined}>
              <article className="group relative">
                <div
                  className={`relative aspect-[1440/900] overflow-hidden rounded-[clamp(20px,2.4vw,40px)] bg-surface-2 outline-offset-4 outline-(--focus) group-has-[h2_a:focus-visible]:outline-2 ${
                    wide ? "md:aspect-[2/1]" : ""
                  }`}
                >
                  <Image
                    src={p.screenshots.desktop}
                    alt={p.screenshots.desktopAlt}
                    fill
                    priority={projects[0] === p}
                    sizes={wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                    className="object-cover object-top transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                  {/* Rises on hover or focus; always shown where there is no hover. */}
                  <span className="absolute inset-x-0 bottom-3 flex justify-center transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-has-[h2_a:focus-visible]:translate-y-0 md:bottom-6 pointer-fine:translate-y-[200%]">
                    <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.9375rem] font-semibold text-accent-ink">
                      Read case study
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </span>
                  </span>
                </div>

                <div className={`mt-5 grid gap-x-10 gap-y-4 md:mt-6 ${wide ? "lg:grid-cols-12 lg:items-end" : ""}`}>
                  <div className={wide ? "lg:col-span-8" : undefined}>
                    <p className="mb-2 text-xs font-semibold text-muted uppercase">
                      <span aria-hidden="true" className="mr-3 text-ink tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {meta}
                    </p>
                    <h2
                      className={wide ? "text-[clamp(2rem,6vw,6.5rem)]" : "text-[clamp(2rem,3.3vw,3.5rem)]"}
                    >
                      <Link
                        href={`/work/${p.slug}`}
                        className="no-underline after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {p.client}
                      </Link>
                    </h2>
                  </div>
                  <div className={wide ? "lg:col-span-4" : undefined}>
                    <p className="max-w-xl leading-snug text-ink-2">{p.summary}</p>
                    <ProjectProof metrics={p.metrics} testimonial={p.testimonial} />
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 mt-2 inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-semibold text-ink no-underline"
                      >
                        <span className="link-draw">{host(p.url)}</span>
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                        <span className="sr-only">(live site, opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
