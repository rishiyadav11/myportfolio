import type { ReactNode } from "react";
import { Download } from "lucide-react";
import { Container } from "@/components/Container";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedLink } from "@/components/TrackedLink";
import { PrintButton } from "@/components/PrintButton";
import { site, mailtoLink } from "@/content/site";
import { projects } from "@/content/projects";

// Keep the printed resume to one page: a varied selection, not every project.
// Order matters: products first, then the sites with the most design and motion work.
const RESUME_SLUGS = [
  "happy-laptops-repair",
  "reviewboost-ai",
  "rb-health-club",
  "revonix-labs",
  "reworks-studio",
  "pariksha-career-institute",
];
const resumeProjects = RESUME_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
  (p) => p !== undefined,
);
import { stack } from "@/content/engineering";
import { confirmedAchievements, confirmedExperience } from "@/content/experience";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resume",
  description:
    "Resume of Rishi Yadav, forward deployed engineer: client-facing, full-stack work in React, Next.js, Node.js and Postgres. Experience, selected projects and education. Read it here, print it, or download the PDF.",
  path: "/resume",
  type: "profile",
});

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

function Block({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`border-t border-line pt-6 print:pt-2 ${className}`}>
      <h2 className="eyebrow mb-4 print:mb-1.5 print:break-after-avoid">{title}</h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  const roles = confirmedExperience();
  const awards = confirmedAchievements();

  return (
    <Container className="pt-10 pb-16 md:pt-14 md:pb-24 print:p-0">
      <div className="no-print">
        <Breadcrumbs items={[{ name: "Resume", path: "/resume" }]} />
      </div>

      <div className="no-print mb-8 flex flex-wrap gap-3">
        <TrackedLink href={site.resumePdf} event="resume_download" variant="primary" download>
          <Download aria-hidden="true" className="size-4" />
          Download PDF
        </TrackedLink>
        <PrintButton />
      </div>

      <article className="mx-auto max-w-3xl space-y-8 rounded-xl border border-line bg-surface p-6 md:p-12 print:max-w-none print:space-y-3 print:rounded-none print:border-0 print:bg-transparent print:p-0 print:text-[9.5pt] print:leading-snug">
        <header>
          <h1 className="text-4xl md:text-5xl print:text-3xl">{site.name}</h1>
          <p className="mt-2 text-lg text-ink-2 print:mt-1 print:text-base">
            Forward deployed engineer · Full stack · LLM features
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-2 print:mt-2">
            <li>{site.location.countryName} · open to remote</li>
            <li>
              <TrackedLink href={mailtoLink("Hello from your resume page")} event="email_click" className="underline">
                {site.email}
              </TrackedLink>
            </li>
            <li>{site.phone.display}</li>
            <li>
              <a href={site.url} className="underline">
                {host(site.url)}
              </a>
            </li>
            <li>
              <a href={site.social.github} className="underline">
                {site.social.github.replace("https://", "")}
              </a>
            </li>
            <li>
              <a href={site.social.linkedin} className="underline">
                {site.social.linkedin.replace("https://www.", "").replace(/\/$/, "")}
              </a>
            </li>
          </ul>
        </header>

        <Block title="Summary">
          <p className="text-ink-2">
            Forward deployed engineer who works directly with the people who have the problem, scopes what will help,
            and ships it to production. Since 2023 I&apos;ve built 20+ production products for real businesses, including
            a repair-tracking app customers use instead of phoning the shop, an admin dashboard with role-based access,
            and an LLM tool that drafts review replies from each business&apos;s own data. I also run my own venture, so
            I&apos;m used to owning discovery, demos, delivery and follow-up. Final-year B.Tech, available for full-time
            remote work.
          </p>
        </Block>

        <Block title="Skills">
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[9rem_1fr] print:grid-cols-[8rem_1fr]">
            {stack.map((group) => (
              <div key={group.area} className="contents">
                <dt className="font-semibold text-ink">{group.area}</dt>
                <dd className="text-ink-2">{group.items.map((i) => i.name).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Block>

        {roles.length > 0 && (
          <Block title="Experience">
            <ul className="space-y-4 print:space-y-1.5">
              {roles.map((role) => (
                <li key={`${role.org}-${role.period}`} className="print:break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-sans text-base font-semibold">
                      {role.title}, {role.org}
                    </h3>
                    <span className="font-mono text-xs text-muted">{role.period}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-ink-2">
                    {role.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {/* Starts page 2 of the printed resume, so the heading never sits alone at the bottom of page 1. */}
        <Block title="Selected projects" className="">

          <ul className="space-y-4 print:space-y-1.5">
            {resumeProjects.map((p) => (
              <li key={p.slug} className="print:break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-sans text-base font-semibold">
                    {p.client} <span className="font-normal text-muted">· {p.industry}</span>
                  </h3>
                  {p.url && (
                    <a href={p.url} className="font-mono text-xs text-muted underline">
                      {host(p.url)}
                    </a>
                  )}
                </div>
                <p className="text-ink-2">{p.summary}</p>
                <p className="font-mono text-xs text-muted">{p.stack.join(", ")}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Education">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-sans text-base font-semibold">{site.education.degree}</h3>
            <span className="font-mono text-xs text-muted">{site.education.period}</span>
          </div>
          <p className="text-ink-2">{site.education.school}</p>
        </Block>

        {awards.length > 0 && (
          <Block title="Awards">
            <ul className="space-y-1">
              {awards.map((a) => (
                <li key={a.title} className="text-ink-2">
                  <span className="font-semibold text-ink">{a.title}</span>: {a.detail}
                </li>
              ))}
            </ul>
          </Block>
        )}
      </article>
    </Container>
  );
}
