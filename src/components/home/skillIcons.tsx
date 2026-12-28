import type { ReactNode } from "react";
import { Cloud, Database, Link2, Leaf, ShoppingBag, Zap } from "lucide-react";

export type SkillCard = {
  id: string;
  label: string;
  /** Card fill; leave out for the neutral dark card. */
  bg?: string;
  /** True when the fill is light and needs dark text. */
  dark?: boolean;
  icon: ReactNode;
};

const lucide = { size: 48, strokeWidth: 1.5 };
const solid = { fill: "currentColor", stroke: "none" };

/**
 * Cards for the falling-skills section, all taken from the stack in src/content/engineering.ts.
 * Icons are simple drawings on a 48-unit grid, stroked in the card's text colour.
 */
export const skillCards: SkillCard[] = [
  {
    id: "react",
    label: "React",
    bg: "#61dafb",
    dark: true,
    icon: (
      <>
        {[0, 60, 120].map((r) => (
          <ellipse key={r} cx="24" cy="24" rx="21" ry="8" transform={`rotate(${r} 24 24)`} />
        ))}
        <circle cx="24" cy="24" r="3.6" {...solid} />
      </>
    ),
  },
  {
    id: "next",
    label: "Next.js",
    icon: (
      <>
        <circle cx="24" cy="24" r="21" {...solid} />
        <path d="M17 33V15l16 21M31.5 15v12" stroke="#2b2b2e" strokeWidth="3" />
      </>
    ),
  },
  {
    id: "typescript",
    label: "TypeScript",
    bg: "#2f6fb8",
    icon: (
      <>
        <rect x="4" y="4" width="40" height="40" rx="5" {...solid} />
        <path
          d="M13 24h12M19 24v14M37 26.5c-1-1.7-2.5-2.5-4.3-2.5-2.2 0-3.7 1.2-3.7 3 0 4.5 8.5 2.7 8.5 7.5 0 2.2-1.8 3.7-4.5 3.7-2.2 0-4-1-5-3"
          stroke="#2f6fb8"
          strokeWidth="3.4"
        />
      </>
    ),
  },
  {
    id: "tailwind",
    label: "Tailwind CSS",
    icon: (
      <g stroke="#4cc9f0" strokeWidth="5">
        <path d="M13 20c2-7 6-9.5 11-7.5 4 1.6 6 7 11 7 3.5 0 6-2 8-6" />
        <path d="M5 34c2-7 6-9.5 11-7.5 4 1.6 6 7 11 7 3.5 0 6-2 8-6" />
      </g>
    ),
  },
  {
    id: "node",
    label: "Node.js",
    bg: "#3c803a",
    icon: (
      <>
        <path d="M24 3.5 42 13.7v20.6L24 44.5 6 34.3V13.7z" />
        <path d="M17 32V17l14 15V17" strokeWidth="3.2" />
      </>
    ),
  },
  {
    id: "trpc",
    label: "tRPC",
    icon: <path d="M4 19h36M31 9l9.5 10M44 29H8M17 39 7.5 29" strokeWidth="3" />,
  },
  { id: "postgres", label: "PostgreSQL", bg: "#3d5fd6", icon: <Database {...lucide} /> },
  {
    id: "python",
    label: "Python",
    bg: "#ffd43b",
    dark: true,
    icon: (
      <g strokeWidth="3">
        <path d="M32 19V10c0-3-3-5-8-5s-8 2-8 5v6h10M16 16h-4c-4 0-7 3-7 8s3 8 7 8h3v-3c0-3 2-5 5-5h8c2.5 0 4-2 4-5" />
        <path d="M16 32v6c0 3 3 5 8 5s8-2 8-5v-6H22M32 32h4c4 0 7-3 7-8s-3-8-7-8" />
        <circle cx="21.5" cy="10.5" r="1.2" />
        <circle cx="26.5" cy="37.5" r="1.2" />
      </g>
    ),
  },
  { id: "fastapi", label: "FastAPI", bg: "#08786b", icon: <Zap {...lucide} fill="currentColor" /> },
  {
    id: "llama",
    label: "Llama 3",
    bg: "#5a55d6",
    icon: (
      <path
        d="M14 44V22c0-3-1-5-1-8l1-9 4 6h7l4-6 1 9c0 2 0 4-1 6v4h6c5 0 8 3 8 8v12M22 44v-9h12v9M19 17v1M25 17v1"
        strokeWidth="2.8"
      />
    ),
  },
  {
    id: "rag",
    label: "RAG",
    icon: (
      <>
        <path d="M28 6H11a3 3 0 0 0-3 3v30a3 3 0 0 0 3 3h11M28 6l9 9v5M28 6v9h9M15 21h12M15 28h6" />
        <circle cx="32" cy="32" r="7" stroke="#d4ff3f" />
        <path d="m37.5 37.5 5.5 5.5" stroke="#d4ff3f" />
      </>
    ),
  },
  {
    id: "qdrant",
    label: "Qdrant",
    bg: "#c42452",
    icon: (
      <path d="M24 4 41 14v20l-6 3.5V44l-6-3.5-5 3.5L7 34V14zM24 15l8 4.7v9L24 33.5l-8-4.8v-9zM35 37.5V30" />
    ),
  },
  { id: "langchain", label: "LangChain", bg: "#1f6f5c", icon: <Link2 {...lucide} /> },
  {
    id: "openai",
    label: "OpenAI API",
    icon: (
      <>
        <path d="M21 6c1.5 10 5 13.5 15 15-10 1.5-13.5 5-15 15-1.5-10-5-13.5-15-15 10-1.5 13.5-5 15-15z" {...solid} />
        <path d="M37 31c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.6-.7 6.3-2.4 7-7z" {...solid} />
      </>
    ),
  },
  {
    id: "framer",
    label: "Framer Motion",
    bg: "#6a3df0",
    icon: <path d="M10 5h28v13H24zM10 18h14l14 13H10zM10 31h14v13z" {...solid} />,
  },
  {
    id: "gsap",
    label: "GSAP",
    bg: "#8fd42e",
    dark: true,
    icon: (
      <>
        <path d="M5 40c13 0 10-31 38-31" strokeWidth="3" />
        <path d="M5 9h9M5 9v9M43 40h-9M43 40v-9" />
        <circle cx="22" cy="23" r="4.5" {...solid} />
      </>
    ),
  },
  {
    id: "three",
    label: "Three.js",
    icon: <path d="M5 8l38 11-28 25zM24 13.5 10 26l18.5 6zM14.5 10.8 7.6 17l9.2 2.8zM33.5 16.2l-7.2 6.6 9.5 3zM12.4 35l6.9-6.2-9.3-2.9z" strokeWidth="1.8" />,
  },
  {
    id: "figma",
    label: "Figma",
    icon: (
      <g stroke="none">
        <path d="M24 4h-6.5a6.7 6.7 0 0 0 0 13.4H24z" fill="#ff6b4a" />
        <path d="M24 4h6.5a6.7 6.7 0 0 1 0 13.4H24z" fill="#ff9d7a" />
        <path d="M24 17.4h-6.5a6.7 6.7 0 0 0 0 13.4H24z" fill="#a26bff" />
        <circle cx="30.7" cy="24.1" r="6.7" fill="#3fb6ff" />
        <path d="M24 30.8h-6.5a6.7 6.7 0 1 0 6.5 6.7z" fill="#38d08a" />
      </g>
    ),
  },
  {
    id: "supabase",
    label: "Supabase",
    bg: "#3ecf8e",
    dark: true,
    icon: <path d="M26 4 7 28h15v16l19-24H26z" {...solid} />,
  },
  { id: "mongodb", label: "MongoDB", bg: "#2c7a43", icon: <Leaf {...lucide} /> },
  {
    id: "docker",
    label: "Docker",
    bg: "#1f66c8",
    icon: (
      <>
        <path d="M3 25h35c1.5-3 3.5-4 7-3.5-1 3-3 4.5-6 4.5-2 9-8 14-18 14C10 40 4 35 3 25z" {...solid} />
        <path d="M9 14h6v6H9zM18 14h6v6h-6zM27 14h6v6h-6zM18 5h6v6h-6z" strokeWidth="2" />
      </>
    ),
  },
  {
    id: "cloudflare",
    label: "Cloudflare",
    bg: "#f6821f",
    dark: true,
    icon: <Cloud {...lucide} fill="currentColor" />,
  },
  {
    id: "aws",
    label: "AWS",
    icon: (
      <g stroke="#ff9d2e" strokeWidth="3">
        <path d="m5 26 5-15 5 15M7 21h6M19 11l3.5 15L26 14l3.5 12L33 11M44 13c-5-4-9 2-4 4.7 7 3.3 2 10.3-4 6.3" />
        <path d="M6 34c11 8 24 8 35 1M36 33l6 1-1 6" />
      </g>
    ),
  },
  { id: "shopify", label: "Shopify", bg: "#95bf47", dark: true, icon: <ShoppingBag {...lucide} /> },
];
