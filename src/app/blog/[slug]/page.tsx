import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/shared/PageHero";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { posts } from "@/data/blog";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  return { title: post ? `${post.title} | Joy First Interiors` : "Post Not Found" };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={post.date} heading={post.title} sub={post.excerpt} />

      <section className="section-y">
        <div className="container-max max-w-3xl">
          <RevealOnScroll className="space-y-6 text-lg text-ink-muted">
            <p>
              Full post content for &ldquo;{post.title}&rdquo; goes here — replace this
              placeholder with the published article body.
            </p>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
