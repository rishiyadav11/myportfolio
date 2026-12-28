"use client";

import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import { Plus, X } from "lucide-react";
import { stack } from "@/content/engineering";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/components/motion/gsap";
import { Extruded } from "./Extruded";
import { skillCards } from "./skillIcons";
import css from "./SkillsFall.module.css";

const total = stack.reduce((n, g) => n + g.items.length, 0);
const rows = Math.ceil(skillCards.length / 2);
const tilts = [-4, 5, 3, -6, 6, -3, -5, 4];

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Angles of the strips that curve the wall out onto the floor, top to bottom. */
const bend = [10, 26, 44, 61, 75];
const strips = bend.map((angle, i) => {
  // Each strip starts where the one above it ends (in strip lengths).
  const before = bend.slice(0, i).map((a) => (a * Math.PI) / 180);
  return {
    "--i": i,
    "--a": `${angle}deg`,
    "--y": before.reduce((s, a) => s + Math.cos(a), 0).toFixed(4),
    "--z": before.reduce((s, a) => s + Math.sin(a), 0).toFixed(4),
  };
});

// left %, top %, length vh, seconds, delay
const streaks = [
  [5, 12, 16, 5, 0],
  [11, 30, 26, 7, -3],
  [17, 44, 34, 6, -1],
  [24, 5, 20, 8, -5],
  [31, 62, 18, 5, -2],
  [38, 20, 30, 9, -7],
  [46, 0, 14, 6, -4],
  [55, 50, 24, 7, -2],
  [62, 70, 18, 5, -4],
  [70, 8, 18, 8, -1],
  [77, 40, 30, 6, -5],
  [84, 60, 22, 7, -6],
  [90, 25, 14, 5, -3],
  [96, 10, 26, 9, -2],
];

const wrench =
  "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z";
const ticket =
  "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2ZM14.6 6.6h1.1v2.3h-1.1ZM14.6 10.8h1.1v2.4h-1.1ZM14.6 15.1h1.1v2.3h-1.1ZM6.4 9h5.8v1.3H6.4ZM6.4 12.6h3.8v1.3H6.4Z";
const brackets =
  "M7.5 3 9.7 5.2 3.9 11l5.8 5.8L7.5 19 0 11.5v-1ZM18.2 1h3L13.8 21h-3ZM24.5 3 32 10.5v1L24.5 19l-2.2-2.2 5.8-5.8-5.8-5.8Z";

