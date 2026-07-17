import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import TeamCard from "@/components/team/TeamCard";
import StaggerReveal from "@/components/shared/StaggerReveal";
import StaggerItem from "@/components/shared/StaggerItem";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team | Joy First Interiors",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        heading="The people behind every handover"
        sub="A cross-disciplinary team covering design, project management, civil and MEP execution."
      />

      <section className="section-y">
        <div className="container-max">
          <StaggerReveal className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <StaggerItem key={member.name + member.role}>
                <TeamCard member={member} />
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
