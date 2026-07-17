"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import TiltCard from "@/components/shared/TiltCard";
import { services } from "@/data/content";

export default function ServicesGrid() {
  const targetRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [xRange, setXRange] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  useEffect(() => {
    const calculateX = () => {
      if (trackRef.current) {
        const trackWidth = trackRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        const diff = trackWidth - viewportWidth;
        setXRange(diff > 0 ? -diff : 0);
      }
    };

    // Calculate immediately and after a short delay to account for rendering/layout settling
    calculateX();
    const timer = setTimeout(calculateX, 100);

    window.addEventListener("resize", calculateX);
    return () => {
      window.removeEventListener("resize", calculateX);
      clearTimeout(timer);
    };
  }, []);

  // Map vertical scroll progress to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], [0, xRange]);

  return (
    <div ref={targetRef} className="relative h-[250vh] bg-transparent">
      <section className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="w-full">
          {/* Section heading centered and split in two lines */}
          <div className="container-max mb-12">
            <SectionHeading align="center" eyebrow="What We Do" heading={"Seven disciplines,\none accountable team"} />
          </div>

          {/* Horizontal Scroll Track wrapper slanted at -6 degrees */}
          <div className="relative flex items-center overflow-hidden py-16 -rotate-6">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex gap-6 pl-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] pr-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))]"
            >
              {services.map((service) => (
                <div
                  key={service.number}
                  className="w-[280px] sm:w-[360px] shrink-0 rotate-6"
                >
                  <TiltCard className="group h-[320px] bg-bg-secondary p-8 border border-white/5 rounded-2xl transition-all duration-300 hover:bg-bg-primary hover:border-accent/30 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="font-display text-sm font-semibold text-accent">{service.number}</span>
                      </div>
                      <h3 className="font-display mt-6 text-2xl font-bold tracking-tight text-ink-primary">
                        {service.title}
                      </h3>
                      <span className="mt-2 block h-px w-8 bg-accent transition-all duration-300 group-hover:w-16" />
                      <p className="mt-4 text-sm text-ink-muted leading-relaxed">{service.description}</p>
                    </div>
                  </TiltCard>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