/** Skill cards; the first copy is the real list, the ones in the curved strips are decoration. */
function Cards({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} aria-label={copy ? undefined : "Main skills"} className={css.track} data-track>
      {skillCards.map((s, i) => (
        <li
          key={s.id}
          className={css.card}
          data-side={i % 2 ? "right" : "left"}
          style={vars({
            "--row": i % 2 ? (i - 1) / 2 + 0.5 : i / 2,
            "--tilt": `${tilts[i % tilts.length]}deg`,
            ...(s.bg ? { "--card": s.bg } : {}),
            ...(s.dark ? { "--on-card": "#111113" } : {}),
          })}
        >
          <svg aria-hidden="true" className={css.icon}>
            <use href={`#skill-${s.id}`} />
          </svg>
          <span>{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Slab with rounded corners, stacked from thin layers like Extruded. */
function Slab({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={`${css.slab} ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} style={vars({ "--l": i })} />
      ))}
      <div className={css.slabFace}>{children}</div>
    </div>
  );
}

function FallingKit() {
  return (
    <div aria-hidden="true" className={css.kit}>
      <div className={css.float} style={vars({ "--x": "-18em", "--top": "-29em", "--t": "7s" })}>
        <div data-tumble="-40,30,-20,-14">
          <Extruded path={wrench} depth="1.6em" className={css.wrench} />
        </div>
      </div>
      <div className={css.float} style={vars({ "--x": "3em", "--top": "-33em", "--t": "8.5s" })}>
        <div data-tumble="30,-45,18,12">
          <Extruded path={ticket} depth="1em" layers={9} className={css.ticket} />
        </div>
      </div>
      <div className={css.float} style={vars({ "--x": "-15em", "--top": "-5em", "--t": "9s" })}>
        <div className={css.laptop} data-tumble="24,-36,-12,-10">
          <Slab className={css.base}>
            <svg viewBox="0 0 300 200">
              <g className={css.keys}>
                {[0, 1, 2, 3].map((r) =>
                  Array.from({ length: 12 }, (_, c) => (
                    <rect key={`${r}-${c}`} x={20 + c * 22} y={18 + r * 21} width="18" height="17" rx="3" />
                  )),
                )}
                <rect x="86" y="102" width="128" height="15" rx="3" />
                <rect x="98" y="130" width="104" height="56" rx="7" />
              </g>
            </svg>
          </Slab>
          <Slab className={css.lid}>
            <svg viewBox="0 0 300 200">
              <rect x="9" y="9" width="282" height="182" rx="7" className={css.screen} />
              <g className={css.code}>
                <path d="M30 40h54" className={css.lime} />
                <path d="M96 40h70M48 64h92M154 64h48M48 88h38" />
                <path d="M100 88h84" className={css.orange} />
                <path d="M66 112h120M66 136h52" />
                <path d="M132 136h74" className={css.lime} />
                <path d="M30 160h40" />
              </g>
            </svg>
          </Slab>
        </div>
      </div>
      <div className={css.float} style={vars({ "--x": "-5em", "--top": "20em", "--t": "7.5s" })}>
        <div data-tumble="-26,38,14,8">
          <Extruded path={brackets} viewBox="0 0 32 22" depth="2em" className={css.brackets} />
        </div>
      </div>
    </div>
  );
}

const noop = () => () => {};

export function SkillsFall() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  // The curved strips repeat every card, so they are added on the client only.
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !mounted) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tracks = gsap.utils.toArray<HTMLElement>("[data-track]", el);
        const first = tracks[0].children;
        const gap = () => (first[2] as HTMLElement).offsetTop - (first[0] as HTMLElement).offsetTop;
        const scrub = { trigger: el, start: "top 70%", end: "bottom 70%", scrub: 0.5, invalidateOnRefresh: true };

        gsap.fromTo(
          tracks,
          { y: () => gap() * 0.6 },
          { y: () => -gap() * (rows - 0.9), ease: "none", scrollTrigger: scrub },
        );
        gsap.utils.toArray<HTMLElement>("[data-tumble]", el).forEach((item) => {
          // Swing on x, y and z either side of a resting tilt.
          const [x, y, z, rest] = (item.dataset.tumble ?? "").split(",").map(Number);
          gsap.fromTo(
            item,
            { rotationX: -x, rotationY: -y, rotation: rest - z },
            { rotationX: x, rotationY: y, rotation: rest + z, ease: "none", scrollTrigger: { ...scrub, scrub: 1 } },
          );
        });
        // Streaks and floating only run while the section is on screen.
        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => el.toggleAttribute("data-active", self.isActive),
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [mounted], revertOnUpdate: true },
  );

  return (
    <section ref={root} id="skills" aria-labelledby="skills-title" className={css.section}>
      <svg aria-hidden="true" className="absolute size-0">
        {skillCards.map((s) => (
          <symbol key={s.id} id={`skill-${s.id}`} viewBox="0 0 48 48">
            <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              {s.icon}
            </g>
          </symbol>
        ))}
      </svg>

      <div className={css.sticky}>
        <div aria-hidden="true" className={css.glow} />
        <div aria-hidden="true" className={css.top}>
          {[0, 1, 2].map((i) => (
            <div key={i} className={css.topStrip} style={vars(strips[i])}>
              <div className={css.shaft} />
            </div>
          ))}
        </div>

        <div className={css.stage}>
          <div className={css.wall}>
            <div aria-hidden="true" className={css.shaft}>
              {streaks.map(([x, y, len, t, d], i) => (
                <i
                  key={i}
                  className={css.streak}
                  style={vars({ left: `${x}%`, top: `${y}%`, height: `${len}vh`, "--t": `${t}s`, "--d": `${d}s` })}
                />
              ))}
            </div>
            <Cards />
          </div>
          {mounted &&
            strips.map((s, i) => (
              <div key={i} aria-hidden="true" className={css.strip} style={vars(s)}>
                <div className={css.stripInner}>
                  <div className={css.shaft}>
                    <i className={css.groove} style={{ left: "22%" }} />
                    <i className={css.groove} style={{ left: "68%" }} />
                  </div>
                  <Cards copy />
                </div>
              </div>
            ))}
        </div>

        <FallingKit />
        <div aria-hidden="true" className={css.fade} />

        <div className={css.labels}>
          <h2 id="skills-title" className={css.title}>
            Things I am good at
          </h2>
          <span className="text-muted">
            ({total}
            <span className="sr-only"> skills</span>)
          </span>
        </div>
        <button type="button" className={css.all} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          All skills <Plus aria-hidden="true" className="size-4" />
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="all-skills-title"
        className={css.dialog}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="p-5 md:p-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <h2 id="all-skills-title" className="text-3xl md:text-5xl">
              All skills
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-ink"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <dl className="border-t border-line">
            {stack.map((g) => (
              <div key={g.area} className="grid gap-x-6 gap-y-2 border-b border-line py-4 md:grid-cols-[12rem_1fr]">
                <dt className="text-sm text-muted uppercase">{g.area}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s.name} className="rounded-lg bg-surface-2 px-3 py-1.5 text-base leading-tight text-ink">
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </dialog>
    </section>
  );
}
