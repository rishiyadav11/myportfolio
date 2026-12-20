import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rishi Yadav: Forward Deployed Engineer",
    short_name: "Rishi Yadav",
    description: "Forward deployed engineer: real business problems, scoped and shipped.",
    start_url: "/",
    display: "browser",
    background_color: "#f3efe6",
    theme_color: "#141312",
    icons: [{ src: "/icon.png", sizes: "any", type: "image/png" }],
  };
}
