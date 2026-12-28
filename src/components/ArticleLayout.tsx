import type { ReactNode } from "react";
import { formatDate, type Post } from "@/content/posts";
import { Breadcrumbs } from "./Breadcrumbs";
import { Container } from "./Container";
import { AuthorBox } from "./AuthorBox";

/** Long-form article shell: breadcrumbs, title block, prose body and author box. */
export function ArticleLayout({ post, children }: { post: Post; children: ReactNode }) {
  return (
    <Container as="article" className="pt-4 pb-4 md:pt-8">
      <Breadcrumbs
        items={[
          { name: "Writing", path: "/writing" },
          { name: post.title, path: `/writing/${post.slug}` },
        ]}
      />
      {/* Reading progress: a CSS scroll-driven bar, no JS. Browsers without support just don't show it. */}
      <div aria-hidden="true" className="read-progress" />
      <header className="pt-10 pb-12 md:pt-20 md:pb-24">
        <h1 className="fade-in max-w-[22ch] text-[clamp(2rem,5.6vw,6.5rem)] leading-none">{post.title}</h1>
        <div className="mt-8 grid gap-6 md:mt-14 md:grid-cols-12 md:items-end">
          <div className="text-xs font-semibold text-muted uppercase md:col-span-4">
            <p className="eyebrow mb-1">Field note</p>
            <p>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true"> / </span>
              <span>{post.readingTime} min read</span>
              {post.updated && (
                <>
                  <span aria-hidden="true"> / </span>
                  <span>
                    Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                </>
              )}
            </p>
          </div>
          <p className="max-w-2xl text-lg leading-snug md:col-span-8 md:text-2xl">{post.description}</p>
        </div>
      </header>
      <div className="md:grid md:grid-cols-12">
        <div className="max-w-prose md:col-span-8 md:col-start-5">
          <div className="prose prose-lead md:text-lg">{children}</div>
          <div className="mt-14 md:mt-20">
            <AuthorBox />
          </div>
        </div>
      </div>
    </Container>
  );
}
