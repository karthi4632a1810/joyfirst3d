import RevealOnScroll from "./RevealOnScroll";

export default function PageHero({
  eyebrow,
  heading,
  sub,
}: {
  eyebrow: string;
  heading: string;
  sub?: string;
}) {
  return (
    <section className="section-y border-b border-border pt-40">
      <div className="container-max">
        <RevealOnScroll>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="font-display max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            {heading}
          </h1>
          {sub && <p className="mt-6 max-w-xl text-lg text-ink-muted">{sub}</p>}
        </RevealOnScroll>
      </div>
    </section>
  );
}
