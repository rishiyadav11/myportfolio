import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "Resume of Rishi Yadav, forward deployed engineer";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: "Resume: forward deployed engineer", eyebrow: "Resume" });
}
