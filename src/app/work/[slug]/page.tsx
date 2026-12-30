import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { getProject, projects, type Project } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { creativeWorkSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { Monogram } from "@/components/Monogram";
import { ScreenshotFrame } from "@/components/ScreenshotFrame";
import { StackBadges } from "@/components/StackBadges";
import { Testimonial } from "@/components/Testimonial";
import { CaseStudyView } from "@/components/CaseStudyView";
import { CaseFilm } from "@/components/case/CaseFilm";
import { CaseStage } from "@/components/case/CaseStage";
import { ProjectName } from "@/components/case/ProjectName";
import { listText } from "@/components/case/words";
import styles from "@/components/case/case.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Hand-written meta descriptions (140–160 chars). Falls back to the project summary. */
const descriptions: Record<string, string> = {
  "goyal-netra":
    "Goyal Netra case study: a website for an eye hospital in Narnaul with treatment pages, doctor profiles and appointment enquiries that work on any phone.",
  "pariksha-career-institute":
    "Pariksha Career Institute case study: a fast, mobile-first website for a NEET, JEE and Olympiad coaching institute, with batch pages and admission enquiries.",
  "chadni-resorts":
    "Chandni Resorts case study: a resort website in Narnaul with rooms, amenities, events and booking requests that reach the front desk directly.",
  "rb-health-club":
    "RB Health Club case study: a gym website with programme pages, membership plans and a simple enquiry flow for people checking plans on their phones.",
  "reviewboost-ai":
    "ReviewBoost AI case study: an AI tool that drafts replies to customer reviews with Llama 3 and retrieval over each business's own details, approved by a person.",
  "yes-quote":
    "Yes case study: a quoting tool for painters and remodelers. Send a price as a link, see when it's opened, get a yes in one tap and know who to follow up.",
  "vijay-hospital":
    "Vijay Hospital case study: a bilingual English and Hindi website for a multispeciality hospital in Narnaul, with department, doctor and appointment pages.",
  "gice-academy":
    "GICE Computer Education case study: a website for a Narnaul computer institute with HARTRON, HKCL and Tally course pages and an enquiry flow for students.",
  "revonix-labs":
    "Revonix Labs case study: a website for a venture studio that runs product-building labs inside schools, with programme, curriculum and school enquiry pages.",
  "saawariya-hotels":
    "Saawariya Hotels case study: a hotel website in Narnaul for rooms, a food court, a conference hall and wedding bookings, with a simple booking enquiry flow.",
  "electronic-smart-plaza":
    "Electronics Smart Plaza case study: a showroom website for a Narnaul electronics, appliance and furniture store, with brand, collection and delivery pages.",
  "om-garments":
    "Om Garments case study: a website for a Narnaul clothing store selling to retail and wholesale buyers, with collections for men, women and kids.",
  "happy-laptops":
    "Happy Laptops case study: websites for a Narnaul laptop store and repair centre, plus a separate site for its Tally sales, renewals and support business.",
  "happy-laptops-repair":
    "Happy Laptops repair tracker case study: a web app where customers check repair status by ticket number and staff manage the workshop from an installable app.",
  "ravi-jangid":
    "Ravi Jangid case study: a personal website for a Narnaul fitness coach and RB Health Club founder, with profile, achievements, gallery and join pages.",
  "ram-gurjar":
    "Ram Gurjar case study: a personal portfolio for a hotel general manager, with an online resume, experience timeline, media gallery and testimonials.",
  vidocraft:
    "Vidocraft case study: a website for a Narnaul social media and video agency, with services, work samples, pricing and a booking call for local businesses.",
  "reworks-studio":
    "Reworks Studio case study: a studio website for a software and AI engineering practice, with services, work, process and a booking flow for scoping calls.",
};

const describe = (p: Project) =>
  descriptions[p.slug] ?? `${p.client} case study by Rishi Yadav, forward deployed engineer. ${p.summary}`;

/** The large statement: the problem when it is confirmed, else the summary, then the stack and city. */
function statement(p: Project) {
  const built = p.stack.length
    ? ` Built with ${listText(p.stack)}${p.city ? ` for a client in ${p.city}` : ""}.`
    : "";
  return (p.problem ?? p.summary) + built;
}

const two = (n: number) => String(n).padStart(2, "0");
const host = (url: string) => new URL(url).host.replace(/^www\./, "");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.client} case study`, description: describe(p), path: `/work/${p.slug}` });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const facts = [
    { label: "Client", value: p.client },
    { label: "Industry", value: p.industry },
    { label: "City", value: p.city },
    { label: "Year", value: p.year ? String(p.year) : undefined },
    { label: "Role", value: p.role },
    { label: "Duration", value: p.duration },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));

  return (
    <CaseStage>
      <CaseStudyView slug={p.slug} client={p.client} />
      <JsonLd data={creativeWorkSchema(p)} />

      <div className={styles.bar} data-bar="">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-3 text-ink no-underline"
          aria-label="Rishi Yadav, home"
        >
          <Monogram />
          <span aria-hidden="true" className="font-display text-base font-semibold">
            Rishi Yadav
          </span>
        </Link>
        <Link href="/work" className="btn btn-primary min-h-11 px-4 py-2">
          <ArrowLeft aria-hidden="true" className="size-3.5" /> All work
        </Link>
      </div>

      <article>
        <CaseFilm project={p} />

        <div className={styles.shot} data-shot="" data-turn="">
          <div className={styles.card}>
            <Image
              src={p.screenshots.desktop}
              alt={p.screenshots.desktopAlt}
              fill
              preload
              sizes="(min-width: 861px) 44vw, 84vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <header className={`${styles.cover} ${styles.dark}`} data-sec="">
          <h1 className={styles.name}>
            <ProjectName name={p.client} />
          </h1>
          <div className={styles.facts}>
            <p className={styles.kicker}>
              Project {two(i + 1)} / {projects.length}
              <br />
              {p.stack.length > 0 ? p.stack.join(" / ") : p.industry}
            </p>
            <p className={styles.what}>{p.summary}</p>
            <div className={styles.links}>
              {p.url && (
                <ButtonLink href={p.url} className="min-h-11 px-4 py-2">
                  Live site <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">{host(p.url)} (opens in a new tab)</span>
                </ButtonLink>
              )}
              {p.links?.map((l) => (
                <ButtonLink key={l.url} href={l.url} variant="secondary" className="min-h-11 px-4 py-2">
                  {l.label} <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">{host(l.url)} (opens in a new tab)</span>
                </ButtonLink>
              ))}
            </div>
          </div>
        </header>

        <section
          aria-label={p.problem ? "The problem" : "About the project"}
          data-sec=""
          className={`${styles.statement} ${styles.dark}`}
        >
          <p data-statement="">
            {statement(p)
              .split(" ")
              .map((w, n) => (
                <span key={n}>
                  {n > 0 && " "}
                  <span data-word="">{w}</span>
                </span>
              ))}
          </p>
        </section>

        <section aria-labelledby="built" className={styles.dark}>
          <h2 id="built" className="sr-only">
            What I built
          </h2>
          <ol className={styles.points} data-points="">
            {p.built.map((b, n) => (
              <li key={b} className={styles.point} data-sec="" data-point={n % 2 ? "right" : "left"}>
                <div>
                  <span aria-hidden="true" className={styles.numeral}>
                    {n + 1}
                  </span>
                  <h3>{b}</h3>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="details" data-panel="" className={`${styles.panel} ${styles.details}`}>
          <Breadcrumbs
            items={[
              { name: "Work", path: "/work" },
              { name: p.client, path: `/work/${p.slug}` },
            ]}
          />
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-8">
              <h2 id="details" className="text-4xl md:text-6xl">
                The details
              </h2>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 border-t border-line md:mt-16 md:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
                {facts.map((m) => (
                  <div key={m.label} className="border-b border-line py-5">
                    <dt className="text-xs text-muted uppercase">{m.label}</dt>
                    <dd className="mt-1 text-lg leading-tight font-semibold text-ink">{m.value}</dd>
                  </div>
                ))}
              </dl>

              {p.metrics && p.metrics.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-2xl">Results</h3>
                  <dl className="mt-5 grid gap-8 sm:grid-cols-2">
                    {p.metrics.map((r) => (
                      <div key={r.label}>
                        <dt className="text-xs text-muted uppercase">{r.label}</dt>
                        <dd className="mt-2 font-display text-5xl leading-none font-semibold text-ink">
                          {r.value}
                        </dd>
                        {r.note && <dd className="mt-3 text-sm text-muted">{r.note}</dd>}
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {p.stack.length > 0 && (
                <div className="mt-12">
                  <h3 className="mb-4 text-2xl">Stack</h3>
                  <StackBadges items={p.stack} />
                </div>
              )}

              {p.architecture && (
                <div className="mt-12">
                  <h3 className="text-2xl">Architecture</h3>
                  <dl className="mt-5 grid gap-8 lg:grid-cols-3">
                    {(
                      [
                        ["How it works", p.architecture.what],
                        ["Why this way", p.architecture.why],
                        ["Trade-offs", p.architecture.tradeoffs],
                      ] as const
                    ).map(([label, text]) => (
                      <div key={label}>
                        <dt className="font-semibold text-ink">{label}</dt>
                        <dd className="mt-2 text-[1.0625rem] leading-snug text-ink-2">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {p.testimonial && <Testimonial {...p.testimonial} className="mt-14" />}

              {p.region === "Narnaul" && (
                <p className="mt-12 flex items-start gap-2 text-[0.9375rem] text-ink-2">
                  <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-text" />
                  <span>
                    Based in Narnaul?{" "}
                    <Link href="/website-developer-narnaul" className="text-accent-text underline">
                      See how I work with local businesses
                    </Link>
                    .
                  </span>
                </p>
              )}
            </div>

            <figure className="mx-auto w-full max-w-[15rem] md:col-span-3 md:col-start-10 md:max-w-[16rem]">
              <ScreenshotFrame
                src={p.screenshots.mobile}
                alt={p.screenshots.mobileAlt}
                device="phone"
                sizes="(min-width: 768px) 256px, 240px"
              />
              <figcaption className="mt-3 text-sm text-muted">The home page on a phone.</figcaption>
            </figure>
          </div>
        </section>
      </article>

      <nav aria-label="More case studies" data-panel="" className={`${styles.panel} ${styles.next}`}>
        <div className="flex min-h-11 items-center justify-between gap-4 text-base">
          <p>Next project</p>
          <Link
            href={`/work/${prev.slug}`}
            className="inline-flex min-h-11 items-center text-muted no-underline hover:text-ink"
          >
            <span className="link-draw">Previous: {prev.client}</span>
          </Link>
        </div>
        <div className={styles.nextGrid}>
          <Link href={`/work/${next.slug}`} tabIndex={-1} aria-hidden="true" className={styles.nextShot}>
            <Image
              src={next.screenshots.desktop}
              alt=""
              fill
              sizes="(min-width: 861px) 45vw, 100vw"
              className="object-cover object-top"
            />
          </Link>
          <div>
            <h2 className="leading-[0.95]">
              <ProjectName name={next.client} />
            </h2>
            <p className="mt-5 max-w-md text-lg leading-tight">{next.summary}</p>
            <ButtonLink href={`/work/${next.slug}`} variant="secondary" className="mt-6">
              Open project <ArrowRight aria-hidden="true" className="size-4" />
              <span className="sr-only">: {next.client}</span>
            </ButtonLink>
          </div>
        </div>
      </nav>
    </CaseStage>
  );
}
