import { ImageResponse } from "next/og";

/**
 * Shared Open Graph card. Use from any route's opengraph-image.tsx:
 *
 *   export const size = ogSize; export const contentType = "image/png";
 *   export const alt = "...";
 *   export default function Image() { return ogImage({ title: "...", eyebrow: "..." }) }
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function ogImage({ title, eyebrow = "rishiyadav.space" }: { title: string; eyebrow?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#141416",
          color: "#f1f1ee",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#d4ff3f",
            fontFamily: "monospace",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 62 : 80, lineHeight: 1.02, fontWeight: 700, letterSpacing: -2, maxWidth: 1000 }}>
          {title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #d4ff3f",
            paddingTop: 28,
            fontSize: 28,
          }}
        >
          <span style={{ display: "flex", fontWeight: 600 }}>Rishi Yadav</span>
          <span style={{ display: "flex", color: "#a5a5a0" }}>Forward deployed engineer · India</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
