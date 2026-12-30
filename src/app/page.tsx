import type { Metadata } from "next";
import { getProject } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { personSchema, websiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/Hero";
import { WorkCarousel, type WorkCarouselItem } from "@/components/home/WorkCarousel";
import { SkillsFall } from "@/components/home/SkillsFall";
import { AboutStatement } from "@/components/home/AboutStatement";
import { StoryLine } from "@/components/home/StoryLine";
import { ProofCards } from "@/components/home/ProofCards";
import { ContactBlock } from "@/components/home/ContactBlock";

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
  "yes-quote",
  "reviewboost-ai",
  "rb-health-club",
  "revonix-labs",
  "pariksha-career-institute",
  "vijay-hospital",
];

export default function HomePage() {
  const work: WorkCarouselItem[] = REEL.map(getProject)
    .filter((p) => p !== undefined)
    .map((p) => ({
      slug: p.slug,
      name: p.client.replace(" repair tracker", " Repairs"),
      summary: p.summary,
      stack: p.stack.slice(0, 3),
      image: p.screenshots.desktop,
      alt: p.screenshots.desktopAlt,
      url: p.url,
    }));

  // WorkCarousel and SkillsFall pin with position: sticky, so don't wrap them in anything with overflow hidden.
  return (
    <>
      <JsonLd data={[personSchema(), websiteSchema()]} />
      <Hero />
      <WorkCarousel items={work} />
      <SkillsFall />
      <AboutStatement />
      <StoryLine />
      <ProofCards />
      <ContactBlock />
    </>
  );
}
