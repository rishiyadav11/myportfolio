import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { site, mailtoLink } from "@/content/site";
import { projects, getProject } from "@/content/projects";
import { latestPosts, formatDate } from "@/content/posts";
import { pageMetadata } from "@/lib/seo";
import { personSchema, websiteSchema } from "@/lib/schema";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/Button";
import { TrackedLink } from "@/components/TrackedLink";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/Hero";
import { VelocityMarquee } from "@/components/motion/VelocityMarquee";
import { WorkIndex, type WorkItem } from "@/components/motion/WorkIndex";
import { ScrubWords } from "@/components/motion/ScrubWords";
import { Magnetic } from "@/components/motion/Magnetic";
import { KineticText } from "@/components/motion/KineticText";

const HOME_TITLE = "Rishi Yadav: Forward Deployed Engineer";
const base = pageMetadata({
  title: HOME_TITLE,
  description:
    "Rishi Yadav is a forward deployed engineer. He works directly with the people who have a business problem, scopes what will help, and ships it: React and Next.js front ends, Node.js and Postgres behind them, LLM features where they earn their place. Open to remote roles.",
  path: "/",
});

export const metadata: Metadata = {
  ...base,
  title: { absolute: HOME_TITLE },
  openGraph: { ...base.openGraph, title: HOME_TITLE },
  twitter: { ...base.twitter, title: HOME_TITLE },
};

// Products that solved a specific problem first, then the sites.
const REEL = [
  "happy-laptops-repair",
  "reviewboost-ai",
  "rb-health-club",
  "revonix-labs",
  "pariksha-career-institute",
  "vijay-hospital",
];

/**
 * Problem → fix pairs. Every line is drawn from the project write-ups and the resume;
 * no invented numbers. Rishi: add a real result to any of these when you have one.
 */
const cases = [
  {
    slug: "happy-laptops-repair",
    who: "Electronics repair shop",
    problem: "Customers kept phoning the shop to ask whether their laptop was ready.",
    fix: "A ticket number on every job slip and a status page they check themselves. Staff run the workshop from an installable web app.",
  },
  {
    slug: "reviewboost-ai",
    who: "Local businesses",
    problem: "Owners knew reviews mattered but had no time to reply, and generic AI replies sounded fake.",
    fix: "Replies drafted with retrieval over each business's own details, and a person approves every one before it posts.",
  },
  {
    slug: "rb-health-club",
    who: "Gym and fitness club",
    problem: "Memberships, new leads and staff access needed one place, not three.",
    fix: "An admin dashboard with membership flows, lead capture and role-based access, next to the public site.",
  },
];

/** How I work: four steps, the way a forward deployed engineer runs a problem. */
const strengths = [
  {
    name: "Find the real problem",
    text: "I talk to the people doing the work, like the front desk, the workshop and the owner. The request is a clue, not the spec.",
    tools: "calls · site visits · notes",
  },
  {
    name: "Scope it in writing",
    text: "What we'll build, what we won't, and how we'll know it worked, agreed before any code.",
    tools: "one-page scope · demo plan",
  },
  {
    name: "Build it end to end",
    text: "Front end, API, database and the LLM piece if it earns its place. No waiting on another team to start.",
    tools: "React · Next.js · Node.js · Postgres",
  },
  {
    name: "Stay until it's used",
    text: "Ship, watch real people use it, fix what confuses them. Launch is the middle of the job, not the end.",
    tools: "feedback · fixes · handover",
  },
];

const engineeringStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "tRPC",
  "PostgreSQL",
  "LLM APIs and RAG",
];

