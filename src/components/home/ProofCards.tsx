import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { getProject, liveProjects, projects } from "@/content/projects";
import css from "./ProofCards.module.css";

// Counted from src/content/projects.ts, never typed in by hand.
const stats = [
  { value: projects.length, label: "Projects on this site" },
  { value: liveProjects.length, label: "Live and linked" },
  { value: new Set(projects.map((p) => p.industry)).size, label: "Industries" },
];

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

export function ProofCards() {
  return (
    <section aria-labelledby="proof-title" className="overflow-clip px-(--edge) pb-24 md:pb-36">
      <h2 id="proof-title" data-reveal className="display-x text-center text-[clamp(2.75rem,7.2vw,8.5rem)]">
        The request was a&nbsp;clue.
      </h2>
      <p data-reveal className="mx-auto mt-5 max-w-[38ch] text-center text-balance text-lg leading-tight md:text-xl">
        Three problems people brought me, and what I shipped for each.
      </p>

      <dl data-reveal-stagger className="mx-auto mt-12 grid max-w-[68rem] gap-3 md:mt-16 md:grid-cols-3 md:gap-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse items-center justify-center gap-1 rounded-3xl border px-4 py-4 md:py-9 ${
              i === 0 ? "border-accent bg-accent text-accent-ink" : "border-line text-ink"
            }`}
          >
            <dt className="text-base leading-tight font-semibold">{s.label}</dt>
            <dd className="text-5xl leading-none font-semibold md:text-7xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <ul data-reveal-stagger className={css.row}>
        {cases.map((c) => {
          const p = getProject(c.slug);
          return (
            <li key={c.slug} className={css.card}>
              <p className={css.who}>{c.who}</p>
              <h3 className={css.problem}>{c.problem}</h3>
              <div className={css.shot}>
                {p && (
                  <Image src={p.screenshots.desktop} alt="" fill sizes="(min-width: 1024px) 30vw, 80vw" />
                )}
                <span aria-hidden="true" className={css.arrow}>
                  <ArrowDown className="size-7" />
                </span>
              </div>
              <p className={css.fix}>
                <span className="sr-only">The fix: </span>
                {c.fix}
              </p>
              <Link href={`/work/${c.slug}`} className={css.link}>
                Read the case study
                <span className="sr-only">: {p?.client}</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
