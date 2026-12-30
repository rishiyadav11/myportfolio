import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";

// Dates are real content changes. Google ignores lastmod when it's bumped without one,
// so update `updated` only when that page's content changes.
const REDESIGN = "2026-12-20";
const CASE_STUDIES_UPDATED = REDESIGN;

const staticPages: { path: string; priority: number; updated: string }[] = [
  { path: "/", priority: 1, updated: "2026-12-30" },
  { path: "/work", priority: 0.9, updated: "2026-12-30" },
  { path: "/work-with-me", priority: 0.9, updated: REDESIGN },
  { path: "/website-audit", priority: 0.8, updated: REDESIGN },
  { path: "/website-developer-narnaul", priority: 0.8, updated: REDESIGN },
  { path: "/website-developer-haryana", priority: 0.8, updated: REDESIGN },
  { path: "/website-developer-delhi", priority: 0.8, updated: REDESIGN },
  { path: "/engineering", priority: 0.7, updated: "2026-12-30" },
  { path: "/resume", priority: 0.6, updated: "2026-12-24" },
  { path: "/about", priority: 0.7, updated: "2026-12-24" },
  { path: "/writing", priority: 0.7, updated: "2026-12-30" },
  { path: "/contact", priority: 0.8, updated: REDESIGN },
  { path: "/privacy", priority: 0.2, updated: "2026-10-15" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${site.url}${p === "/" ? "" : p}`;
  return [
    ...staticPages.map((p) => ({ url: url(p.path), lastModified: p.updated, priority: p.priority })),
    ...projects.map((p) => ({ url: url(`/work/${p.slug}`), lastModified: CASE_STUDIES_UPDATED, priority: 0.7 })),
    ...posts.map((p) => ({ url: url(`/writing/${p.slug}`), lastModified: p.updated ?? p.date, priority: 0.6 })),
  ];
}
