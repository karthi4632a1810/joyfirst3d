import Counter from "@/components/shared/Counter";
import StaggerReveal from "@/components/shared/StaggerReveal";
import StaggerItem from "@/components/shared/StaggerItem";
import { stats } from "@/data/content";

export default function StatsCounters() {
  return (
    <section className="section-y border-t border-border bg-bg-secondary">
      <div className="container-max">
        <StaggerReveal className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center md:text-left">
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-3 text-sm uppercase tracking-wider text-ink-muted">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
