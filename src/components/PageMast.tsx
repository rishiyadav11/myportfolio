import type { ReactNode } from "react";
import { Container } from "./Container";
import { Breadcrumbs } from "./Breadcrumbs";

type Props = {
  /** Short facts in small capitals, bottom left, e.g. ["Index", "18 projects"]. */
  meta: string[];
  crumbs: { name: string; path: string }[];
  title: ReactNode;
  intro?: ReactNode;
};

/** Masthead for inner pages: a page-wide h1, then a quiet row with the facts and the intro. */
export function PageMast({ meta, crumbs, title, intro }: Props) {
  return (
    <header className="pt-4 pb-12 md:pt-8 md:pb-20">
      <Container>
        <Breadcrumbs items={crumbs} />
        <h1 className="fade-in max-w-[19ch] pt-10 text-[clamp(2.5rem,7.2vw,8.5rem)] leading-[0.98] md:pt-20">{title}</h1>
        <div
          className="fade-in mt-10 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end"
          style={{ "--d": "150ms" } as React.CSSProperties}
        >
          <ul className="text-xs font-semibold text-muted uppercase md:col-span-5">
            {meta.map((m, i) => (
              <li key={m} className={i === 0 ? "eyebrow mb-1" : undefined}>
                {m}
              </li>
            ))}
          </ul>
          {intro && <div className="max-w-2xl text-lg leading-snug md:col-span-7 md:text-2xl">{intro}</div>}
        </div>
      </Container>
    </header>
  );
}
