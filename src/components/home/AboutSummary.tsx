"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { company } from "@/data/content";
import { aboutSummary } from "@/data/images";

export default function AboutSummary() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth scroll translation offset for parallax
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section className="section-y hover-container">
      <div className="container-max grid gap-14 lg:grid-cols-2 lg:items-center">
        {/* Parent hover target (static wrapper) */}
        <div
          ref={containerRef}
          className="relative aspect-[4/5] w-full"
        >
          {/* Child that animates (clip & rotate) */}
          <div className="absolute inset-0 w-full h-full overflow-hidden hover-clip-rotate">
            <motion.div
              style={{ y, scale: 1.3 }}
              className="absolute inset-0 h-full w-full"
            >
              <Image
                src={aboutSummary}
                alt="Joy First Interiors completed project"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>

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
