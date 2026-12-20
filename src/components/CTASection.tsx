import { Calendar, Download, Mail, MessageCircle } from "lucide-react";
import { site, whatsappLink, mailtoLink } from "@/content/site";
import { Container } from "./Container";
import { TrackedLink } from "./TrackedLink";
import { Magnetic } from "./motion/Magnetic";

/**
 * Closing call to action used at the bottom of most pages.
 * Defaults speak to hiring teams (email + resume). The old local-business pages, which are no
 * longer in the navigation, pass audience="client" to keep their WhatsApp-first version.
 */
export function CTASection({
  audience = "hiring",
  title,
  text,
  whatsappMessage,
}: {
  audience?: "hiring" | "client";
  title?: string;
  text?: string;
  whatsappMessage?: string;
}) {
  const client = audience === "client";
  const heading = title ?? (client ? "Have a project in mind?" : "Hiring a forward deployed engineer?");
  const body =
    text ??
    (client
      ? "Tell me what you need. I'll reply with honest advice, a rough timeline and a price range."
      : "Send me the role and the problem your customers keep hitting. I'll tell you how I'd start on it.");

  return (
    <section className="border-t-[1.5px] border-ink py-20 md:py-28" aria-labelledby="cta-title">
      <Container className="grid gap-10 md:grid-cols-12 md:items-end">
        <div data-reveal className="md:col-span-7">
          <h2 id="cta-title" className="text-4xl md:text-6xl">
            {heading}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-ink-2">{body}</p>
          <p className="mt-3 text-sm text-muted">{site.responseTime}</p>
        </div>
        <div data-reveal className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          {client ? (
            <>
              <Magnetic>
                <TrackedLink
                  href={whatsappLink(whatsappMessage)}
                  event="whatsapp_click"
                  variant="primary"
                  className="min-h-14 px-6"
                >
                  <MessageCircle aria-hidden="true" className="size-5" /> WhatsApp me
                </TrackedLink>
              </Magnetic>
              <TrackedLink href={mailtoLink()} event="email_click" variant="secondary" className="min-h-14 px-6">
                <Mail aria-hidden="true" className="size-5" /> Email me
              </TrackedLink>
              {site.bookingUrl && (
                <TrackedLink href={site.bookingUrl} event="booking_click" variant="secondary" className="min-h-14 px-6">
                  <Calendar aria-hidden="true" className="size-5" /> Book a call
                </TrackedLink>
              )}
            </>
          ) : (
            <>
              <Magnetic>
                <TrackedLink
                  href={mailtoLink("Role at ")}
                  event="email_click"
                  variant="primary"
                  className="min-h-14 px-6"
                >
                  <Mail aria-hidden="true" className="size-5" /> Email me
                </TrackedLink>
              </Magnetic>
              <TrackedLink
                href={site.resumePdf}
                event="resume_download"
                download
                variant="secondary"
                className="min-h-14 px-6"
              >
                <Download aria-hidden="true" className="size-5" /> Resume
              </TrackedLink>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
