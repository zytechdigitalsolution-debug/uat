import { Mail, MapPin, Phone } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { CTABand } from "@/components/CTABand";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { contactFaq, contactHero, nextSteps } from "@/content/contact";
import { isPlaceholder, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact us: free Cyber Risk Snapshot",
  description:
    "Contact Zytech for a free Cyber Risk Snapshot, managed SOC, penetration testing, vCISO or DPDP compliance support. We reply within one working day.",
  path: "/contact",
});

export default function ContactPage() {
  const { email, phone, address } = site.contact;
  return (
    <>
      <Hero
        eyebrow={contactHero.eyebrow}
        title={contactHero.title}
        subtitle={contactHero.subtitle}
      />

      <section aria-labelledby="form-title" className="bg-surface py-16 md:py-20">
        <div className="container-content grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl border border-rule bg-white p-6 shadow-sm sm:p-8">
            <h2 id="form-title" className="mb-2 text-2xl font-bold">
              Send us a message
            </h2>
            <ContactForm />
          </div>

          <div className="space-y-6">
            <section
              aria-labelledby="details-title"
              className="rounded-2xl border border-rule bg-white p-6"
            >
              <h2 id="details-title" className="text-lg font-semibold">
                Contact details
              </h2>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-find" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Email: </span>
                    {isPlaceholder(email) ? (
                      email
                    ) : (
                      <a href={`mailto:${email}`} className="text-find underline">
                        {email}
                      </a>
                    )}
                  </span>
                </li>
                {phone && (
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 size-5 shrink-0 text-find" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Phone: </span>
                      {isPlaceholder(phone) ? (
                        phone
                      ) : (
                        <a
                          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                          className="text-find underline"
                        >
                          {phone}
                        </a>
                      )}
                    </span>
                  </li>
                )}
                {address && (
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-find" aria-hidden="true" />
                    <address className="not-italic">
                      <span className="sr-only">Address: </span>
                      {address}
                    </address>
                  </li>
                )}
              </ul>
            </section>

            <section
              aria-labelledby="next-title"
              className="rounded-2xl border border-rule bg-white p-6"
            >
              <h2 id="next-title" className="text-lg font-semibold">
                What happens next
              </h2>
              <ol className="mt-4 space-y-4">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-faq-title" className="bg-white py-16 md:py-20">
        <div className="container-content max-w-3xl">
          <h2 id="contact-faq-title" className="mb-8 text-3xl font-bold">
            Before you get in touch
          </h2>
          <Accordion items={contactFaq} />
        </div>
      </section>

      <CTABand />
    </>
  );
}