/** Heading row used by home sections: big title on the left, a quiet link on the right. */
function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  link,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div data-reveal className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between md:gap-10">
      <div className="max-w-3xl">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h2 id={id} className="text-4xl md:text-6xl">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-xl text-lg text-ink-2">{intro}</p>}
      </div>
      {link && (
        <Link
          href={link.href}
          className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-ink no-underline"
        >
          <span className="link-draw">{link.label}</span>
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const work: WorkItem[] = REEL.map(getProject)
    .filter((p) => p !== undefined)
    .map((p) => ({
      slug: p.slug,
      name: p.client.replace(" repair tracker", " Repairs"),
      kind: p.summary,
      stack: p.stack.slice(0, 3).join(", "),
      image: p.screenshots.desktop,
      alt: p.screenshots.desktopAlt,
    }));
  const posts = latestPosts(3);

  return (
    <>
      <JsonLd data={[personSchema(), websiteSchema()]} />
      <Hero />

      <VelocityMarquee
        label="Listen, scope, build, ship, support"
        className="display-x -rotate-2 border-y-[1.5px] border-ink bg-accent py-3 text-[17vw] text-accent-ink md:text-[9vw]"
        rows={[{ words: ["Listen", "Scope", "Build", "Ship", "Support"] }]}
      />
      <VelocityMarquee
        label="React, Next.js, TypeScript, Node.js, PostgreSQL, LLM APIs"
        className="display-x mt-3 py-2 text-[13vw] text-ink md:text-[7vw]"
        rows={[{ words: ["React", "Next.js", "TypeScript", "Node.js", "Postgres", "LLM APIs"], outline: true, reverse: true }]}
      />

      {/* Selected work: pinned horizontal reel on desktop */}
      <section aria-labelledby="work-title" className="pt-20 md:pt-28">
        <Container>
          <SectionHead
            id="work-title"
            eyebrow="Selected work"
            title={
              <>
                Shipped, <em>not mocked up</em>
              </>
            }
            intro={`${projects.length} products and sites in production. Real businesses, real users. I built each one, and every link is live.`}
            link={{ href: "/work", label: `All ${projects.length} case studies` }}
          />
        </Container>
        <Container>
          <WorkIndex items={work} />
        </Container>
      </section>

      {/* Problem → fix: the proof a forward deployed engineer needs */}
      <section aria-labelledby="cases-title" className="border-t-[1.5px] border-ink bg-surface-2/60 py-20 md:py-28">
        <Container>
          <SectionHead
            id="cases-title"
            eyebrow="Problems I've solved"
            title={
              <>
                The request was a clue. <em>The fix was this.</em>
              </>
            }
            intro="Every project starts with someone's real day going wrong. Here are three, in their words and then mine."
          />
          <ol data-reveal-stagger className="grid gap-5 lg:grid-cols-3">
            {cases.map((c, i) => (
              <li key={c.slug} className="group relative flex flex-col border-[1.5px] border-ink bg-bg p-6 md:p-8">
                <div className="flex items-baseline justify-between font-mono text-xs text-muted uppercase">
                  <span>Case 0{i + 1}</span>
                  <span>{c.who}</span>
                </div>
                <p className="mt-6 font-mono text-xs tracking-wide text-muted uppercase">The problem</p>
                <p className="mt-2 font-display text-2xl leading-[1.05] font-extrabold tracking-tight [font-stretch:80%] md:text-3xl">
                  {c.problem}
                </p>
                <span aria-hidden="true" className="my-6 block h-[1.5px] w-full origin-left bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100 md:scale-x-[0.25]" />
                <p className="font-mono text-xs tracking-wide text-accent-text uppercase">The fix</p>
                <p className="mt-2 text-ink-2">{c.fix}</p>
                <Link
                  href={`/work/${c.slug}`}
                  className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-ink no-underline after:absolute after:inset-0"
                >
                  <span className="link-draw">Read the case study</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* How I work, as large numbered rows */}
      <section aria-labelledby="strengths-title" className="py-20 md:py-28">
        <Container>
          <SectionHead
            id="strengths-title"
            eyebrow="How I work"
            title={
              <>
                From the first call <em>to the fix in use</em>
              </>
            }
            intro="One person from the conversation to production, so nothing important gets lost between the person with the problem and the code."
            link={{ href: "/engineering", label: "Stack and engineering notes" }}
          />
          <ol data-reveal-stagger className="border-t-[1.5px] border-ink">
            {strengths.map((s, i) => (
              <li
                key={s.name}
                className="group grid items-baseline gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-12 md:py-9"
              >
                <span className="font-mono text-sm text-muted transition-colors group-hover:text-accent-text md:col-span-1">
                  0{i + 1}
                </span>
                <span className="font-display text-3xl font-bold tracking-tight transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 md:col-span-5 md:text-[2.75rem] md:leading-none">
                  {s.name}
                </span>
                <span className="text-ink-2 md:col-span-4">{s.text}</span>
                <span className="font-mono text-xs text-muted md:col-span-2 md:text-right">{s.tools}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Statement that lights up as you scroll */}
      <section aria-label="What I care about" className="relative overflow-hidden bg-surface-2/60 py-24 md:py-36">
        <Container className="relative">
          <ScrubWords
            className="max-w-5xl font-display text-[2rem] leading-[1.08] font-bold tracking-tight md:text-6xl"
            text="Most software problems are business problems in disguise. My job is to find the real one, build the smallest thing that fixes it, and stay until people actually use it."
          />
        </Container>
      </section>

      {/* For hiring managers: solid blue panel, the one loud block on the page */}
      <section aria-labelledby="hiring-title" className="relative overflow-hidden bg-accent py-20 text-accent-ink md:py-28">
        <span
          aria-hidden="true"
          data-parallax="0.3"
          className="pointer-events-none absolute -top-10 right-[-2rem] display-x text-[14rem] leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.35)] select-none md:text-[22rem]"
        >
          &lt;/&gt;
        </span>
        <Container className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div data-reveal className="md:col-span-6">
            <p className="font-mono text-xs tracking-wide uppercase text-accent-ink/80">For hiring managers and founders</p>
            <h2 id="hiring-title" className="mt-5 text-5xl text-accent-ink md:text-7xl">
              Hiring a <em className="!text-accent-ink">forward deployed engineer</em>?
            </h2>
          </div>
          <div data-reveal className="md:col-span-6 md:pt-10">
            <p className="text-lg text-accent-ink/85">
              Since 2023 I&rsquo;ve shipped 20+ production products for real businesses, usually as the only engineer
              in the room with the owner. I&rsquo;ve also run my own ventures, so scoping, demos and the follow-up are
              part of the job to me, not a distraction from it. Final year of a {site.education.degree}, available for
              full-time remote work.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
              {engineeringStack.map((t) => (
                <li key={t} className="rounded-md border border-white/35 px-3 py-1.5 text-sm text-accent-ink">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <TrackedLink
                href={site.resumePdf}
                event="resume_download"
                download
                className="btn bg-white text-black hover:text-black"
              >
                <Download aria-hidden="true" className="size-4" /> Download resume
              </TrackedLink>
              <ButtonLink
                href={site.social.github}
                variant="secondary"
                className="border-white/70 text-accent-ink hover:border-white"
              >
                GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <Link
                href="/engineering"
                className="inline-flex min-h-12 items-center gap-2 px-2 font-semibold text-accent-ink no-underline"
              >
                <span className="link-draw">Engineering notes</span> <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Writing */}
      <section aria-labelledby="writing-title" className="py-20 md:py-28">
        <Container>
          <SectionHead
            id="writing-title"
            eyebrow="Writing"
            title={
              <>
                Notes on building <em>for the web</em>
              </>
            }
            link={{ href: "/writing", label: "All articles" }}
          />
          <ul data-reveal-stagger className="border-t-[1.5px] border-ink">
            {posts.map((post) => (
              <li key={post.slug} className="group relative border-b border-line">
                <article className="grid gap-2 py-7 md:grid-cols-12 md:gap-8 md:py-9">
                  <p className="text-sm text-muted md:col-span-3 md:pt-2">
                    <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read
                  </p>
                  <div className="md:col-span-8">
                    <h3 className="text-2xl md:text-3xl">
                      <Link
                        href={`/writing/${post.slug}`}
                        className="no-underline transition-colors after:absolute after:inset-0 group-hover:text-accent-text"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-ink-2">{post.description}</p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden size-6 justify-self-end text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-accent-text md:col-span-1 md:mt-2 md:block"
                  />
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Closing call to action */}
      <section
        aria-labelledby="cta-title"
        className="relative overflow-hidden border-t-[1.5px] border-ink pt-20 pb-24 md:pt-28 md:pb-32"
      >
        <Container className="relative">
          <p data-reveal className="eyebrow">Hiring for a remote role?</p>
          <KineticText
            as="h2"
            id="cta-title"
            label="Let’s talk"
            lines={["Let’s", "talk"]}
            className="display-x mt-6 text-ink select-none"
            lineClassName="text-[34vw] md:text-[min(21vw,16rem)] md:even:pl-[min(30vw,22rem)] even:text-accent"
          />
          <div data-reveal className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-center md:justify-between">
            <p className="max-w-md text-lg text-ink-2">
              Send me the role and the problem your customers keep hitting. I&rsquo;ll tell you how I&rsquo;d start on it.{" "}
              {site.responseTime}
            </p>
            <div className="relative flex flex-wrap items-center gap-3">
              <Magnetic>
                <TrackedLink
                  href={mailtoLink("Role at ")}
                  event="email_click"
                  variant="primary"
                  className="min-h-14 px-7 text-base"
                >
                  <Mail aria-hidden="true" className="size-5" /> Email me
                </TrackedLink>
              </Magnetic>
              <TrackedLink
                href={site.resumePdf}
                event="resume_download"
                download
                variant="secondary"
                className="min-h-14 px-7 text-base"
              >
                <Download aria-hidden="true" className="size-5" /> Resume
              </TrackedLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
