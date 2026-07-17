import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import { company } from "@/data/content";
import { aboutSummary } from "@/data/images";

export default function AboutSummary() {
  return (
    <section className="section-y">
      <div className="container-max grid gap-14 lg:grid-cols-2 lg:items-center">
        <ImagePlaceholder
          label="Completed project photography — replace placeholder"
          src={aboutSummary}
          alt="Joy First Interiors completed project"
          className="aspect-[4/5] w-full"
        />

        <div>
          <SectionHeading eyebrow="Who We Are" heading="An interior design partner built on process" />
          <RevealOnScroll delay={0.15} className="mt-8 space-y-6">
            <p className="text-lg text-ink-muted">
              {company.name} is a {company.city}-based interior fit-out and project management
              company delivering residential and commercial interiors across{" "}
              {company.statesServed.length} states — {company.statesServed.join(", ")}.
            </p>
            <div className="flex flex-wrap gap-3">
              {company.certifications.map((cert) => (
                <span
                  key={cert}
                  className="border border-border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink-muted"
                >
                  {cert}
                </span>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
