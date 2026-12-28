import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localPages } from "@/content/site";
import { Container } from "./Container";

const core = [
  { href: "/work-with-me", label: "Services and how I work" },
  { href: "/website-audit", label: "Website audit with a fix list" },
  { href: "/work", label: "All case studies" },
];

/** Internal links block for local landing pages. Leaves out the current page. */
export function LocalPageLinks({ current }: { current: string }) {
  const links = [...core, ...localPages.filter((p) => p.href !== current)];
  return (
    <section aria-labelledby="related-title" className="pb-4">
      <Container>
        <div className="pt-10">
          <h2 id="related-title" className="eyebrow font-stretch-[80%]">
            Related pages
          </h2>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex h-full min-h-16 flex-row-reverse items-center justify-between gap-3 rounded-3xl bg-surface px-6 py-4 font-semibold text-ink no-underline transition-colors hover:bg-accent hover:text-accent-ink"
                >
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:-rotate-45" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
