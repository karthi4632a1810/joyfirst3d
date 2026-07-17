import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import StaggerReveal from "@/components/shared/StaggerReveal";
import StaggerItem from "@/components/shared/StaggerItem";
import { processSteps } from "@/data/content";

export const metadata: Metadata = {
  title: "Guidance | Joy First Interiors",
};

export default function GuidancePage() {
  return (
    <>
      <PageHero
        eyebrow="Guidance"
        heading="How a Joy First project runs"
        sub="Four stages, one accountable team, from first consultation to handover."
      />

      <section className="section-y">
        <div className="container-max">
          <StaggerReveal className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <StaggerItem key={step.number} className="bg-bg-primary p-8">
                <span className="font-display text-sm text-accent">{step.number}</span>
                <h3 className="font-display mt-8 text-2xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm text-ink-muted">{step.description}</p>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
