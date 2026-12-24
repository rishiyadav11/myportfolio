import { projects, liveProjects, industries } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/Container";
import { PageMast } from "@/components/PageMast";
import { ProjectGrid, type GridProject } from "@/components/ProjectGrid";
import { CTASection } from "@/components/CTASection";
import { PrivateWork } from "@/components/PrivateWork";

export const metadata = pageMetadata({
  title: "Case studies",
  description:
    "Case studies from Rishi Yadav, forward deployed engineer: web apps, dashboards, an AI tool and sites in production, each with what was built and the stack behind it.",
  path: "/work",
});

export default function WorkPage() {
  const items: GridProject[] = projects.map(
    ({ slug, client, industry, city, year, url, summary, screenshots, metrics, testimonial }) => ({
      slug,
      client,
      industry,
      city,
      year,
      url,
      summary,
      screenshots,
      metrics,
      testimonial,
    }),
  );

  return (
    <>
      {/* No overflow-hidden here: it would stop the preview panel in ProjectGrid from sticking. */}
      <PageMast
        word="Work"
        meta={["Index", `${projects.length} projects`, `${liveProjects.length} live`, "2023 – now"]}
        crumbs={[{ name: "Work", path: "/work" }]}
        title={
          <>
            Real businesses, real problems, <em>all of it shipped</em>
          </>
        }
        intro="Each one started with someone describing what was going wrong. Open any of them on your phone, then read what the problem was, what I built and the stack behind it."
      />
      <section className="relative pt-4 pb-16 md:pb-24">
        <Container className="relative">
          <div className="mt-6">
            <ProjectGrid projects={items} industries={industries} />
          </div>
          <PrivateWork />
        </Container>
      </section>
      <CTASection />
    </>
  );
}
