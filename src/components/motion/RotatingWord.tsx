"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";

/**
 * A word that cycles through a list, decoding each new word through random characters.
 * Screen readers get the full list once; the cycling span is hidden from them.
 * Reduced motion: shows the first word and stays still.
 */
export function RotatingWord({ words, className = "" }: { words: string[]; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const node = el.current;
    if (!node) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const tl = gsap.timeline({ repeat: -1, delay: 1.4 });
      words.forEach((_, k) => {
        const next = words[(k + 1) % words.length];
        tl.to(node, {
          duration: 0.8,
          scrambleText: { text: next, chars: "▚▞▙▟/\\<>_#", speed: 0.6 },
          ease: "none",
          delay: 1.8,
        });
      });
      return () => tl.kill();
    });
  });

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span ref={el} aria-hidden="true" className={className}>
        {words[0]}
      </span>
    </>
  );
}
