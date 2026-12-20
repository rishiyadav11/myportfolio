import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "Rishi Yadav, forward deployed engineer";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: "I sit with the people who have the problem, then ship the software that fixes it.", eyebrow: "Forward deployed engineer" });
}
