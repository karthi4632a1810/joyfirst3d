import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import { company } from "@/data/content";
import { whoWeAre } from "@/data/images";

export const metadata: Metadata = {
  title: "Who We Are | Joy First Interiors",
};

export default function WhoWeArePage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        heading="An accredited interior partner, built for real sites"
        sub={`${company.name} delivers interior fit-out and project management across ${company.statesServed.length} states, with an ISO-certified process behind every job.`}
      />

      <section className="section-y">
        <div className="container-max grid gap-14 lg:grid-cols-2 lg:items-center">
          <ImagePlaceholder
            label="Site / team photography — replace placeholder"
            src={whoWeAre}
            alt="Joy First Interiors site"
            className="aspect-[4/5] w-full"
          />
          <div>
            <SectionHeading eyebrow="Our Story" heading="Process over promises" />
            <RevealOnScroll delay={0.15} className="mt-8 space-y-6 text-lg text-ink-muted">
              <p>
                {company.name} is a {company.city}-based interior contracting company handling
                residential and commercial fit-out work across {company.statesServed.join(", ")}.
              </p>
              <p>
                Every project runs under an accredited quality, environmental and safety
                management system — {company.certifications.join(", ")} — so the same standard
                applies whether the site is in Chennai or seven states away.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-border">
        <div className="container-max">
          <SectionHeading eyebrow="Accreditation" heading="Certified quality, environmental & safety systems" />
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {company.certifications.map((cert) => (
              <RevealOnScroll key={cert} className="border border-border p-8">
                <p className="font-display text-xl font-bold tracking-tight">{cert}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
