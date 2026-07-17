import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/shared/ContactForm";
import { contact, company } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact | Joy First Interiors",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        heading="Let's talk about your space"
        sub={`Reach the ${company.name} team directly, or send project details below.`}
      />

      <section className="section-y">
        <div className="container-max grid gap-14 lg:grid-cols-2">
          <ContactForm />

          <div className="space-y-10">
            <div>
              <p className="eyebrow mb-4">Phone</p>
              {contact.phones.map((phone) => (
                <p key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-lg text-ink-muted hover:text-ink-primary">
                    {phone}
                  </a>
                </p>
              ))}
            </div>

            <div>
              <p className="eyebrow mb-4">Email</p>
              {contact.emails.map((email) => (
                <p key={email}>
                  <a href={`mailto:${email}`} className="text-lg text-ink-muted hover:text-ink-primary">
                    {email}
                  </a>
                </p>
              ))}
            </div>

            <div>
              <p className="eyebrow mb-4">Address</p>
              <p className="text-lg text-ink-muted">{contact.address}</p>
            </div>

            <div className="aspect-video w-full overflow-hidden grayscale invert-[92%] contrast-[90%]">
              <iframe
                title="Joy First Interiors location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&z=14&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
