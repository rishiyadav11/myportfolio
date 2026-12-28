import type { CSSProperties } from "react";
import css from "./Extruded.module.css";

/**
 * A flat SVG path given real thickness: the same shape stacked along the z axis,
 * bright on the outer faces and shaded in between. The parent supplies the perspective.
 */
export function Extruded({
  path,
  viewBox = "0 0 24 24",
  layers = 14,
  depth = "0.14em",
  className = "",
  style,
}: {
  path: string;
  viewBox?: string;
  layers?: number;
  /** Total thickness, any CSS length. */
  depth?: string;
  className?: string;
  /** Set --face and --side here (or in the class) to colour it. */
  style?: CSSProperties;
}) {
  return (
    <span aria-hidden="true" className={`${css.solid} ${className}`} style={{ ...style, "--depth": depth } as CSSProperties}>
      {Array.from({ length: layers }, (_, i) => (
        <svg
          key={i}
          viewBox={viewBox}
          className={i === 0 || i === layers - 1 ? css.face : css.side}
          style={{ "--z": i / (layers - 1) - 0.5 } as CSSProperties}
        >
          <path d={path} fillRule="evenodd" />
        </svg>
      ))}
    </span>
  );
}
