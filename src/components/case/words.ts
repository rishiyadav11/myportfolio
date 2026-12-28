import type { Project } from "@/content/projects";

/** Seeded random numbers, so each project gets its own backdrop and keeps it between builds. */
export function seeded(slug: string) {
  let h = 2166136261;
  for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const skip = new Set(
  "with that this from into each every their them they what when where which without want wants plus both than like have been your being before after open stay stays keep comes bring people nothing separate covering offering running serving selling labelled explaining explain understand linked match style large works page pages section sections website site content".split(
    " ",
  ),
);

/** Drops repeats, treating a plural as the same word. */
export const unique = (list: string[]) => [
  ...new Map(list.map((w) => [w.toLowerCase().replace(/s$/, ""), w])).values(),
];

/** The words of a sentence worth setting large: longer nouns and acronyms, in order. */
export const keywords = (text: string) =>
  unique(
    (text.match(/[\p{L}\d][\p{L}\d.-]*[\p{L}\d]/gu) ?? []).filter(
      (w) => !skip.has(w.toLowerCase()) && (w.length > 3 || /^[A-Z]{2,}$/.test(w)),
    ),
  );

/** Words that describe the whole project: industry, stack, city, then its summary. */
export const projectWords = (p: Project) =>
  unique([
    ...p.industry.split(" & "),
    ...p.stack.map((s) => s.replace(" CSS", "")),
    ...(p.city ? [p.city] : []),
    ...keywords(p.summary),
  ]);

/** Splits a name over two lines at the space that keeps the longer line shortest. */
export function splitName(name: string): [string] | [string, string] {
  const words = name.split(" ");
  if (words.length < 2) return [name];
  const options = words
    .slice(1)
    .map((_, i): [string, string] => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]);
  const longest = (o: string[]) => Math.max(...o.map((s) => s.length));
  return options.reduce((a, b) => (longest(b) < longest(a) ? b : a));
}

/** "a, b and c" */
export const listText = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
