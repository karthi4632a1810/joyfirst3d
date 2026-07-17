import RevealOnScroll from "./RevealOnScroll";

export default function SectionHeading({
  eyebrow,
  heading,
  align = "left",
}: {
  eyebrow: string;
  heading: string;
  align?: "left" | "center";
}) {
  return (
    <RevealOnScroll className={align === "center" ? "text-center" : ""}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink-primary sm:text-5xl md:text-6xl whitespace-pre-line">
        {heading}
      </h2>
    </RevealOnScroll>
  );
}
