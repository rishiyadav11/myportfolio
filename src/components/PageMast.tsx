import type { ReactNode } from "react";
import { Container } from "./Container";
import { Breadcrumbs } from "./Breadcrumbs";
import { KineticText } from "./motion/KineticText";

type Props = {
  /** The giant word across the top, e.g. "Work". Decorative: the real heading is `title`. */
  word: string;
  /** Mono labels in the strip above the word, e.g. ["02", "Case studies", "18 projects"]. */
  meta: string[];
  crumbs: { name: string; path: string }[];
  title: ReactNode;
  intro?: ReactNode;
  /** Extra content on the right of the title on wide screens (buttons, a photo). */
  aside?: ReactNode;
  /** Sizes the giant word; longer words need a smaller vw. */
  wordClassName?: string;
};

/**
 * Masthead for inner pages, in the same language as the home hero: a mono status strip,
 * one edge-to-edge kinetic word, then the real h1 and intro on a 12-column grid.
 */
export function PageMast({ word, meta, crumbs, title, intro, aside, wordClassName = "text-[min(30vw,22rem)]" }: Props) {
  return (
    <header className="relative border-b-[1.5px] border-ink pb-12 md:pb-16">
      <Container className="pt-6 md:pt-8">
        <Breadcrumbs items={crumbs} />
        <div className="fade-in flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-y border-line py-2 font-mono text-[0.7rem] tracking-wide text-muted uppercase md:text-xs">
          {meta.map((m, i) => (
            <span key={m} className={i === 0 ? "text-accent-text" : undefined}>
              {i === 0 && <span aria-hidden="true" className="blink mr-2 inline-block size-1.5 rounded-full bg-accent align-middle" />}
              {m}
            </span>
          ))}
        </div>
      </Container>

      <div aria-hidden="true" className="px-3 pt-4 md:px-6">
        <KineticText lines={[word]} className="display-x text-ink select-none" lineClassName={`${wordClassName} whitespace-nowrap`} />
      </div>

      <Container className="mt-6 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
        <div className={aside ? "md:col-span-8" : "md:col-span-10"}>
          <h1 className="fade-in text-4xl md:text-6xl" style={{ "--d": "500ms" } as React.CSSProperties}>
            {title}
          </h1>
          {intro && (
            <div className="fade-in mt-5 max-w-2xl text-lg text-ink-2 md:text-xl" style={{ "--d": "650ms" } as React.CSSProperties}>
              {intro}
            </div>
          )}
        </div>
        {aside && (
          <div className="fade-in md:col-span-4 md:justify-self-end" style={{ "--d": "800ms" } as React.CSSProperties}>
            {aside}
          </div>
        )}
      </Container>
    </header>
  );
}
