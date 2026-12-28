"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import styles from "./Hero.module.css";

const WORDS = [
  "Forward deployed engineer",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Postgres",
  "LLM features",
];
const UNIT = WORDS.map((w) => `${w}\u00a0\u00a0•\u00a0\u00a0`).join("");
const SPEED = 55; // path units per second

const shapes = [
  {
    id: "wide",
    box: "0 0 1440 420",
    d: "M-80 108C190 96 330 232 590 232S850 206 1000 208S1260 344 1540 336",
    className: styles.ribbonWide,
  },
  {
    id: "narrow",
    box: "0 0 390 260",
    d: "M-60 66C60 40 90 140 195 142S300 118 450 214",
    className: styles.ribbonNarrow,
  },
];

/**
 * A band of skills whose text slides along its curve. Only the shape that is on screen animates,
 * and only while the hero is in view. Reduced motion or no JS: the same band, still.
 */
export function HeroRibbon() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const paths = Array.from(el.querySelectorAll("textPath"));
        let offset = 0;
        const tick = (_: number, delta: number) => {
          offset += (Math.min(delta, 60) / 1000) * SPEED;
          for (const p of paths) {
            // Zero while this shape is hidden; measured live so a font swap or resize can't break the loop.
            const unit = (p.firstElementChild as SVGTSpanElement).getComputedTextLength();
            if (unit) p.setAttribute("startOffset", (-(offset % unit)).toFixed(2));
          }
        };
        const io = new IntersectionObserver(([entry]) => {
          gsap.ticker.remove(tick);
          if (entry.isIntersecting) gsap.ticker.add(tick);
        });
        io.observe(el);
        return () => {
          io.disconnect();
          gsap.ticker.remove(tick);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className={styles.ribbon}>
      {shapes.map((s) => (
        <svg key={s.id} viewBox={s.box} className={s.className}>
          <path id={`hero-ribbon-${s.id}`} d={s.d} className={styles.band} />
          <text dy="0.35em" className={styles.ribbonText}>
            <textPath href={`#hero-ribbon-${s.id}`}>
              <tspan>{UNIT}</tspan>
              <tspan>{UNIT}</tspan>
            </textPath>
          </text>
        </svg>
      ))}
    </div>
  );
}
