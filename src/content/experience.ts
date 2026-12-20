/**
 * Work history and achievements, shown on /engineering and /resume.
 *
 * Honesty rule: only items with `confirmed: true` are rendered. Every entry here
 * comes from Rishi's own resume PDF (public/rishi-yadav-resume.pdf). Points are
 * reworded for forward deployed engineering roles but claim nothing the resume doesn't.
 */

export type Role = {
  title: string;
  org: string;
  /** e.g. "Narnaul" or "Remote" */
  location?: string;
  /** Display string, e.g. "Jan 2026 – present" */
  period: string;
  points: string[];
  /** Set to true only after Rishi has confirmed every word of this entry. */
  confirmed: boolean;
};

export const experience: Role[] = [
  {
    title: "Founder",
    org: "Revonix Labs",
    location: "Narnaul",
    period: "Jan 2026 – present",
    points: [
      "Run an ed-tech venture offering robotics, AI and maker-lab programmes to schools. I own product, delivery and sales.",
      "Onboarded one school and pitched eight more, with confirmed interest to start from the next academic session.",
      "Built the company site in Next.js, TypeScript and Framer Motion.",
    ],
    confirmed: true,
  },
  {
    title: "Software developer intern",
    org: "Fact Industries",
    period: "Aug 2025 – Sep 2025",
    points: ["Built and shipped internal software features in a production codebase with the engineering team."],
    confirmed: true,
  },
  {
    title: "Full-stack developer",
    org: "Reworks Studio",
    location: "Remote",
    period: "May 2025 – Aug 2025",
    points: [
      "Shipped four client projects end to end, from the first client call to production: Chandni Resorts, Pariksha Career Institute, GICE Education and Baemark.",
      "Took each one from client requirements through build and deployment on Next.js, TypeScript, tRPC and Tailwind CSS.",
    ],
    confirmed: true,
  },
  {
    title: "Full-stack developer",
    org: "RB Health Club",
    period: "Jan 2025 – May 2025",
    points: [
      "Built the club website, an internal admin dashboard and the founder's site.",
      "Implemented membership flows, lead capture and role-based access on the dashboard (React, Node.js, PostgreSQL).",
    ],
    confirmed: true,
  },
  {
    title: "Developer",
    org: "Happy Laptops & Computers",
    period: "Sep 2024 – Jan 2025",
    points: [
      "Built four web properties for a retail electronics business: a Shopify storefront, the company site, a gaming brand site and a repair-tracking web app.",
      "Set up the product catalogue, order flows and storefront experience.",
    ],
    confirmed: true,
  },
  {
    title: "Freelance developer and designer",
    org: "Self-employed",
    location: "Remote",
    period: "Sep 2023 – Sep 2024",
    points: [
      "Designed and built websites for schools, from requirements to deployment.",
      "Produced graphics, brand assets and YouTube thumbnails, which is where my design practice started.",
    ],
    confirmed: true,
  },
];

export type Achievement = { title: string; detail: string; confirmed: boolean };

export const achievements: Achievement[] = [
  {
    title: "NASA Space Apps Challenge",
    detail: "Galactic Problem Solver, Sep 2023",
    confirmed: true,
  },
];

export const confirmedExperience = () => experience.filter((r) => r.confirmed);
export const confirmedAchievements = () => achievements.filter((a) => a.confirmed);
