import HeroSlider from "@/components/home/HeroSlider";
import AboutSummary from "@/components/home/AboutSummary";
import ServicesGrid from "@/components/home/ServicesGrid";
import StatsCounters from "@/components/home/StatsCounters";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import TestimonialsSlider from "@/components/home/TestimonialsSlider";
import ClientsMarquee from "@/components/home/ClientsMarquee";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <AboutSummary />
      <ServicesGrid />
      <StatsCounters />
      <FeaturedProjects />
      <TestimonialsSlider />
      <ClientsMarquee />
    </>
  );
}
