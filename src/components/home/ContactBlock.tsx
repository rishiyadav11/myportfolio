"use client";

import { useRef, type CSSProperties } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { TrackedLink } from "@/components/TrackedLink";
import { gsap, useGSAP, MOTION_OK } from "@/components/motion/gsap";
import { mailtoLink, site, whatsappLink } from "@/content/site";
import { Extruded } from "./Extruded";
import css from "./ContactBlock.module.css";

const lastPart = (url: string) => url.replace(/\/$/, "").split("/").pop() ?? "";

// Marks on a 24-unit grid.
const links = [
  {
    name: "GitHub",
    handle: `@${lastPart(site.social.github)}`,
    href: site.social.github,
    face: "var(--ink)",
    side: "color-mix(in srgb, var(--ink) 58%, var(--bg))",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    name: "LinkedIn",
    handle: `/in/${lastPart(site.social.linkedin)}`,
    href: site.social.linkedin,
    face: "#2e86f5",
    side: "#1a4f97",
    path: "M2.5 0h19A2.5 2.5 0 0 1 24 2.5v19a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 0 21.5v-19A2.5 2.5 0 0 1 2.5 0ZM5.3 3.3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.55 9.1v11.3h3.5V9.1ZM9.2 9.1v11.3h3.5v-5.9c0-1.7.7-2.7 2.1-2.7s2 1 2 2.7v5.9h3.5v-6.6c0-3.3-1.7-5-4.3-5-1.5 0-2.6.6-3.4 1.7V9.1Z",
  },
  {
    name: "X",
    handle: `@${lastPart(site.social.x)}`,
    href: site.social.x,
    face: "var(--ink)",
    side: "color-mix(in srgb, var(--ink) 58%, var(--bg))",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    name: "WhatsApp",
    handle: site.phone.display,
    href: whatsappLink(),
    event: "whatsapp_click" as const,
    face: "#2bd468",
    side: "#12783a",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  },
];

export function ContactBlock() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-turn]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { rotationY: i % 2 ? 58 : -58, rotationX: 16 },
            {
              rotationY: i % 2 ? -30 : 30,
              rotationX: -8,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="contact"
      aria-labelledby="contact-title"
      className="overflow-clip px-(--edge) pt-20 pb-24 md:pt-28 md:pb-32"
    >
      <h2 id="contact-title" data-reveal className="display-x text-[clamp(2.75rem,9vw,11rem)]">
        Let&apos;s work together.
      </h2>
      <div data-reveal className="mt-7 flex flex-wrap gap-3 md:mt-9">
        <TrackedLink event="email_click" href={mailtoLink()} className="btn btn-secondary text-base md:text-lg">
          {site.email}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </TrackedLink>
        <TrackedLink
          event="resume_download"
          href={site.resumePdf}
          download
          className="btn btn-primary text-base md:text-lg"
        >
          Resume
          <Download aria-hidden="true" className="size-4" />
        </TrackedLink>
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-14 md:mt-28 md:grid-cols-4">
        {links.map((l) => {
          const inner = (
            <>
              <span className={css.scene}>
                <span data-turn className={css.turn}>
                  <span className={css.spin}>
                    <Extruded
                      path={l.path}
                      depth="0.17em"
                      layers={18}
                      className={css.glyph}
                      style={{ "--face": l.face, "--side": l.side } as CSSProperties}
                    />
                  </span>
                </span>
              </span>
              <span className="font-display mt-9 block text-xl font-semibold md:mt-14 md:text-2xl lg:text-3xl">{l.name}</span>
              <span className="mt-1 block text-base text-muted">{l.handle}</span>
            </>
          );
          const cls = `${css.link} text-ink no-underline`;
          return (
            <li key={l.name}>
              {l.event ? (
                <TrackedLink event={l.event} href={l.href} className={cls}>
                  {inner}
                </TrackedLink>
              ) : (
                <a href={l.href} target="_blank" rel="noopener noreferrer me" className={cls}>
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
