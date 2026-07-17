"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { Quote } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { testimonials } from "@/data/content";

import "swiper/css";
import "swiper/css/navigation";

export default function TestimonialsSlider() {
  return (
    <section className="section-y border-t border-border">
      <div className="container-max">
        <SectionHeading eyebrow="What Clients Say" heading="Trusted across every site" />

        <Swiper
          modules={[Autoplay, Navigation]}
          slidesPerView={1}
          spaceBetween={40}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          navigation
          className="testimonials-swiper mt-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <Quote className="text-accent" size={40} strokeWidth={1.5} />
              <p className="font-display mt-6 max-w-3xl text-2xl font-medium leading-snug tracking-tight md:text-3xl">
                {t.quote}
              </p>
              <p className="mt-8 text-sm uppercase tracking-wider text-ink-muted">
                {t.name} — <span className="text-ink-primary">{t.company}</span>
              </p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
