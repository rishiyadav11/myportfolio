import type { CSSProperties } from "react";
import { splitName } from "./words";
import styles from "./case.module.css";

/**
 * A project name as large as its length allows. Long names always break over two lines,
 * medium ones only on phones. --one and --two are the longest line in each case.
 */
export function ProjectName({ name }: { name: string }) {
  const lines = splitName(name);
  const vars = {
    "--one": name.length,
    "--two": Math.max(...lines.map((l) => l.length)),
  } as CSSProperties;
  const split =
    lines.length < 2 ? "" : name.length > 14 ? styles.split : name.length > 8 ? styles.splitSm : "";
  return (
    <span className={`${styles.nameText} ${split}`} style={vars}>
      {lines.map((l, i) => (
        <span key={l}>
          {i > 0 && " "}
          <span className={styles.line}>{l}</span>
        </span>
      ))}
    </span>
  );
}
