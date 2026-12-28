import { Calendar, Clock, Mail, MapPin, MessageCircle, Phone, Reply } from "lucide-react";
import { mailtoLink, site, telLink, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageMast } from "@/components/PageMast";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Hiring, or have a problem worth solving? Email, WhatsApp or use the form to reach Rishi Yadav, forward deployed engineer. I reply within one working day.",
  path: "/contact",
});

const linkClass =
  "inline-flex min-h-11 items-center font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink";

export default function ContactPage() {
  return (
    <>
    <PageMast
      meta={["Contact", site.responseTime, site.workingHours]}
      crumbs={[{ name: "Contact", path: "/contact" }]}
      title={
        <>
          Tell me about the role, <em>or the problem</em>
        </>
      }
      intro="Hiring for a forward deployed or full-stack role? Send me the job and what your customers keep hitting. Got a business problem instead? Describe it, even if it's rough."
    />
    <Container className="pb-16 md:pb-24">
      <div className="grid gap-2 md:grid-cols-12">
        <section aria-labelledby="form-title" className="md:col-span-7">
          <h2 id="form-title" className="sr-only">
            Send me a message
          </h2>
          <ContactForm />
        </section>

        <aside aria-labelledby="direct-title" className="md:col-span-5">
          <div className="rounded-[clamp(20px,2.4vw,40px)] bg-surface p-6 sm:p-10 md:sticky md:top-24">
            <h2 id="direct-title" className="text-3xl md:text-4xl">
              Prefer to reach me directly?
            </h2>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-3 size-5 shrink-0 text-accent-text" />
                <div>
                  <p className="text-xs font-semibold text-muted uppercase">Email</p>
                  <TrackedLink href={mailtoLink()} event="email_click" className={linkClass}>
                    {site.email}
                  </TrackedLink>
                </div>
              </li>
              <li className="flex gap-3">
                <MessageCircle aria-hidden="true" className="mt-3 size-5 shrink-0 text-accent-text" />
                <div>
                  <p className="text-xs font-semibold text-muted uppercase">WhatsApp</p>
                  <TrackedLink href={whatsappLink()} event="whatsapp_click" className={linkClass}>
                    {site.phone.display}
                  </TrackedLink>
                </div>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-3 size-5 shrink-0 text-accent-text" />
                <div>
                  <p className="text-xs font-semibold text-muted uppercase">Phone</p>
                  <TrackedLink href={telLink} event="call_click" className={linkClass}>
                    {site.phone.display}
                  </TrackedLink>
                </div>
              </li>
              {site.bookingUrl && (
                <li className="flex gap-3">
                  <Calendar aria-hidden="true" className="mt-3 size-5 shrink-0 text-accent-text" />
                  <div>
                    <p className="text-xs font-semibold text-muted uppercase">Video call</p>
                    <TrackedLink href={site.bookingUrl} event="booking_click" className={linkClass}>
                      Book a 20-minute call
                    </TrackedLink>
                  </div>
                </li>
              )}
            </ul>

            <ul className="mt-8 space-y-4 border-t border-line pt-6 text-ink-2">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted" />
                <div>
                  <p className="text-xs font-semibold text-muted uppercase">Location</p>
                  <p>Narnaul, Haryana. Working with clients across Delhi NCR and India.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted" />
                <div>
                  <p className="text-xs font-semibold text-muted uppercase">Working hours</p>
                  <p>{site.workingHours}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Reply aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted" />
                <div>
                  <p className="text-xs font-semibold text-muted uppercase">Response time</p>
                  <p>{site.responseTime}</p>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </Container>
    </>
  );
}
