"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/components/motion/gsap";
import styles from "./case.module.css";

/**
 * Scroll driver for a case study. The markup is static; this only writes CSS variables:
 *
 *   --in / --t   on each backdrop scene: wiped in (0–1) and progress while on screen (0–1)
 *   --turn       on the screenshot and the shade: -1 while text is on the left, 1 on the right
 *   --dim        on the screenshot while the statement is read
 *
 * Without JS or with reduced motion the screenshot scrolls away with the cover and the
 * backdrop stays on its first scene.
 */
export function CaseStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = <T extends HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));

      // The bar follows the site theme over the panels and stays light on dark over the stage.
      const bar = q("[data-bar]")[0];
      const over = new Set<Element>();
      q("[data-panel]").forEach((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 36px",
          end: "bottom 36px",
          onToggle: (st) => {
            if (st.isActive) over.add(el);
            else over.delete(el);
            bar?.toggleAttribute("data-over", over.size > 0);
          },
        }),
      );

      const mm = gsap.matchMedia();
      mm.add({ ok: MOTION_OK, small: "(max-width: 860px)" }, (ctx) => {
        if (!ctx.conditions?.ok) return;
        const small = ctx.conditions.small;
        root.setAttribute("data-live", "");

        const [cover] = q("[data-sec]");
        const sections = q("[data-sec]");
        const scenes = q("[data-scene]");
        const shot = q("[data-shot]");
        const turners = q("[data-turn]");
        const statement = q("[data-statement]")[0];
        const points = q("[data-point]");
        const list = q("[data-points]")[0];

        gsap.fromTo(
          scenes[0],
          { "--t": 0 },
          {
            "--t": 1,
            ease: "none",
            scrollTrigger: { trigger: cover, start: "top top", end: "bottom top", scrub: 0.6 },
          },
        );
        gsap.fromTo(
          shot,
          { "--scrim": 1 },
          {
            "--scrim": 0,
            ease: "none",
            scrollTrigger: { trigger: cover, start: "top top", end: "60% top", scrub: true },
          },
        );

        scenes.slice(1).forEach((scene, i) => {
          const sec = sections[i + 1];
          gsap.fromTo(
            scene,
            { "--in": 0 },
            {
              "--in": 1,
              ease: "none",
              scrollTrigger: { trigger: sec, start: "top 80%", end: "top 38%", scrub: 0.5 },
            },
          );
          gsap.fromTo(
            scene,
            { "--t": 0 },
            {
              "--t": 1,
              ease: "none",
              scrollTrigger: { trigger: sec, start: "top 80%", end: "bottom top", scrub: 0.6 },
            },
          );
          // Covered scenes don't need painting.
          ScrollTrigger.create({
            trigger: sec,
            start: "top top-=15%",
            onToggle: (st) => (scenes[i].style.visibility = st.progress > 0 ? "hidden" : ""),
          });
        });

        // Dim as soon as the name starts to cross the screenshot, until the statement has left it.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: cover,
              start: "top top",
              endTrigger: statement,
              end: "bottom 5%",
              scrub: 0.3,
            },
          })
          .fromTo(shot, { "--dim": 0 }, { "--dim": 1, duration: 0.12 }, 0)
          .to(shot, { "--dim": 0, duration: 0.12 }, 0.88);

        gsap.fromTo(
          q("[data-word]"),
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.4,
            scrollTrigger: { trigger: statement, start: "top 72%", end: "bottom 62%", scrub: 0.4 },
          },
        );

        // One timeline for the tilt, so neighbouring points never fight over it.
        const turn = gsap.timeline({
          defaults: { ease: "power1.inOut", duration: 1 },
          scrollTrigger: { trigger: list, start: "top 90%", end: "bottom 60%", scrub: 0.6 },
        });
        points.forEach((p, i) => turn.to(turners, { "--turn": p.dataset.point === "left" ? -1 : 1 }, i));
        turn.to(turners, { "--turn": 0, duration: 0.4 });
        gsap.fromTo(
          q("[data-shade]"),
          { "--shade": 0 },
          {
            "--shade": 1,
            ease: "none",
            scrollTrigger: { trigger: list, start: "top 90%", end: "top 45%", scrub: true },
          },
        );

        points.forEach((p) => {
          const body = p.firstElementChild;
          gsap.fromTo(
            body,
            { opacity: 0 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: body, start: "top 96%", end: "top 74%", scrub: true },
            },
          );
          gsap.fromTo(
            body,
            { opacity: 1 },
            {
              opacity: 0,
              ease: "none",
              immediateRender: false,
              // On phones the text leaves before it reaches the screenshot.
              scrollTrigger: small
                ? { trigger: body, start: "top 54%", end: "top 45%", scrub: true }
                : { trigger: body, start: "bottom 30%", end: "bottom 6%", scrub: true },
            },
          );
        });

        return () => {
          root.removeAttribute("data-live");
          scenes.forEach((s) => (s.style.visibility = ""));
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={styles.run}>
      {children}
    </div>
  );
}
