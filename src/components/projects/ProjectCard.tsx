import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import type { Project } from "@/data/projects";
import { projectCardImage } from "@/data/images";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative overflow-hidden">
        <ImagePlaceholder
          label="Project photography — replace placeholder"
          src={projectCardImage[project.slug]}
          alt={project.title}
          className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-bg-primary/80 text-ink-primary opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between">
        <div>
          <h3 className="font-display text-lg font-bold tracking-tight">{project.title}</h3>
          <p className="mt-1 text-sm text-ink-muted">{project.location}</p>
        </div>
        <span className="eyebrow">{project.category}</span>
      </div>
    </Link>
  );
}
