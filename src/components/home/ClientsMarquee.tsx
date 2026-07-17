import { clients } from "@/data/content";

export default function ClientsMarquee() {
  const track = [...clients, ...clients];

  return (
    <section className="section-y border-t border-border bg-bg-secondary">
      <div className="container-max mb-10">
        <p className="eyebrow">Trusted By</p>
      </div>

      <div className="group overflow-hidden border-y border-border">
        <div className="flex w-max animate-marquee gap-16 py-8 group-hover:[animation-play-state:paused]">
          {track.map((client, i) => (
            <span
              key={`${client}-${i}`}
              className="font-display whitespace-nowrap text-2xl font-bold tracking-tight text-ink-muted"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
