import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import type { TeamMember } from "@/data/team";

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="group">
      <ImagePlaceholder
        label="Team photo — replace placeholder"
        src={member.photo}
        alt={member.name}
        className="aspect-[3/4] w-full transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <p className="font-display mt-4 text-lg font-bold tracking-tight">{member.name}</p>
      <p className="mt-1 text-sm uppercase tracking-wider text-ink-muted">{member.role}</p>
    </div>
  );
}
