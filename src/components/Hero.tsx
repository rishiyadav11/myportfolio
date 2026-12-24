import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "./Container";
import { KineticText } from "./motion/KineticText";
import { RotatingWord } from "./motion/RotatingWord";
import { TrackedLink } from "./TrackedLink";

/*
 * Home hero. The name is the graphic: full-width condensed capitals whose letters swell
 * as the cursor passes. Under it, one sentence with a verb that decodes itself in a loop,
 * walking through how a forward deployed engineer works: scope, build, ship, support.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-6 md:pt-4">
      <Container>
        {/* Status strip */}
        <div
          className="fade-in flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-[1.5px] border-ink pb-3 font-mono text-[0.7rem] tracking-wide text-ink-2 uppercase md:text-xs"
          style={{ "--d": "60ms" } as React.CSSProperties}
        >
          <span>{site.role} / React · Next.js · TypeScript</span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="blink size-2 rounded-full bg-accent" />
            {site.availability ?? "Based in India"}
          </span>
        </div>
      </Container>

      {/* The name, edge to edge */}
      <div className="relative px-3 pt-6 md:px-6 md:pt-8">
        <KineticText
          as="h1"
          id="hero-title"
          label="Rishi Yadav, forward deployed engineer"
          lines={["Rishi", "Yadav"]}
          className="display-x text-ink select-none"
          lineClassName="text-[31vw] md:text-[min(23vw,30rem)] md:even:pl-[26vw] md:even:-mt-[0.5vw]"
        />

        {/* Photo card, tilted, tucked against the second line */}
        <figure
          className="fade-in absolute top-[3%] right-3 w-[24vw] max-w-56 rotate-[6deg] border-[1.5px] border-ink bg-surface p-1.5 shadow-[0_20px_40px_-18px_rgb(0_0_0/0.5)] md:top-auto md:right-auto md:bottom-[2%] md:left-6 md:w-[15vw] md:max-w-60 md:-rotate-[4deg]"
          style={{ "--d": "900ms" } as React.CSSProperties}
        >
          <div className="aspect-[4/5] overflow-hidden bg-surface-2">
            <Image
              src={site.photo.src}
              alt={site.photo.alt}
              width={site.photo.width}
              height={site.photo.height}
              priority
              sizes="(min-width: 768px) 15vw, 24vw"
              className="size-full object-cover object-top grayscale-[35%]"
            />
          </div>
          <figcaption className="flex justify-between pt-1.5 font-mono text-[0.6rem] text-muted uppercase md:text-[0.65rem]">
            <span>Rishi</span>
            <span>IST</span>
          </figcaption>
        </figure>
      </div>

      <Container className="relative pt-8 pb-14 md:pt-10 md:pb-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <p
            className="fade-in font-display text-[2rem] leading-[1.02] font-extrabold tracking-tight [font-stretch:85%] sm:text-5xl md:col-span-8 md:text-[3.6rem]"
            style={{ "--d": "700ms" } as React.CSSProperties}
          >
            I find the real problem behind the request, then{" "}
            <RotatingWord
              words={["scope", "build", "ship", "support"]}
              className="inline-block min-w-[4.2ch] font-light text-accent-text [font-stretch:125%]"
            />{" "}
            the fix with the people who need it.
          </p>
          <div
            className="fade-in flex flex-wrap gap-3 md:col-span-4 md:justify-end"
            style={{ "--d": "850ms" } as React.CSSProperties}
          >
            <Link href="/contact" className="btn btn-primary min-h-13 px-6">
              Start a project <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="#work-title" className="btn btn-secondary min-h-13 px-6">
              See the work <ArrowDown aria-hidden="true" className="size-4" />
            </Link>
            <p className="flex w-full flex-wrap items-center gap-x-2 text-[0.9375rem] text-muted md:justify-end">
              Hiring?
              <TrackedLink
                href={site.resumePdf}
                event="resume_download"
                download
                className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                Download my resume
              </TrackedLink>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
