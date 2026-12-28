import Link from "next/link";
import { mailtoLink, nav, site, whatsappLink } from "@/content/site";
import { TrackedLink } from "./TrackedLink";

const linkCls = "inline-flex min-h-11 items-center font-semibold text-ink no-underline";

export function Footer() {
  const year = new Date().getFullYear();
  const pages = [...nav, { href: "/contact", label: "Contact" }];
  return (
    <footer className="relative z-10 mt-auto overflow-hidden bg-bg px-(--edge) pt-16 md:pt-24">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <p className="font-display text-3xl leading-[1.02] font-semibold md:text-5xl">
          Real problems.
          <br />
          Thanks for stopping by.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.9375rem]">
          {pages.map((l) => (
            <Link key={l.href} href={l.href} className={linkCls}>
              <span className="link-draw">{l.label}</span>
            </Link>
          ))}
          <a href="#main" className="btn btn-primary min-h-11 py-2">
            Back to top
          </a>
        </div>
      </div>

      <ul className="mt-12 flex flex-wrap gap-x-6 text-[0.9375rem] md:mt-20">
        <li>
          <TrackedLink href={mailtoLink()} event="email_click" className={linkCls}>
            <span className="link-draw">{site.email}</span>
          </TrackedLink>
        </li>
        <li>
          <TrackedLink href={whatsappLink()} event="whatsapp_click" className={linkCls}>
            <span className="link-draw">WhatsApp {site.phone.display}</span>
          </TrackedLink>
        </li>
        {(
          [
            ["LinkedIn", site.social.linkedin],
            ["GitHub", site.social.github],
            ["X", site.social.x],
          ] as const
        ).map(([label, href]) => (
          <li key={label}>
            <a href={href} className={linkCls} rel="me noopener noreferrer" target="_blank">
              <span className="link-draw">{label}</span>
            </a>
          </li>
        ))}
      </ul>

      <p
        aria-hidden="true"
        className="display-x mt-6 text-center text-[13.2vw] whitespace-nowrap text-ink select-none"
      >
        Rishi Yadav
      </p>
      <div className="flex flex-wrap items-center justify-between gap-x-6 py-3 text-xs font-semibold uppercase">
        <p>© {year} Rishi Yadav</p>
        <p className="flex gap-5">
          <Link href="/privacy" className={linkCls}>
            Privacy
          </Link>
          <span className="hidden items-center sm:inline-flex">{site.location.label}</span>
        </p>
      </div>
    </footer>
  );
}
