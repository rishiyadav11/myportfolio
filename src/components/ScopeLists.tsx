import { Check, Minus } from "lucide-react";

type List = { title: string; items: string[]; tone?: "yes" | "no" };

/** Two side-by-side lists, e.g. "Included" vs "Not included". Stacks on mobile. */
export function ScopeLists({ left, right }: { left: List; right: List }) {
  return (
    <div className="grid gap-2 md:grid-cols-2">
      {[left, right].map((list) => {
        const Icon = list.tone === "no" ? Minus : Check;
        return (
          <div key={list.title} className="rounded-3xl bg-surface p-6 md:p-10">
            <h3 className="text-2xl md:text-3xl">{list.title}</h3>
            <ul className="mt-6 space-y-3 md:mt-10">
              {list.items.map((item) => (
                <li key={item} className="flex gap-3 text-ink-2">
                  <Icon
                    aria-hidden="true"
                    className={`mt-1 size-4 shrink-0 ${list.tone === "no" ? "text-muted" : "text-accent-text"}`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
