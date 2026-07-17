import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import ProjectCard from "@/components/projects/ProjectCard";
import StaggerReveal from "@/components/shared/StaggerReveal";
import StaggerItem from "@/components/shared/StaggerItem";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Joy First Interiors",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        heading="Completed interior fit-out projects"
        sub="Residential, commercial and industrial interiors delivered across seven states."
      />

      <section className="section-y">
        <div className="container-max">
          <StaggerReveal className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
