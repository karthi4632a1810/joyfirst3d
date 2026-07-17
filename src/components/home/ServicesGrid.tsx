import SectionHeading from "@/components/shared/SectionHeading";
import TiltCard from "@/components/shared/TiltCard";
import StaggerReveal from "@/components/shared/StaggerReveal";
import StaggerItem from "@/components/shared/StaggerItem";
import { services } from "@/data/content";

export default function ServicesGrid() {
  return (
    <section id="services" className="section-y border-t border-border">
      <div className="container-max">
        <SectionHeading eyebrow="What We Do" heading="Seven disciplines, one accountable team" />

        <StaggerReveal className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.number}>
              <TiltCard className="group h-full bg-bg-secondary p-8 transition-colors hover:bg-bg-primary">
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm text-accent">{service.number}</span>
                </div>
                <h3 className="font-display mt-8 text-2xl font-bold tracking-tight">
                  {service.title}
                </h3>
                <span className="mt-2 block h-px w-8 bg-accent transition-all duration-300 group-hover:w-16" />
                <p className="mt-4 text-sm text-ink-muted">{service.description}</p>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
