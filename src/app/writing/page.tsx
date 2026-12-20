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
        word="Notes"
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
        <ol className="border-b-[1.5px] border-ink">
          {sorted.map((post, i) => (
            <li key={post.slug} className="border-t border-line first:border-t-0">
              <article className="group relative isolate grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                {/* Blue fill that wipes up on hover, like the home page's work index */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-1rem] inset-y-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100 md:inset-x-[-1.5rem]"
                />
                <p className="font-mono text-xs tracking-wide text-muted uppercase transition-colors group-hover:text-accent-ink/80 md:col-span-3 md:pt-2">
                  <span className="mr-3 text-accent-text group-hover:text-accent-ink">{String(sorted.length - i).padStart(2, "0")}</span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true"> · </span>
                  {post.readingTime} min
                </p>
                <div className="md:col-span-8">
                  <h2 className="text-2xl transition-colors group-hover:text-accent-ink md:text-4xl">
                    <Link href={`/writing/${post.slug}`} className="no-underline after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-2xl text-ink-2 transition-colors group-hover:text-accent-ink/85">{post.description}</p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden size-8 justify-self-end text-ink transition-all duration-500 group-hover:rotate-45 group-hover:text-accent-ink md:col-span-1 md:block"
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
