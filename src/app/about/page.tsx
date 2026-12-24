import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { StackBadges } from "@/components/StackBadges";
import { CTASection } from "@/components/CTASection";
import { PageMast } from "@/components/PageMast";
import { JsonLd } from "@/components/JsonLd";
import { TrackedLink } from "@/components/TrackedLink";
import { buttonClass } from "@/components/Button";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { personSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "About Rishi Yadav",
  description:
    "Rishi Yadav is a forward deployed engineer and full-stack developer from Narnaul, Haryana. His background, how he works with businesses, and his core stack.",
  path: "/about",
  type: "profile",
});

const values = [
  {
    title: "Listen before building",
    text: "The first thing someone asks for is rarely the thing they need. I ask what their day looks like, where it goes wrong, and what they've already tried.",
  },
  {
    title: "Small, then useful",
    text: "Get a working version in front of the real users early. It's cheaper to learn you were wrong in week one than in week six.",
  },
  {
    title: "Own the outcome",
    text: "I've run client projects and my own ventures end to end, from the first call to launch and the fixes after it. If it isn't being used, it isn't done.",
  },
];

/** What a business can expect when I take on its project. */
const terms = [
  { label: "Fixed scope", text: "What I'll build and what I won't, agreed before any code." },
  { label: "Written quote", text: "The price and timeline in writing, so there are no surprises later." },
  {
    label: "Who I work with",
    text: "Clinics, coaching institutes, retailers and companies in Narnaul, across Delhi NCR and the rest of India.",
  },
];

const coreStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "LLM APIs and RAG",
];

// TODO: Rishi to update "now" items every few months.
const now = [
  { text: "Looking for a full-time remote role as a forward deployed engineer or solutions engineer.", href: "/resume" },
  { text: "Writing up the problems I've worked on, and what I'd do differently.", href: "/writing" },
  { text: `Finishing my ${site.education.degree} at ${site.education.school} (${site.education.period}).` },
];

const socials = [
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "GitHub", href: site.social.github },
  { label: "X (Twitter)", href: site.social.x },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personSchema()} />
      <PageMast
        word="About"
        meta={["Profile", site.location.label, "Open to remote"]}
        crumbs={[{ name: "About", path: "/about" }]}
        title={
          <>
            I fix the problem, <em>not just the ticket</em>
          </>
        }
      />
      <Container className="pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-24">
            <Image
              src={site.photo.src}
              alt={site.photo.alt}
              width={site.photo.width}
              height={site.photo.height}
              priority
              sizes="(min-width: 1200px) 440px, (min-width: 768px) 40vw, 100vw"
              className="h-auto w-full max-w-md -rotate-2 border-[1.5px] border-ink bg-surface p-1.5 shadow-[0_20px_40px_-18px_rgb(0_0_0/0.5)]"
            />
            <p className="mt-4 font-mono text-xs tracking-wide text-muted uppercase">Rishi Yadav · {site.location.label}</p>
            </div>
          </div>
          <div className="md:col-span-7">
            {/* TODO: Rishi to review this story. Facts used are all from the resume PDF. */}
            <p className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight [font-stretch:80%] md:text-4xl">
              I&apos;m Rishi Yadav. Almost everything I&apos;ve built started with someone telling me about a bad day.
            </p>
            <div className="prose mt-8 text-lg">
              <p>
                A repair shop where
                the phone never stopped ringing with &ldquo;is my laptop ready?&rdquo;. A gym where members, leads and
                staff access lived in three different places. Owners who knew their Google reviews mattered and never
                had an hour to reply.
              </p>
              <p>
                Since 2023 I&apos;ve shipped 20+ production products for businesses like these, usually as the only
                engineer, sitting with the owner. That means I do the whole loop: work out what&apos;s really going
                wrong, write down a scope we both agree on, build it in React, Next.js, Node.js and Postgres, and stay
                around until people actually use it. The{" "}
                <Link href="/work/happy-laptops-repair">repair tracker</Link> and{" "}
                <Link href="/work/reviewboost-ai">ReviewBoost AI</Link> are good examples of how that goes.
              </p>
              <p>
                I&apos;ve also been on the other side of the table. I run Revonix Labs, which takes robotics and AI labs
                into schools, so I&apos;ve pitched to principals, handled delivery and dealt with the follow-up myself.
                That&apos;s taught me more about what customers actually need than any spec has.
              </p>
              <p>
                I&apos;m based in Narnaul, Haryana, where I also work as a full-stack developer and web consultant.
                I&apos;m in the final year of a {site.education.degree} at {site.education.school}, and I&apos;m looking
                for a remote team that puts engineers in front of customers.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work" className={buttonClass("primary")}>
                See my work <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <TrackedLink href={site.resumePdf} event="resume_download" download variant="secondary">
                <Download aria-hidden="true" className="size-4" /> Download resume
              </TrackedLink>
            </div>
          </div>
        </div>
      </Container>

      <Section
        id="values"
        eyebrow="How I work"
        title="How I work on a team"
        className="border-t-[1.5px] border-ink"
      >
        <ol data-reveal-stagger className="border-t-[1.5px] border-ink">
          {values.map((v, i) => (
            <li key={v.title} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <span className="font-mono text-sm text-accent-text md:col-span-1">0{i + 1}</span>
              <h3 className="text-3xl md:col-span-5 md:text-5xl">{v.title}</h3>
              <p className="text-lg text-ink-2 md:col-span-6 md:pt-2">{v.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="clients"
        eyebrow="For businesses"
        title="How a project with me runs"
        className="border-t border-line"
      >
        <div className="grid gap-10 md:grid-cols-12">
          <dl className="space-y-6 md:col-span-7">
            {terms.map((t) => (
              <div key={t.label}>
                <dt className="font-semibold text-ink">{t.label}</dt>
                <dd className="mt-1 max-w-prose text-ink-2">{t.text}</dd>
              </div>
            ))}
            <div>
              <dt className="sr-only">More detail</dt>
              <dd>
                <Link
                  href="/work-with-me"
                  className="inline-flex min-h-11 items-center font-semibold text-accent-text underline underline-offset-4"
                >
                  Services, timelines and what&apos;s included
                </Link>
              </dd>
            </div>
          </dl>
          <div className="md:col-span-5">
            <h3 className="text-xl">Core stack</h3>
            <StackBadges items={coreStack} className="mt-4" />
            <Link
              href="/engineering"
              className="mt-4 inline-flex min-h-11 items-center text-accent-text underline underline-offset-4"
            >
              Full stack and engineering notes
            </Link>
          </div>
        </div>
      </Section>

      <Section id="now" eyebrow="Now" title="What I'm working on now" className="border-t border-line">
        <div className="grid gap-10 md:grid-cols-12">
          <ul className="space-y-4 md:col-span-7">
            {now.map((item) => (
              <li key={item.text} className="flex gap-3 text-ink-2">
                <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                {item.href ? (
                  <Link href={item.href} className="underline decoration-line-strong hover:decoration-ink">
                    {item.text}
                  </Link>
                ) : (
                  <span>{item.text}</span>
                )}
              </li>
            ))}
          </ul>
          <div className="md:col-span-5">
            <h3 className="text-xl">Find me elsewhere</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CTASection
        audience="client"
        title="Have a role or a project in mind?"
        text="Message me on WhatsApp or by email. Tell me what's going wrong and I'll tell you how I'd start on it."
        whatsappMessage="Hi Rishi, I read your About page and would like to talk."
      />
    </>
  );
}
