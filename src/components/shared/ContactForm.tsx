"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="border border-border p-8 text-ink-muted">
        Thanks — your message has been received. We&rsquo;ll be in touch shortly.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="eyebrow mb-2 block" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full border border-border bg-transparent px-4 py-3 text-ink-primary outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="eyebrow mb-2 block" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border border-border bg-transparent px-4 py-3 text-ink-primary outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="eyebrow mb-2 block" htmlFor="message">
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full border border-border bg-transparent px-4 py-3 text-ink-primary outline-none focus:border-accent"
        />
      </div>

      <button
        type="submit"
        className="bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-bg-primary transition-colors hover:bg-accent-hover"
      >
        Send Message
      </button>
    </form>
  );
}
