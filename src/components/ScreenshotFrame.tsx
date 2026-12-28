import Image from "next/image";

/**
 * Real screenshot on a rounded card, or inside a phone frame.
 * Desktop shots are 1440x900; mobile shots are 780x1688 (390px @2x).
 */
export function ScreenshotFrame({
  src,
  alt,
  device = "browser",
  priority = false,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  device?: "browser" | "phone";
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  if (device === "phone") {
    return (
      <div className={`overflow-hidden rounded-[1.75rem] border-[6px] border-surface-2 bg-surface-2 ${className}`}>
        <Image
          src={src}
          alt={alt}
          width={780}
          height={1688}
          priority={priority}
          sizes={sizes ?? "(min-width: 768px) 240px, 45vw"}
          className="block h-auto w-full rounded-[1.25rem] bg-surface-2"
        />
      </div>
    );
  }
  return (
    <div className={`overflow-hidden rounded-[clamp(16px,1.8vw,32px)] bg-surface-2 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={1440}
        height={900}
        priority={priority}
        sizes={sizes ?? "(min-width: 1200px) 600px, (min-width: 768px) 50vw, 100vw"}
        className="block h-auto w-full bg-surface-2"
      />
    </div>
  );
}
