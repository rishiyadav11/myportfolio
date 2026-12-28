import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

/** Small "written by" card shown at the end of each article. */
export function AuthorBox() {
  return (
    <aside
      aria-label="About the author"
      className="flex items-start gap-4 rounded-3xl bg-surface p-6 sm:gap-6 sm:p-8"
    >
      <Image
        src={site.photo.src}
        alt={site.photo.alt}
        width={site.photo.width}
        height={site.photo.height}
        sizes="64px"
        className="size-16 shrink-0 rounded-full object-cover"
      />
      <div>
        <p className="font-display text-xl leading-tight font-semibold text-ink">Written by {site.name}</p>
        <p className="mt-2 text-ink-2">
          Forward deployed engineer from India. I work with the people who have the problem,
          then build and ship the fix.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <Link href="/about" className="inline-flex min-h-11 items-center text-accent-text underline">
            More about me
          </Link>
          <Link href="/contact" className="inline-flex min-h-11 items-center text-accent-text underline">
            Get in touch
          </Link>
        </p>
      </div>
    </aside>
  );
}
