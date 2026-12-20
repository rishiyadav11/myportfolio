import type { ReactNode } from "react";
import { formatDate, type Post } from "@/content/posts";
import { Breadcrumbs } from "./Breadcrumbs";
import { Container } from "./Container";
import { AuthorBox } from "./AuthorBox";

/** Long-form article shell: breadcrumbs, title block, prose body and author box. */
export function ArticleLayout({ post, children }: { post: Post; children: ReactNode }) {
  return (
    <Container as="article" className="pt-10 pb-4 md:pt-16">
      <div className="mx-auto max-w-prose">
        <Breadcrumbs
          items={[
            { name: "Writing", path: "/writing" },
            { name: post.title, path: `/writing/${post.slug}` },
          ]}
        />
        {/* Reading progress: a CSS scroll-driven bar, no JS. Browsers without support just don't show it. */}
        <div aria-hidden="true" className="read-progress" />
        <header className="mb-12 border-b-[1.5px] border-ink pb-10">
          <p className="mb-5 font-mono text-xs tracking-wide text-accent-text uppercase">
            <span aria-hidden="true" className="blink mr-2 inline-block size-1.5 rounded-full bg-accent align-middle" />
            Field note
          </p>
          <h1 className="text-4xl text-balance md:text-6xl">{post.title}</h1>
          <p className="mt-6 text-lg text-ink-2 md:text-xl">{post.description}</p>
          <p className="mt-6 font-mono text-xs tracking-wide text-muted uppercase">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true"> · </span>
            <span>{post.readingTime} min read</span>
            {post.updated && (
              <>
                <span aria-hidden="true"> · </span>
                <span>
                  Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              </>
            )}
          </p>
        </header>
        <div className="prose prose-lead">{children}</div>
        <div className="mt-14">
          <AuthorBox />
        </div>
      </div>
    </Container>
  );
}
