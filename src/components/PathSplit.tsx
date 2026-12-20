import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/content/projects";

const paths = [
  {
    href: "/work",
    label: "Shipped work",
    title: `${projects.length} products, live and linkable`,
    text: "Interfaces, dashboards, storefronts and an AI tool, each with its stack and what I built.",
  },
  {
    href: "/engineering",
    label: "For hiring teams",
    title: "Stack, tradeoffs and code",
    text: "How I build: architecture notes, the decisions behind them, and repos on GitHub.",
  },
] as const;

/** The two paths under the home hero: large rows that invert on hover. */
export function PathSplit({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Choose where to start" className={className} style={{ "--d": "800ms" } as React.CSSProperties}>
      <ul className="grid border-y-[1.5px] border-ink md:grid-cols-2">
        {paths.map((p, i) => (
          <li key={p.href} className={i === 1 ? "border-t-[1.5px] border-ink md:border-t-0 md:border-l-[1.5px]" : ""}>
            <Link
              href={p.href}
              className="group relative isolate flex h-full items-center justify-between gap-6 overflow-hidden px-1 py-6 no-underline md:px-6 md:py-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100"
              />
              <span className="transition-colors duration-300 group-hover:text-bg">
                <span className="block text-sm font-semibold text-accent-text transition-colors group-hover:text-accent">
                  {p.label}
                </span>
                <span className="mt-1.5 block font-display text-2xl leading-tight font-bold tracking-tight md:text-3xl">
                  {p.title}
                </span>
                <span className="mt-2 block text-[0.9375rem] text-ink-2 transition-colors group-hover:text-bg/75">
                  {p.text}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-md bg-accent text-accent-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-45"
              >
                <ArrowRight className="size-5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
