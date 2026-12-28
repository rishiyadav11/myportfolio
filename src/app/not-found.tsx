import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { KineticText } from "@/components/motion/KineticText";
import { buttonClass } from "@/components/Button";
import { latestPosts, formatDate } from "@/content/posts";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/", label: "Home", text: "Start from the beginning." },
  { href: "/work", label: "Work", text: "Websites and apps I've built, with live links." },
  { href: "/work-with-me", label: "Services", text: "What I offer, timelines and how we'd work together." },
  { href: "/contact", label: "Contact", text: "Tell me what you were looking for." },
];

export default function NotFound() {
  const posts = latestPosts(3);
  return (
    <Container className="pt-6 pb-16 md:pb-24">
      <p className="eyebrow">Error 404</p>
      <div aria-hidden="true">
        <KineticText lines={["404"]} className="display-x text-[min(38vw,34rem)] leading-[0.9] text-accent-text select-none" />
      </div>
      <h1 className="mt-6 max-w-[20ch] text-[clamp(2rem,4.6vw,5rem)]">This page doesn&apos;t exist, or it has moved.</h1>
      <p className="mt-5 max-w-xl text-lg text-ink-2">
        Check the address for a typo, or pick up from one of these pages.
      </p>

      <ul className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group flex h-full flex-col rounded-3xl bg-surface p-6 no-underline transition-colors hover:bg-surface-2"
            >
              <span className="font-display text-2xl font-semibold text-ink">{l.label}</span>
              <span className="mt-2 flex-1 text-ink-2">{l.text}</span>
              <ArrowRight
                aria-hidden="true"
                className="mt-8 size-10 rounded-full bg-accent p-2.5 text-accent-ink transition-transform duration-300 group-hover:-rotate-45"
              />
            </Link>
          </li>
        ))}
      </ul>

      {posts.length > 0 && (
        <section aria-labelledby="latest-writing" className="mt-20 md:mt-32">
          <h2 id="latest-writing" className="text-3xl md:text-5xl">
            Latest writing
          </h2>
          <ul className="mt-6 divide-y divide-line">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/writing/${p.slug}`} className="group flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:gap-6">
                  <time dateTime={p.date} className="text-xs font-semibold text-muted uppercase md:w-28 md:shrink-0">
                    {formatDate(p.date)}
                  </time>
                  <span className="text-lg font-semibold text-ink md:text-2xl group-hover:text-accent-text">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/writing" className={buttonClass("ghost", "mt-4")}>
            All articles
          </Link>
        </section>
      )}
    </Container>
  );
}
