import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { keywords, projectWords, seeded, unique } from "./words";
import styles from "./case.module.css";

type Side = "left" | "right";
type ArtProps = { p: Project; words: string[]; rand: () => number; side: Side };

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const round = (n: number) => Math.round(n * 100) / 100;

/** Ring of ticks that turns with the scroll, with speech-bubble words around it. */
function Ring({ words, rand, side }: ArtProps) {
  const n = 64;
  // [distance from the text side %, top %]: mostly away from the text.
  const spots = [
    [68, 4],
    [80, 24],
    [84, 50],
    [70, 72],
    [44, 84],
    [36, 5],
    [6, 7],
  ];
  return (
    <>
      <svg className={styles.ring} viewBox="-100 -100 200 200">
        {Array.from({ length: n }, (_, i) => {
          const len = 9 + rand() * 9;
          return (
            <line
              key={i}
              x1={0}
              x2={0}
              y1={-80}
              y2={-round(80 + len)}
              transform={`rotate(${round((i * 360) / n)})`}
              className={i % 4 === 1 ? styles.strokeAlt : styles.strokeInk}
            />
          );
        })}
      </svg>
      {spots.map(([x, y], i) => (
        <span
          key={i}
          className={styles.bubble}
          data-tone={i % 3}
          style={vars({
            [side]: `${x}%`,
            top: `${y}%`,
            "--r": `${round(rand() * 16 - 8)}deg`,
            "--k": i / 10,
          })}
        >
          {words[i % words.length]}
        </span>
      ))}
    </>
  );
}

/** The phone screenshot, framed large next to the card. */
function Frame({ p, side }: ArtProps) {
  return (
    <>
      <Image src={p.screenshots.mobile} alt="" fill sizes="96px" className={styles.haze} />
      <div className={styles.frame} style={{ [side]: "54%" }}>
        <Image
          src={p.screenshots.mobile}
          alt=""
          fill
          sizes="(min-width: 861px) 32vw, 64vw"
          className="object-cover object-top"
        />
        <svg viewBox="0 0 100 100" className={styles.brackets}>
          <path d="M0 24V0H24M76 0H100V24M100 76V100H76M24 100H0V76" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={styles.tag}>Mobile</span>
      </div>
    </>
  );
}

/** A tilted strip of crops from the desktop screenshot over a filling bar. */
function Strip({ p }: ArtProps) {
  const crops = ["0% 0%", "100% 0%", "50% 40%", "0% 100%", "100% 100%", "50% 0%"];
  return (
    <>
      <div className={styles.strip}>
        {crops.map((c) => (
          <span key={c} className={styles.cell}>
            <Image src={p.screenshots.desktop} alt="" fill sizes="50vw" style={{ transformOrigin: c }} />
          </span>
        ))}
      </div>
      <div className={styles.meter}>
        <span />
      </div>
    </>
  );
}

/** Rows of words sliding against each other. */
function Slide({ words }: ArtProps) {
  return (
    <div className={styles.slide}>
      {[0, 1, 2, 3].map((r) => {
        const row = words.map((_, i) => words[(i + r) % words.length]).slice(0, 5);
        return <p key={r}>{[...row, ...row].join(" ")}</p>;
      })}
    </div>
  );
}

/** Columns that rise with the scroll behind one very large word. */
function Bars({ words, rand }: ArtProps) {
  return (
    <>
      <FitWord word={words[0]} className={styles.barsWord} />
      <div className={styles.bars}>
        {Array.from({ length: 26 }, (_, i) => (
          <span key={i} style={vars({ "--h": round(0.25 + 0.75 * rand()), "--k": round(rand()) })} />
        ))}
      </div>
    </>
  );
}

/** One word stretched to fill its box exactly, whatever its length. */
function FitWord({ word, className = "" }: { word: string; className?: string }) {
  return (
    <svg className={`${styles.fit} ${className}`} viewBox="0 0 1000 200" preserveAspectRatio="none">
      <text x="10" y="184" textLength="980" lengthAdjust="spacingAndGlyphs">
        {word.toUpperCase()}
      </text>
    </svg>
  );
}

function Cover({ p, rand }: ArtProps) {
  return (
    <>
      <Image src={p.screenshots.desktop} alt="" fill sizes="96px" className={styles.haze} />
      <div className={`${styles.float} ${styles.floatA}`}>
        <Image
          src={p.screenshots.mobile}
          alt=""
          fill
          sizes="(min-width: 861px) 24vw, 45vw"
          className="object-cover object-top"
        />
      </div>
      <div className={`${styles.float} ${styles.floatB}`}>
        <Image
          src={p.screenshots.mobile}
          alt=""
          fill
          sizes="(min-width: 861px) 24vw, 45vw"
          className="object-cover object-bottom"
        />
      </div>
      <div className={styles.wave}>
        {Array.from({ length: 84 }, (_, i) => {
          const swell = Math.abs(Math.sin(i / 7)) * 0.75 + 0.1;
          return (
            <span
              key={i}
              style={vars({ "--h": round(swell * (0.7 + rand() * 0.3)), "--k": round(i / 84) })}
            />
          );
        })}
      </div>
    </>
  );
}

function Wall({ words }: ArtProps) {
  return (
    <div className={styles.wall}>
      {words.slice(0, 5).map((w) => (
        <div key={w}>
          <FitWord word={w} />
        </div>
      ))}
    </div>
  );
}

const art = [Ring, Frame, Strip, Slide, Bars];
const fields = ["purple", "indigo", "teal", "purple", "teal"];
const wipes = ["left", "up", "right", "down"];

/**
 * The backdrop behind a case study: one scene for the cover, one for the statement and one
 * per point, wiped in by CaseStage. Drawn only from the project's own words and screenshots.
 */
export function CaseFilm({ project: p }: { project: Project }) {
  const rand = seeded(p.slug);
  const all = projectWords(p);
  const first = Math.floor(rand() * art.length);
  const tone = Math.floor(rand() * fields.length);

  const scene = (key: string, field: string, wipe: string, children: ReactNode) => (
    <div key={key} data-scene="" data-field={field} data-wipe={wipe} className={styles.scene}>
      {children}
    </div>
  );

  return (
    <div className={styles.film} aria-hidden="true">
      {scene("cover", "ink", "none", <Cover p={p} words={all} rand={rand} side="left" />)}
      {scene("wall", "olive", "up", <Wall p={p} words={all} rand={rand} side="left" />)}
      {p.built.map((text, i) => {
        const Art = art[(first + i) % art.length];
        const words = unique([...keywords(text), ...all]).slice(0, 7);
        return scene(
          text,
          Art === Frame ? "ink" : fields[(tone + i) % fields.length],
          wipes[(first + i) % wipes.length],
          <Art p={p} words={words} rand={rand} side={i % 2 ? "right" : "left"} />,
        );
      })}
      <div className={styles.shade} data-turn="" data-shade="" />
    </div>
  );
}
