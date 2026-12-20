"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "./gsap";

type Row = { words: string[]; outline?: boolean; reverse?: boolean };

/**
 * Endless rows of huge words that drift sideways. Scrolling pushes them faster; scrolling
 * back up flips their direction, so the page feels like it reacts to your hand.
 * Built on transforms only, so it stays smooth on phones. Reduced motion: still rows.
 */
export function VelocityMarquee({ rows, className = "", label }: { rows: Row[]; className?: string; label: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const loops = gsap.utils.toArray<HTMLElement>("[data-track]").map((track) => {
          const reverse = track.dataset.reverse === "true";
          // Each track holds two identical copies; moving by -50% loops seamlessly.
          return gsap.fromTo(
            track,
            { xPercent: reverse ? -50 : 0 },
            { xPercent: reverse ? 0 : -50, duration: 38, ease: "none", repeat: -1 },
          );
        });

        let direction = 1;
        const boost = { v: 1 };
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            if (self.direction !== direction) direction = self.direction;
            const speed = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 350);
            gsap.to(boost, {
              v: speed,
              duration: 0.2,
              overwrite: true,
              onUpdate: () => loops.forEach((l) => l.timeScale(boost.v * direction)),
              onComplete: () =>
                gsap.to(boost, {
                  v: 1,
                  duration: 1.2,
                  ease: "power2.out",
                  onUpdate: () => loops.forEach((l) => l.timeScale(boost.v * direction)),
                }),
            });
          },
        });
        return () => {
          st.kill();
          loops.forEach((l) => l.kill());
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`overflow-hidden ${className}`}>
      <p className="sr-only">{label}</p>
      {rows.map((row, r) => {
        const items = row.words.map((w, k) => (
          <span key={k} className="flex items-center gap-[0.35em] pr-[0.35em]">
            <span className={row.outline ? "text-outline" : ""}>{w}</span>
            <Star />
          </span>
        ));
        return (
          <div key={r} aria-hidden="true" className="flex w-max" data-track data-reverse={row.reverse ? "true" : "false"}>
            <div className="flex">{items}</div>
            <div className="flex">{items}</div>
          </div>
        );
      })}
    </div>
  );
}

/** Four-point star used as the separator. Inherits the text colour of its row. */
function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-[0.55em] shrink-0 text-accent" aria-hidden="true">
      <path d="M12 0c.9 6.6 4.8 10.6 12 12-7.2 1.4-11.1 5.4-12 12-.9-6.6-4.8-10.6-12-12C7.2 10.6 11.1 6.6 12 0Z" fill="currentColor" />
    </svg>
  );
}
