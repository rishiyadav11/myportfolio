import Image from "next/image";
import { site } from "@/content/site";
import { KineticText } from "./motion/KineticText";
import { HeroRibbon } from "./home/HeroRibbon";
import styles from "./home/Hero.module.css";

const BADGE = "Scope · Build · Ship · Support ·\u00a0";

/*
 * Home hero: one full screen. The name sits either side of the portrait (above it on phones),
 * and a ribbon of skills runs across the page behind him.
 * Back to front: glow, ribbon, name, portrait, small print.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className={`${styles.hero} -mt-(--header-h)`}>
      <p className={`${styles.tagline} font-display`}>
        I find the real problem,
        <br />
        then ship the fix.
      </p>

      <KineticText
        as="h1"
        id="hero-title"
        label="Rishi Yadav, forward deployed engineer"
        lines={["Rishi", "Yadav"]}
        className={`display-x select-none ${styles.name}`}
      />

      <div className={styles.figure}>
        <span aria-hidden="true" className={styles.glow} />
        <HeroRibbon />
        <Image
          src="/rishi-cutout.webp"
          alt={site.photo.alt}
          width={963}
          height={1237}
          preload
          fetchPriority="high"
          sizes="(min-width: 768px) 60vh, 110vw"
          className={styles.portrait}
        />
      </div>

      <div aria-hidden="true" className={styles.badge}>
        <svg viewBox="0 0 120 120" className="spin-slow size-full">
          <path id="hero-badge" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" fill="none" />
          <text className={styles.badgeText}>
            <textPath href="#hero-badge" textLength={286} lengthAdjust="spacing">
              {BADGE}
            </textPath>
          </text>
        </svg>
        <span className={styles.plus} />
      </div>

      <p className={styles.meta}>
        {site.availability && (
          <span className="flex items-center justify-end gap-2">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {site.availability}
          </span>
        )}
        <span className="block">Portfolio © {new Date().getFullYear()}</span>
      </p>
    </section>
  );
}
