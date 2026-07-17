import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import StaggerReveal from "@/components/shared/StaggerReveal";
import StaggerItem from "@/components/shared/StaggerItem";
import { posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog | Joy First Interiors",
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Journal" heading="Notes on interior fit-out & PMC" />

      <section className="section-y">
        <div className="container-max">
          <StaggerReveal className="divide-y divide-border border-t border-border">
            {posts.map((post) => (
              <StaggerItem key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-2 py-8 md:flex-row md:items-baseline md:justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-accent">
                      {post.title}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm text-ink-muted">{post.excerpt}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wider text-ink-muted">{post.date}</span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
