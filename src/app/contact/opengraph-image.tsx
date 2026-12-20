import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "Contact Rishi Yadav, forward deployed engineer";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: "Let’s talk about your project", eyebrow: "Contact" });
}
