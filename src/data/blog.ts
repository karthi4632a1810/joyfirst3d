export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
};

// PLACEHOLDER blog posts — replace with real published content.
export const posts: Post[] = [
  {
    slug: "choosing-an-interior-fit-out-partner",
    title: "Choosing an Interior Fit-Out Partner",
    excerpt: "What to look for when evaluating a fit-out contractor for a commercial project.",
    date: "2026-01-14",
  },
  {
    slug: "why-iso-certification-matters-in-interiors",
    title: "Why ISO Certification Matters in Interiors",
    excerpt: "How ISO 9001, 14001 and 45001 accreditation shape our process on every site.",
    date: "2026-02-02",
  },
  {
    slug: "planning-a-multi-state-rollout",
    title: "Planning a Multi-State Interior Rollout",
    excerpt: "Coordinating civil, electrical and HVAC across sites in seven states.",
    date: "2026-03-10",
  },
];
