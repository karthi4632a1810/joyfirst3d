import SectionHeading from "@/components/shared/SectionHeading";
import Button from "@/components/shared/Button";
import ProjectCard from "@/components/projects/ProjectCard";
import StaggerReveal from "@/components/shared/StaggerReveal";
import StaggerItem from "@/components/shared/StaggerItem";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  const featured = projects.slice(0, 3);

  return (
    <section className="section-y border-t border-border">
      <div className="container-max">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Selected Work" heading="Recently completed projects" />
          <Button href="/projects" variant="outline">
            View All Projects
          </Button>
        </div>

        <StaggerReveal className="mt-14 grid gap-10 md:grid-cols-3">
          {featured.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
