"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK, FINE_POINTER } from "./gsap";

type Props = {
  /** One entry per line, e.g. ["Rishi", "Yadav"]. */
  lines: string[];
  className?: string;
  lineClassName?: string;
  /** Element to render as. Defaults to a div; use "h1" for the hero. */
  as?: "h1" | "h2" | "div" | "p";
  id?: string;
  /** Accessible text. Defaults to the lines joined with spaces. */
  label?: string;
};

const BASE = 70; // condensed resting width
const PEAK = 125; // widest the axis allows
const RADIUS = 260; // px: how far the cursor's pull reaches

/**
 * Huge capitals that breathe. Each letter sits on the font's width axis:
 *   - on load, letters arrive stretched wide and settle condensed (CSS, so no JS wait);
 *   - with a mouse, letters near the cursor swell wide, like a lens passing over them;
 *   - on touch screens, a single wave runs through the word after it lands, and again on tap.
 * Reduced motion: static, condensed type.
 */
export function KineticText({ lines, className = "", lineClassName = "", as = "div", id, label }: Props) {
  const root = useRef<HTMLElement>(null);
  const Tag = as;
  let i = 0;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const letters = Array.from(el.querySelectorAll<HTMLElement>(".kin-letter"));
      // A plain object per letter that GSAP tweens; we copy its value into the CSS variable.
      const state = letters.map(() => ({ w: BASE }));
      const apply = (k: number) => letters[k].style.setProperty("--w", state[k].w.toFixed(1));
      const tweens = letters.map((_, k) =>
        gsap.quickTo(state[k], "w", { duration: 0.6, ease: "power3.out", onUpdate: () => apply(k) }),
      );

      const mm = gsap.matchMedia();

      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        let frame = 0;
        let px = -9999;
        let py = -9999;
        const update = () => {
          frame = 0;
          letters.forEach((letter, k) => {
            const r = letter.getBoundingClientRect();
            const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
            const t = Math.max(0, 1 - d / RADIUS);
            tweens[k](BASE + (PEAK - BASE) * t * t);
          });
        };
        const onMove = (e: PointerEvent) => {
          px = e.clientX;
          py = e.clientY;
          if (!frame) frame = requestAnimationFrame(update);
        };
        const onLeave = () => tweens.forEach((t) => t(BASE));
        window.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("pointerleave", onLeave);
        return () => {
          window.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          cancelAnimationFrame(frame);
        };
      });

      mm.add(`${MOTION_OK} and not ${FINE_POINTER}`, () => {
        const wave = (delay = 0) =>
          gsap
            .timeline({ delay })
            .to(state, {
              w: PEAK - 15,
              duration: 0.45,
              ease: "power2.out",
              stagger: { each: 0.05 },
              onUpdate: () => letters.forEach((_, k) => apply(k)),
            })
            .to(
              state,
              {
                w: BASE,
                duration: 0.7,
                ease: "power3.inOut",
                stagger: { each: 0.05 },
                onUpdate: () => letters.forEach((_, k) => apply(k)),
              },
              0.25,
            );
        const first = wave(1.6);
        const onTap = () => wave();
        el.addEventListener("pointerdown", onTap);
        return () => {
          first.kill();
          el.removeEventListener("pointerdown", onTap);
        };
      });
    },
    { scope: root },
  );

  return (
    <Tag ref={root as never} id={id} className={`kin-in ${className}`}>
      {/* Lines come first so :nth-child/odd/even styling on them counts from 1. */}
      {lines.map((line, l) => (
        <span key={l} aria-hidden="true" className={`block whitespace-nowrap ${lineClassName}`}>
          {Array.from(line).map((ch, c) =>
            ch === " " ? (
              <span key={c} className="inline-block w-[0.22em]" />
            ) : (
              <span key={c} className="kin-letter" style={{ "--i": i++ } as React.CSSProperties}>
                {ch}
              </span>
            ),
          )}
        </span>
      ))}
      <span className="sr-only">{label ?? lines.join(" ")}</span>
    </Tag>
  );
}
