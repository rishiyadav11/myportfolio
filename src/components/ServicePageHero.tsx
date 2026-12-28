import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { Container } from "./Container";

/**
 * Top of a services or local page: breadcrumbs, the page's single H1 across the page,
 * then the lead and actions with key facts beside them.
 */
export function ServicePageHero({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
}: {
  breadcrumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: ReactNode;
  lead: ReactNode;
  actions?: ReactNode;
  /** Optional right-hand column on desktop (e.g. key facts). */
  aside?: ReactNode;
}) {
  return (
    <section className="pt-4 pb-12 md:pt-8 md:pb-20">
      <Container>
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && <p className="eyebrow mt-8 md:mt-14">{eyebrow}</p>}
        <h1 className="fade-in mt-5 max-w-[20ch] text-[clamp(2.125rem,6vw,7rem)] leading-none md:mt-8">{title}</h1>
        <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="max-w-2xl text-lg leading-snug md:text-2xl">{lead}</div>
            {actions && <div className="mt-8 flex flex-wrap gap-2">{actions}</div>}
          </div>
          {aside && <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}

/** Small key-facts panel used beside a hero. */
export function FactList({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-line rounded-3xl bg-surface px-5 py-2 md:px-6">
      {items.map((item) => (
        <div key={item.label} className="flex items-baseline justify-between gap-4 py-3.5">
          <dt className="shrink-0 text-xs font-semibold text-muted uppercase">{item.label}</dt>
          <dd className="text-right font-semibold text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
