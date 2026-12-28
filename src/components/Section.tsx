import type { ReactNode } from "react";
import { Container } from "./Container";

/** Page section with consistent vertical rhythm and an optional heading block. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  panel = false,
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  /** Sets the section on a large rounded panel. Cards inside switch to the page colour to stay visible. */
  panel?: boolean;
}) {
  return (
    <section
      id={id}
      className={
        panel ? "my-10 rounded-[clamp(20px,2.4vw,40px)] bg-surface py-14 md:my-16 md:py-24" : "py-12 md:py-20"
      }
      aria-labelledby={id && title ? `${id}-title` : undefined}
    >
      <Container className={panel ? "[--surface:var(--bg)]" : ""}>
        {(eyebrow || title || intro) && (
          <div data-reveal className="mb-10 md:mb-16">
            {eyebrow && <p className="eyebrow mb-5 md:mb-8">{eyebrow}</p>}
            <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
              {title && (
                <h2
                  id={id ? `${id}-title` : undefined}
                  className={`max-w-[20ch] text-[clamp(2rem,4.6vw,5rem)] ${intro ? "lg:col-span-8" : "lg:col-span-12"}`}
                >
                  {title}
                </h2>
              )}
              {intro && <div className="max-w-xl text-lg leading-snug text-ink-2 lg:col-span-4">{intro}</div>}
            </div>
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
