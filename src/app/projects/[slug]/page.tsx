import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/shared/PageHero";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { projects } from "@/data/projects";
import { projectImages } from "@/data/images";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  return { title: project ? `${project.title} | Joy First Interiors` : "Project Not Found" };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const gallery = projectImages[project.slug] ?? [];

  return (
    <>
      <PageHero
        eyebrow={`${project.category} — ${project.location}`}
        heading={project.title}
      />

      <section className="section-y">
        <div className="container-max grid gap-6 md:grid-cols-2">
          {gallery.map((src, i) => (
            <RevealOnScroll key={src} delay={i * 0.05}>
              <ImagePlaceholder
                label="Project gallery photography — replace placeholder"
                src={src}
                alt={`${project.title} — photo ${i + 1}`}
                className="aspect-[4/3] w-full"
              />
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}
