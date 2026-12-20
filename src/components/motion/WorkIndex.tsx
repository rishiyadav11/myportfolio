"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, MOTION_OK, FINE_POINTER } from "./gsap";

export type WorkItem = {
  slug: string;
  name: string;
  kind: string;
  stack: string;
  image: string;
  alt: string;
};

/**
 * The project index. Big condensed names in rows.
 * With a mouse: a screenshot floats after the cursor, tilting with its speed, and swaps as you
 * move between rows. On touch screens the screenshot sits inside each row instead, so nothing
 * depends on hover.
 */
export function WorkIndex({ items }: { items: WorkItem[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const box = root.current?.querySelector<HTMLElement>("[data-preview]");
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]");
        const shots = gsap.utils.toArray<HTMLElement>("[data-shot]");
        if (!box) return;

        gsap.set(box, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
        const xTo = gsap.quickTo(box, "x", { duration: 0.55, ease: "power3.out" });
        const yTo = gsap.quickTo(box, "y", { duration: 0.55, ease: "power3.out" });
        const rTo = gsap.quickTo(box, "rotation", { duration: 0.8, ease: "power3.out" });
        let lastX = 0;

        const onMove = (e: PointerEvent) => {
          xTo(e.clientX);
          yTo(e.clientY);
          rTo(gsap.utils.clamp(-14, 14, (e.clientX - lastX) * 0.6));
          lastX = e.clientX;
        };

        const show = (k: number) => {
          shots.forEach((s, j) =>
            gsap.to(s, {
              clipPath: j === k ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
              duration: 0.5,
              ease: "expo.out",
              overwrite: true,
            }),
          );
          gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "expo.out", overwrite: "auto" });
        };
        const hide = () => gsap.to(box, { autoAlpha: 0, scale: 0.6, duration: 0.35, ease: "power2.out", overwrite: "auto" });

        const offs = rows.map((row, k) => {
          const enter = () => show(k);
          row.addEventListener("pointerenter", enter);
          return () => row.removeEventListener("pointerenter", enter);
        });
        const list = root.current!.querySelector("ul")!;
        // Scrolling moves the list out from under a still cursor without any pointer event,
        // so check on scroll too.
        const onScroll = () => {
          if (!list.matches(":hover")) hide();
        };
        list.addEventListener("pointerleave", hide);
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
          offs.forEach((off) => off());
          list.removeEventListener("pointerleave", hide);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("scroll", onScroll);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <ul data-reveal-stagger className="border-t-[1.5px] border-ink">
        {items.map((p, k) => (
          <li key={p.slug} data-row className="border-b border-line">
            <Link
              href={`/work/${p.slug}`}
              className="group relative isolate grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 py-6 no-underline md:gap-x-8 md:py-8"
            >
              {/* Hover fill sweeping up from the bottom of the row */}
              <span
                aria-hidden="true"
                className="absolute inset-x-[-1rem] inset-y-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100 md:inset-x-[-2rem]"
              />
              <span className="self-start pt-2 font-mono text-xs text-muted transition-colors group-hover:text-accent-ink md:text-sm">
                {String(k + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="display-x block text-[13vw] leading-[0.85] text-ink transition-[font-stretch,color] duration-500 ease-[var(--ease-out-expo)] group-hover:text-accent-ink sm:text-[9vw] lg:text-[6.5rem] [@media(hover:hover)]:group-hover:[font-stretch:100%]">
                  {p.name}
                </span>
                <span className="mt-2 block text-sm text-muted transition-colors group-hover:text-accent-ink/80 md:text-base">
                  {p.kind} <span className="hidden font-mono text-xs sm:inline">· {p.stack}</span>
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-7 text-ink transition-[transform,color] duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-accent-ink md:size-10"
              />
              {/* Touch screens: the screenshot lives in the row. */}
              <span className="col-span-3 block overflow-hidden rounded-md border border-line [@media(hover:hover)_and_(pointer:fine)]:hidden">
                <Image
                  src={p.image}
                  alt={p.alt}
                  width={1280}
                  height={800}
                  sizes="100vw"
                  className="aspect-[16/10] h-auto w-full object-cover object-top"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Mouse: one floating frame that follows the cursor; screenshots stacked inside it. */}
      <div
        data-preview
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden aspect-[16/10] w-[26rem] overflow-hidden rounded-lg border-[1.5px] border-ink bg-surface shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{ visibility: "hidden" }}
      >
        {items.map((p) => (
          <div key={p.slug} data-shot className="absolute inset-0" style={{ clipPath: "inset(100% 0% 0% 0%)" }}>
            <Image src={p.image} alt="" width={832} height={520} sizes="26rem" className="size-full object-cover object-top" />
          </div>
        ))}
      </div>
    </div>
  );
}
