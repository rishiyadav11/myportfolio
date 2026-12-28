"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { getProject } from "@/content/projects";
import { gsap, useGSAP, MOTION_OK } from "@/components/motion/gsap";
import css from "./AboutStatement.module.css";

// Real project screenshots fanned out behind the portrait.
const shots = ["happy-laptops-repair", "reviewboost-ai", "rb-health-club", "goyal-netra"]
  .map((slug) => getProject(slug))
  .filter((p) => p !== undefined);

function Word({ text, className }: { text: string; className: string }) {
  return (
    <span className={`${css.word} ${className}`} data-word>
      <span className="sr-only">{text} </span>
      <span aria-hidden="true">
        {Array.from(text).map((ch, i) => (
          <span key={i} data-letter className={css.letter}>
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
    </span>
  );
}

export function AboutStatement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Letters arrive tall and settle, tied to scroll.
        gsap.utils.toArray<HTMLElement>("[data-word]").forEach((word, i) => {
          gsap.from(word.querySelectorAll("[data-letter]"), {
            yPercent: 45,
            scaleY: 1.7,
            opacity: 0,
            transformOrigin: "50% 100%",
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: { trigger: word, start: "top 100%", end: i ? "top 86%" : "top 62%", scrub: 0.6 },
          });
        });
        // The screenshots slide out from behind the portrait.
        gsap.from("[data-shot]", {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 0.8,
          ease: "none",
          scrollTrigger: { trigger: "[data-stack]", start: "top 85%", end: "center 50%", scrub: 0.6 },
        });
        gsap.fromTo(
          "[data-stack]",
          { yPercent: 7 },
          {
            yPercent: -7,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className={css.section}>
      <h2 id="about-title" className="contents">
        <Word text="Find it." className={css.first} />
        <Word text="Fix it." className={css.second} />
      </h2>

      <p className={`${css.copy} ${css.topRight}`}>
        I sit with the people who have a business problem and work out what will actually help.
      </p>

      <div className={css.stack} data-stack>
        {shots.map((p, i) => (
          <div key={p.slug} data-shot className={css.shot} data-i={i}>
            <Image src={p.screenshots.desktop} alt="" fill sizes="(min-width: 768px) 24vw, 50vw" />
          </div>
        ))}
        <div className={css.photo}>
          <Image src={site.photo.src} alt={site.photo.alt} fill sizes="(min-width: 768px) 28vw, 62vw" />
        </div>
      </div>

      <div className={`${css.copy} ${css.bottomLeft}`}>
        <p>
          Then I ship it, front end to database, and stay until it&apos;s used. Based in {site.location.locality},{" "}
          {site.location.region}, studying Computer Science (AI &amp; ML), {site.education.period}.
        </p>
        <Link href="/about" className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-ink no-underline">
          <span className="link-draw">More about me</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
