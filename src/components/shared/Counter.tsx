"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <span ref={ref} className="font-display text-5xl font-bold text-ink-primary md:text-6xl">
      {inView ? <CountUp end={value} duration={2} suffix={suffix} /> : `0${suffix}`}
    </span>
  );
}
