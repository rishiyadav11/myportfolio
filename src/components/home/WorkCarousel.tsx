"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "../motion/gsap";
import styles from "./WorkCarousel.module.css";

export type WorkCarouselItem = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  image: string;
  alt: string;
  url?: string;
};

const SLICES = 12; // vertical strips that fake each panel's curve
const FILL = 0.84; // share of its slot on the ring a panel covers

// Scroll distances, in screens. The ring flies in while the section arrives and just after it pins.
const ARRIVE = 1.45;
const STEP = 0.8;
const REST = 0.4;

const two = (n: number) => String(n).padStart(2, "0");
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Holds still at both ends of each step so every project settles before the next one turns in. */
const settle = (n: number) => {
  const base = Math.floor(n);
  const t = clamp((n - base - 0.22) / 0.56);
  return base + t * t * (3 - 2 * t);
};

/**
 * Selected work as a tilted ring of curved screenshots, turned by scrolling.
 * The ring needs JS and motion; otherwise CSS shows a plain list of cards instead (see the module).
 */
export function WorkCarousel({ items }: { items: WorkCarouselItem[] }) {
  const root = useRef<HTMLElement>(null);
  const flight = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1); // -1 until the ring has landed
  const [near, setNear] = useState(false); // screenshots load when the section gets close
  const router = useRouter();

  const count = items.length;
  const slot = 360 / count;
  const screens = ARRIVE + (count - 1) * STEP + REST;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setNear(true);
            io.disconnect();
          }
        },
        { rootMargin: "100% 0px" },
      );
      io.observe(el);

      const mm = gsap.matchMedia();
      mm.add(`(scripting: enabled) and ${MOTION_OK}`, () => {
        const pos = { at: 0 };
        const render = () => {
          const left = 1 - clamp((pos.at - 0.3) / (ARRIVE - 0.35));
          const fly = left * left;
          const turn = settle(Math.min(count - 1, Math.max(0, (pos.at - ARRIVE) / STEP)));
          flight.current!.style.transform = `translate3d(${fly * 110}vw, ${fly * 6}vh, 0)`;
          ring.current!.style.transform = `rotateY(${(fly * 2.5 - turn) * slot}deg)`;
          setActive(pos.at < ARRIVE - 0.2 ? -1 : Math.round(turn));
        };
        render();
        gsap.to(pos, {
          at: screens,
          ease: "none",
          onUpdate: render,
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.7 },
        });
      });
      return () => io.disconnect();
    },
    { scope: root, dependencies: [count] },
  );

  const goTo = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top - window.innerHeight + ((ARRIVE + i * STEP) / screens) * el.offsetHeight;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  // Front panel opens the case study; any other panel turns to the front.
  const onPanel = (e: MouseEvent, i: number) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (i === active) router.push(`/work/${items[i].slug}`);
    else goTo(i);
  };

  return (
    <section
      ref={root}
      id="work"
      aria-labelledby="work-title"
      className={styles.section}
      style={{ "--screens": screens, "--count": count, "--slices": SLICES, "--fill": FILL } as CSSProperties}
    >
      <h2 id="work-title" className="sr-only">
        Selected work
      </h2>

      <div className={styles.stage}>
        <div className={styles.top} aria-hidden="true">
          <p className="eyebrow">Selected work</p>
          <p className="font-display text-sm font-semibold tabular-nums">
            {two(Math.max(0, active) + 1)} <span className="text-muted">/</span> {two(count)}
          </p>
        </div>

        <div className={styles.scene} aria-hidden="true">
          <span className={styles.shadow} />
          <div ref={flight} className={styles.flight}>
            <div className={styles.tilt}>
              <div ref={ring} className={styles.ring}>
                {items.map((item, i) => (
                  <a
                    key={item.slug}
                    href={`/work/${item.slug}`}
                    tabIndex={-1}
                    draggable={false}
                    onClick={(e) => onPanel(e, i)}
                    className={styles.panel}
                    style={
                      {
                        "--i": i,
                        "--shot": near
                          ? `url("${getImageProps({ src: item.image, alt: "", width: 1080, height: 675 }).props.src}")`
                          : "none",
                      } as CSSProperties
                    }
                  >
                    {Array.from({ length: SLICES }, (_, s) => (
                      <span key={s} className={styles.slice} style={{ "--s": s } as CSSProperties} />
                    ))}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <span className={styles.open} data-on={active >= 0}>
            Click to open
            <span className="grid size-8 place-items-center rounded-full bg-black/60">
              <ArrowUpRight className="size-4" />
            </span>
          </span>
        </div>

        <div className={styles.bottom} data-on={active >= 0}>
          <div className={styles.infos}>
            {items.map((item, i) => (
              <article
                key={item.slug}
                className={styles.info}
                data-on={i === active}
                inert={i !== active}
                style={{ "--len": item.name.length } as CSSProperties}
              >
                <div className="min-w-0">
                  <p className="text-sm text-muted uppercase">Project {two(i + 1)}</p>
                  <h3 className={styles.name}>{item.name}</h3>
                </div>
                <Details item={item} />
              </article>
            ))}
          </div>
          <nav aria-label="Projects" className={styles.tabs}>
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Project ${i + 1}: ${item.name}`}
                aria-current={i === active ? "true" : undefined}
                className={styles.tab}
              >
                <span>
                  <b>{two(i + 1)}</b> <span className={styles.tabName}>{item.name}</span>
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className={styles.list}>
        <p aria-hidden="true" className="eyebrow">
          Selected work
        </p>
        <ul className="mt-8 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.slug}>
              <Image
                src={item.image}
                alt={item.alt}
                width={1440}
                height={900}
                sizes="(min-width: 768px) 48vw, 94vw"
                className="h-auto w-full rounded-xl"
              />
              <h3 className="mt-5 mb-3 text-3xl">{item.name}</h3>
              <Details item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Details({ item }: { item: WorkCarouselItem }) {
  return (
    <div>
      <p className={styles.summary}>{item.summary}</p>
      <p className="mt-2 text-sm text-muted uppercase">{item.stack.join(" / ")}</p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <Link href={`/work/${item.slug}`} className="btn btn-secondary min-h-11 py-2">
          View project <ArrowRight aria-hidden="true" className="size-3.5" />
          <span className="sr-only">: {item.name}</span>
        </Link>
        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary min-h-11 py-2"
          >
            Live site <ArrowUpRight aria-hidden="true" className="size-3.5" />
            <span className="sr-only">: {item.name} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </div>
  );
}
