import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { company, contact, navLinks } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="container-max section-y">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-14 md:flex-row md:items-end">
          <h2 className="font-display max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Let&rsquo;s build your next space.
          </h2>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-bg-primary transition-colors hover:bg-accent-hover"
          >
            Start a Project
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-10 pt-14 md:grid-cols-4">
          <div>
            <p className="eyebrow mb-4">{company.name}</p>
            <p className="text-sm text-ink-muted">{company.city}, Tamil Nadu</p>
            <p className="mt-2 text-sm text-ink-muted">{contact.address}</p>
          </div>

          <div>
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-2 text-sm text-ink-muted">
              {contact.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-ink-primary">
                    {phone}
                  </a>
                </li>
              ))}
              {contact.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="hover:text-ink-primary">
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Follow</p>
            <ul className="space-y-2">
              {contact.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-ink-muted md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="flex items-center gap-2 uppercase tracking-wider hover:text-ink-primary"
          >
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
