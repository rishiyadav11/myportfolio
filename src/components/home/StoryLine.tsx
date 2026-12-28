"use client";

import { useRef } from "react";
import { confirmedAchievements, confirmedExperience } from "@/content/experience";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/components/motion/gsap";
import css from "./StoryLine.module.css";

// Oldest first. The achievement (Sep 2023) predates every role that follows it.
const entries = [
  ...confirmedAchievements().map((a) => ({ label: "Achievement", heading: a.title, text: a.detail })),
  ...confirmedExperience()
    .reverse()
    .map((r) => {
      const own = r.org === "Self-employed";
      return {
        label: own ? r.period : `${r.title}, ${r.period}`,
        heading: own ? r.title : r.org,
        text: r.points[0],
      };
    }),
];

/** S-curve that leans towards each entry; on narrow screens a gentle wave down the left edge. */
function buildPath(box: HTMLElement, items: HTMLElement[]) {
  const w = box.clientWidth;
  const h = box.clientHeight;
  const wide = w >= 768;
  const pts = items.map((el, i) => ({
    x: wide ? w * (i % 2 ? 0.59 : 0.41) : i % 2 ? 26 : 10,
    y: el.offsetTop + Math.min(el.offsetHeight * 0.45, 110),
  }));
  const start = { x: wide ? w * 0.41 : 10, y: 10 };
  const end = { x: w / 2, y: h - 10 };
  let d = `M${start.x} ${start.y}`;
  let prev = start;
  for (const p of [...pts, end]) {
    const mid = (prev.y + p.y) / 2;
    d += `C${prev.x} ${mid} ${p.x} ${mid} ${p.x} ${p.y}`;
    prev = p;
  }
  return d;
}

export function StoryLine() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const box = root.current;
      if (!box) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-entry]", box);
      const [rail, line] = gsap.utils.toArray<SVGPathElement>("path", box);
      const dot = box.querySelector<HTMLElement>("[data-dot]")!;
      let total = 0;
      // Length of the path at each height, so the tip can follow the scroll position exactly.
      let table: { y: number; x: number; len: number }[] = [];

      const measure = () => {
        const d = buildPath(box, items);
        rail.setAttribute("d", d);
        line.setAttribute("d", d);
        total = line.getTotalLength();
        const n = Math.max(200, Math.round(total / 8));
        table = Array.from({ length: n + 1 }, (_, i) => {
          const len = (total * i) / n;
          const p = line.getPointAtLength(len);
          return { x: p.x, y: p.y, len };
        });
      };
      const draw = (progress: number) => {
        const y = 10 + progress * (box.clientHeight - 20);
        let lo = 0;
        let hi = table.length - 1;
        while (lo < hi) {
          const m = (lo + hi) >> 1;
          if (table[m].y < y) lo = m + 1;
          else hi = m;
        }
        const p = table[lo];
        line.style.strokeDasharray = `${total}`;
        line.style.strokeDashoffset = `${total - p.len}`;
        dot.style.transform = `translate(${p.x}px, ${p.y}px)`;
        items.forEach((el) => el.toggleAttribute("data-reached", y > el.offsetTop - 20));
      };

      const mm = gsap.matchMedia();
      mm.add({ ok: MOTION_OK, still: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        measure();
        box.dataset.ready = "";
        if (ctx.conditions?.still) {
          draw(1);
          const ro = new ResizeObserver(() => {
            measure();
            draw(1);
          });
          ro.observe(box);
          return () => ro.disconnect();
        }
        const st = ScrollTrigger.create({
          trigger: box,
          start: "top 62%",
          end: "bottom 62%",
          onUpdate: (self) => draw(self.progress),
          onRefresh: (self) => {
            measure();
            draw(self.progress);
          },
        });
        draw(st.progress);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="experience" aria-labelledby="experience-title" className="px-(--edge) pt-28 md:pt-40">
      <h2
        id="experience-title"
        className="display-x mb-10 text-[clamp(2.75rem,8.2vw,9rem)] md:text-center"
      >
        The story so far.
      </h2>
      <div ref={root} className={css.box}>
        <svg aria-hidden="true" className={css.svg}>
          <path className={css.rail} />
          <path className={css.line} />
        </svg>
        <span aria-hidden="true" data-dot className={css.dot} />
        <ol className={css.list}>
          {entries.map((e) => (
            <li key={e.heading} data-entry className={css.entry}>
              <p className="mb-2 text-base leading-tight">{e.label}</p>
              <h3 className="text-[clamp(1.75rem,4.2vw,4.5rem)] leading-[0.98]">{e.heading}</h3>
              <p className={css.text}>{e.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
