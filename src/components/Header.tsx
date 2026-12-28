import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { HeaderShell } from "./HeaderShell";
import { Monogram } from "./Monogram";

export function Header() {
  return (
    <HeaderShell>
      <div className="flex h-full items-center justify-between gap-4 px-(--edge) [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        <Link href="/" aria-label="Rishi Yadav, home" className="flex min-h-11 items-center gap-3 text-ink no-underline">
          <Monogram />
          <span aria-hidden="true" className="hidden border-l border-line-strong pl-3 text-sm text-muted sm:block">
            {site.role}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="mr-3 hidden items-center lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-semibold text-ink no-underline"
              >
                <span className="link-draw">{item.label}</span>
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <Link
            href="/contact"
            className="group flex h-11 items-center gap-3 rounded-full bg-ink pr-1.5 pl-4 text-[0.9375rem] font-semibold text-bg no-underline"
          >
            Contact
            <span className="grid size-8 place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:-rotate-45">
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
          <MobileMenu />
        </div>
      </div>
    </HeaderShell>
  );
}
