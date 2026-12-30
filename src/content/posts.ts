/**
 * Article registry. Each entry needs a matching MDX file at
 * src/content/writing/<slug>.mdx. Dates are ISO (YYYY-MM-DD).
 */
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  /** Minutes, rounded up. */
  readingTime: number;
};

export const posts: Post[] = [
  {
    slug: "quotes-that-go-quiet",
    title: "The hard part of a quote is the silence after it",
    description:
      "Why I built Yes, a small tool that lets painters and remodelers send a price as a link, see when it's opened and know who to follow up.",
    date: "2026-12-30",
    readingTime: 3,
  },
  {
    slug: "forward-deployed-engineer-without-the-title",
    title: "I was a forward deployed engineer before I knew the title",
    description:
      "What a forward deployed engineer actually does, and what three years of building for real businesses taught me about the job.",
    date: "2026-12-20",
    readingTime: 3,
  },
  {
    slug: "repair-shop-phone-problem",
    title: "The repair shop didn't need a website. It needed the phone to stop ringing.",
    description:
      "How watching a shop counter for an afternoon turned a website request into a repair tracker, and what I'd measure next time.",
    date: "2026-12-12",
    readingTime: 3,
  },
  {
    slug: "ai-review-replies-human-approval",
    title: "Why my AI review replies need a human to press approve",
    description:
      "Generic AI replies sound fake. Grounding them in each business's own details helped; keeping a person in the loop made it trustworthy.",
    date: "2026-12-04",
    readingTime: 3,
  },
  {
    slug: "what-pitching-schools-taught-me",
    title: "What pitching robotics labs to schools taught me about building software",
    description:
      "Running sales and delivery for my own venture taught me that the buyer isn't the user, timing is part of the product, and follow-up is the job.",
    date: "2026-11-26",
    readingTime: 3,
  },
  {
    slug: "what-a-website-audit-finds",
    title: "What a website audit finds: lessons from auditing an investment firm's website",
    description:
      "The speed, SEO, security and compliance issues a website audit usually finds on a financial firm's site, and which fixes matter most first.",
    date: "2026-10-15",
    readingTime: 7,
  },
  {
    slug: "why-elementor-websites-are-slow",
    title: "Why most Elementor websites are slow, and how to fix them",
    description:
      "Elementor sites are often heavy for predictable reasons. Here's what slows them down, how to measure it, and the fixes that actually move Core Web Vitals.",
    date: "2026-10-15",
    readingTime: 7,
  },
  {
    slug: "website-cost-in-india",
    title: "Website cost in India in 2026: what you actually pay for",
    description:
      "A plain breakdown of what a business website costs in India in 2026: design, build, content, hosting, domain, maintenance, and where quotes differ.",
    date: "2026-10-15",
    readingTime: 6,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const latestPosts = (n = 3) =>
  [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);

/** "15 Oct 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
