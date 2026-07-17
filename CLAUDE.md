# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Joy First Interiors marketing site — a Next.js 14 (App Router) rebuild of joyfirst.in for a
Chennai-based interior fit-out and project-management company. Visual/motion direction follows
the TUMAR Envato template (dark editorial creative-agency style) adapted to an interior-design
brand. Full spec, content map, and design tokens live in `plan.md` at the repo root — read it
before making structural or design-system changes; this file only covers what's actually built.

## Commands

```
npm run dev      # start dev server (localhost:3000)
npm run build    # production build — also runs TypeScript typecheck + ESLint
npm run start    # serve the production build
npm run lint     # ESLint only
```

There is no test suite configured. There is no `.git` repository initialized in this directory yet.

## Architecture

**Stack:** Next.js 14 App Router + TypeScript, Tailwind CSS, Framer Motion, Lenis (smooth scroll),
Swiper (sliders/marquee-adjacent), React Three Fiber + drei (single hero 3D element), react-countup,
lucide-react.

Note: `@react-three/fiber`/`@react-three/drei` are pinned to the `^8`/`^9` lines, not latest —
`@react-three/fiber@9.x` requires React 19, and this project is on React 18 (Next 14's default).
Do not bump these past the React-18-compatible range without also moving off Next 14.

**Server/Client component boundary** is the main thing to respect when adding sections:
- Route files under `src/app/**/page.tsx` are Server Components and export `metadata` (per-page
  `<title>`). Keep them that way — don't import `framer-motion` or other client-only APIs directly
  into a `page.tsx`, or the `metadata` export breaks.
- Any component that calls `motion.*` directly must start with `"use client"`. Rather than
  sprinkling `motion.div` through page files, scroll/stagger animation is factored into reusable
  client wrappers in `src/components/shared/`:
  - `RevealOnScroll` — single-element fade+slide-up on scroll into view
  - `StaggerReveal` + `StaggerItem` — parent/child pair for staggered grid/list reveals (the split
    exists specifically so a Server Component `page.tsx` can compose them without becoming a
    Client Component itself)
  - `TiltCard` — mouse-driven 3D tilt (CSS transform via Framer Motion springs, not R3F)
  - `Counter` — count-up-on-scroll-into-view number
- `SmoothScrollProvider` (Lenis) and `Preloader` wrap the whole tree from `src/app/layout.tsx`.

**Content is centralized, not hardcoded in components.** Everything sourced from the business
(services, testimonials, contact info, stats, ISO certs, states served, nav links, hero copy) lives
in `src/data/content.ts`. Projects, team roster, and blog posts have their own files
(`src/data/projects.ts`, `team.ts`, `blog.ts`). When changing copy or adding a service/testimonial/
stat, edit the data file — don't edit the section component.

**Placeholder content that must be replaced before this ships**, all marked with a
`// PLACEHOLDER` comment at the point of use:
- `stats` in `content.ts` — invented figures (years in business, project count); confirm real
  numbers with the client.
- `testimonials` quote text in `content.ts` — the client names are real, the quotes are not; get
  actual testimonial copy.
- `projects` in `projects.ts`, `team` in `team.ts`, `posts` in `blog.ts` — placeholder entries.
- All photography is temporary stock (Unsplash, hotlinked via `images.unsplash.com`) so the design
  is reviewable with real images in place instead of gray boxes — there was no source photography
  to use, and the original site's images were flagged as too low-res for this design direction
  anyway. Every URL is centralized in `src/data/images.ts` (categorized by scene: living room,
  kitchen, office, industrial, electrical, networking, portraits) and mapped onto hero background,
  about/who-we-are images, project cards/galleries (`projectImages` keyed by slug), and team
  photos (`teamPhotos`). `ImagePlaceholder` (`src/components/shared/`) renders the real photo via
  `next/image` when given a `src`, and falls back to a labeled gradient block otherwise — swap the
  URLs in `images.ts` for real photography before launch; `next.config.mjs` will need its
  `images.remotePatterns` updated (or removed) once nothing points at `images.unsplash.com`.
- Display font is Space Grotesk / body is Inter (Google Fonts via `next/font/google`, wired in
  `src/app/layout.tsx`) — `plan.md` suggested "Neue Montreal"/"General Sans" but flagged licensing
  as unconfirmed, so this is a substitute pending brand-font confirmation.
- `ContactForm` (`src/components/shared/ContactForm.tsx`) only sets local `submitted` state on
  submit — there's no backend/email endpoint wired up yet.
- The Contact page map is a live Google Maps iframe embed built from `contact.address` (no API key
  needed for the basic embed URL) — this one is real, not a placeholder, and needs no swap-out.

**Routes implemented:** `/`, `/who-we-are`, `/team`, `/guidance`, `/projects`,
`/projects/[slug]`, `/blog`, `/blog/[slug]`, `/contact` — matching the sitemap in `plan.md`.
`/projects/[slug]` and `/blog/[slug]` use `generateStaticParams` off the data files, so a new
project or post is picked up automatically just by adding an entry to `projects.ts`/`blog.ts`.

**Design tokens** (colors, font families, section spacing, the `animate-marquee` keyframe used by
`ClientsMarquee`) are defined in `tailwind.config.ts`, not `globals.css` — `globals.css` only holds
the CSS variable wiring for the two font families and a few `@layer utilities` shortcuts
(`.eyebrow`, `.container-max`, `.section-y`).
