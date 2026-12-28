import Link from "next/link";
import { formatDate, posts } from "@/content/posts";
import { pageMetadata } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { PageMast } from "@/components/PageMast";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";

export const metadata = pageMetadata({
  title: "Writing",
  description:
    "Field notes from Rishi Yadav, forward deployed engineer: real business problems, what I built for them, and what I'd do differently. Plus practical notes on speed, audits and costs.",
  path: "/writing",
});

export default function WritingPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageMast
        meta={["Field notes", `${posts.length} articles`, "Updated as I go"]}
        crumbs={[{ name: "Writing", path: "/writing" }]}
        title={
          <>
            What I learned <em>on the job</em>
          </>
        }
        intro="Real problems from real businesses: what was actually going wrong, what I built, and what I'd do differently next time."
      />
      <Container className="pb-8">
        <ol className="space-y-2">
          {sorted.map((post, i) => (
            <li key={post.slug}>
              <article className="group relative isolate grid gap-4 overflow-hidden rounded-[clamp(20px,2.4vw,40px)] bg-surface p-6 transition-colors duration-300 hover:text-accent-ink md:grid-cols-12 md:gap-8 md:p-10">
                {/* Lime fill that wipes up on hover. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 translate-y-[101%] bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0"
                />
                <p className="flex gap-4 text-xs font-semibold text-muted uppercase transition-colors group-hover:text-accent-ink md:col-span-3 md:block">
                  <span className="font-display text-ink transition-colors group-hover:text-accent-ink md:mb-3 md:block md:text-5xl md:leading-none">
                    {String(sorted.length - i).padStart(2, "0")}
                  </span>
                  <span>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden="true"> / </span>
                    {post.readingTime} min
                  </span>
                </p>
                <div className="md:col-span-8">
                  <h2 className="text-2xl transition-colors group-hover:text-accent-ink md:text-[clamp(2rem,3.3vw,3.5rem)]">
                    <Link href={`/writing/${post.slug}`} className="no-underline after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-2xl leading-snug text-ink-2 transition-colors group-hover:text-accent-ink">
                    {post.description}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden size-12 justify-self-end rounded-full bg-surface-2 p-3 text-ink transition-transform duration-500 group-hover:rotate-45 md:col-span-1 md:block"
                />
              </article>
            </li>
          ))}
        </ol>
      </Container>
      <CTASection />
    </>
  );
}
