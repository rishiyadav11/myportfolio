import { Plus } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/schema";

export type FaqItem = { q: string; a: string };

/**
 * Accessible accordion built on <details>/<summary> (keyboard and
 * screen-reader friendly with no JS). Emits FAQPage JSON-LD by default.
 */
export function FAQ({ items, schema = true }: { items: FaqItem[]; schema?: boolean }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <details key={item.q} className="group rounded-3xl bg-surface px-5 md:px-8">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-3xl py-4 text-left font-display text-lg leading-tight font-semibold text-ink md:py-6 md:text-2xl [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <Plus aria-hidden="true" className="size-9 shrink-0 rounded-full bg-surface-2 p-2 text-ink transition duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-accent-ink" />
          </summary>
          <p className="max-w-prose pb-7 text-ink-2">{item.a}</p>
        </details>
      ))}
      {schema && <JsonLd data={faqSchema(items)} />}
    </div>
  );
}
