# JOY FIRST INTERIORS — React.js Upgrade Prompt (TUMAR-Style UI)

Goal: Rebuild joyfirst.in as a **React.js** site, keeping all existing Joy First content
(interior design/fit-out business), but applying the **visual language, motion system,
hover effects, and 3D/creative-agency feel of the TUMAR Envato template**.

This file has two parts:
- **Part A** — the copy-paste master prompt to give Claude Code
- **Part B** — the full supporting spec (content map, design tokens, page/component plan)
 so Claude Code has everything it needs in one place.

---

## PART A — Master Prompt (paste this into Claude Code)

```
Build a React.js website for "Joy First Interiors," a Chennai-based interior design
and fit-out company. Use the CONTENT from the existing joyfirst.in site (services,
about, testimonials, clients, contact info — provided below) but apply the VISUAL
DESIGN SYSTEM, layout structure, motion, and interaction patterns of a dark, editorial
creative-agency template (large oversized display typography, generous negative space,
smooth-scroll, scroll-triggered reveal animations, animated stat counters, hover-zoom
image cards, marquee/infinite-scroll text strips, and subtle 3D tilt/parallax effects
on cards and hero imagery).

TECH STACK:
- React 18 + Vite (or Next.js if routing/SEO matters — this is a real business site, so
  prefer Next.js 14 App Router for SEO + fast page loads)
- Tailwind CSS for styling, with a custom dark theme + accent color
- Framer Motion for scroll reveals, hover states, and page transitions
- Lenis for buttery smooth scrolling
- Swiper.js for the hero slider, testimonials slider, and clients logo carousel
- React Three Fiber + drei (lightweight use only) for a subtle 3D hero element or
  tilt-on-hover effect on service/project cards — do NOT overload the site with heavy
  3D scenes; interior design sites need to load fast and feel premium, not gamey
- react-countup for animated stat/number counters
- lucide-react for icons

DESIGN SYSTEM (TUMAR-inspired, adapted to an interior-design brand):
- Background: near-black / deep charcoal (#0e0e0e – #121212), NOT pure black
- Secondary surface: #1a1a1a for cards/sections
- Text: off-white (#f5f5f2) primary, warm gray (#9a9a95) muted
- Accent: a warm gold/brass or terracotta tone (interior-design appropriate — avoid
  neon lime since this is a home-interiors brand, not a tech agency) — e.g. #c9a15a
- Typography: large, bold, tight-tracking display sans for headlines (48–120px scaling
  responsively), clean sans-serif for body copy, small uppercase letter-spaced labels
  above section headings (e.g. "OUR SERVICES", "WHO WE ARE")
- Generous vertical rhythm: 100–160px between major sections
- Rounded corners kept minimal/sharp (agency-editorial feel, not soft/rounded like a
  typical interior-design template)

MOTION & INTERACTION REQUIREMENTS:
1. Preloader: brief animated "Loading..." intro before first paint, fading into the hero
2. Smooth scroll site-wide via Lenis
3. Scroll-reveal: every section's heading + content fades up (opacity 0→1, y: 40→0)
   as it enters viewport, staggered per child element
4. Hero: full-viewport slider (rotate through 2–3 headline variants pulled from the
   existing "What are interior details?" / "An interior design" copy), with a scroll-down
   indicator arrow, and a subtle parallax/3D-tilt on the hero image on mouse move
5. Service cards ("Interior Fit Out," "Civil," "HVAC," "Electrical," "FAS," "Networking,"
   "PMC"): numbered 01–07 like TUMAR's "What We Do" section, icon + title + description,
   hover state = image/icon scale-up + accent underline draw + slight card lift (translateY)
6. Stats/accreditation section: animated count-up numbers on scroll into view (e.g.
   years of experience, projects completed, ISO certifications, states served)
7. Testimonials: horizontal Swiper slider with fade/slide transition, large quote mark,
   client name/company in small caps
8. Clients logo strip: continuous horizontal marquee (auto-scroll, pause on hover)
9. "About" section: alternating image/text layout like TUMAR's "Advantages" section,
   images with subtle scale-on-scroll (parallax zoom)
10. Footer: large CTA headline, multi-column nav/contact layout, animated social icons,
    back-to-top button with smooth scroll

PAGES/ROUTES (mirror the existing joyfirst.in sitemap):
- / (Home) — hero, about summary, services grid, endorsements/stats, testimonials,
  clients marquee, footer
- /who-we-are — full company story, ISO accreditation details, team culture
- /team — team member grid (photo, name, role) styled like TUMAR's "Our Creative Team"
- /guidance — process/guidance content, styled like TUMAR's "Work Process" numbered steps
- /projects — portfolio grid of completed interior projects (use TUMAR's creative-grid /
  hover-zoom card pattern), each linking to a project detail page with an image gallery
- /blog — blog listing grid
- /blog/[slug] — single post template
- /contact — contact form, phone/email/address block, embedded map, WhatsApp CTA button
  (preserve the floating WhatsApp icon from the current site)

CONTENT TO PRESERVE (do not invent new business facts — use what's provided):
- Company: Joy First Interiors, Chennai-based interior contracting company, ISO
  9001:2015 / ISO 14001:2015 / ISO 45001:2018 accredited, handles residential +
  commercial interior fit-out across Tamil Nadu, Kerala, Karnataka, Telangana,
  Maharashtra, Gujarat, Punjab
- 7 services: Interior Fit Out, Civil, HVAC, Electrical, FAS (Fire Alarm System),
  Networking, PMC (Project Management Consultancy)
- Testimonials from: Ocean Lifespaces India, Adithyaram Group, Core Plasto Enterprises,
  Siemens Gamesa, plus individual clients
- Contact: 78450 50502 / 044 4860 4600, arjun@joyfirst.in / info@joyfirst.in, address
  in Mylapore, Chennai; social: Instagram, YouTube, LinkedIn, Facebook, Threads
- Keep the WhatsApp floating action button

DELIVERABLE:
Scaffold the full project structure first (routes + shared layout + design tokens),
then build section-by-section starting with Home, applying every motion/interaction
requirement above. After each major section, briefly note any content I need to supply
(new photography, team photos, project galleries) since the current site's images are
low-res/stock and should be upgraded for a premium agency feel.
```

---

## PART B — Supporting Spec

### 1. Content Map (Joy First → TUMAR-style Section)

| Joy First Content (existing) | TUMAR-Style Treatment |
|---|---|
| "What are interior details?" / "An interior design" hero copy | Rotating hero slider headlines, huge display type, scroll-down arrow |
| "About Joy First" + ISO accreditation | "Who We Are" style two-column section (copy + image), badges styled as small accreditation chips |
| 7 Services (Interior Fit Out → PMC) | "What We Do" numbered 01–07 list w/ icon, hover-reveal underline |
| "Our Endorsements" intro copy | Section eyebrow + heading treatment, feeds into stats |
| Testimonials (8 quotes) | Swiper slider, big quotation mark, TUMAR-style large pull-quote typography |
| Client logos (c1–c10) | Infinite horizontal marquee strip |
| Footer (logo, phone, email, network states, address, socials) | TUMAR's large-CTA multi-column footer, "Let's build your dream space" style closing headline |
| WhatsApp floating button | Keep functionally identical, restyle to match accent color |

### 2. New Sections to Add (not in original, but expected on an upgraded agency-style site)
- **Stats/counters row** (e.g. "10+ Years", "500+ Projects", "3 ISO Certifications", "7 States") — TUMAR's "Our Skills" pattern, using count-up animation. *(Confirm real numbers with the client before publishing.)*
- **Featured Projects grid** on the homepage (3–6 projects) linking to a full `/projects` portfolio page — TUMAR's "Projects" preview pattern with hover-zoom images and title reveal
- **Process/Guidance steps** (numbered 01–04, e.g. Consultation → Design → Execution → Handover) — maps naturally onto the existing `/guidance` page

### 3. Design Tokens (starting point — refine after brand review)

```css
--bg-primary: #0e0e0e;
--bg-secondary: #1a1a1a;
--text-primary: #f5f5f2;
--text-muted: #9a9a95;
--accent: #c9a15a;      /* warm brass/gold, fits interior-design brand */
--accent-hover: #ddb877;
--border: #2a2a2a;

--font-display: "Neue Montreal", "General Sans", sans-serif;  /* confirm license/availability */
--font-body: "Inter", sans-serif;

--section-spacing-desktop: 140px;
--section-spacing-mobile: 64px;
--container-max: 1400px;
```

### 4. Component List

```
components/
  layout/
    Navbar.tsx        (logo left, nav center/right, phone number CTA, hamburger on mobile)
    Footer.tsx
    Preloader.tsx
    SmoothScrollProvider.tsx
    WhatsAppButton.tsx (floating, fixed position)
  home/
    HeroSlider.tsx
    AboutSummary.tsx
    ServicesGrid.tsx        (numbered 01–07)
    StatsCounters.tsx
    TestimonialsSlider.tsx
    ClientsMarquee.tsx
    FeaturedProjects.tsx
  projects/
    ProjectCard.tsx
    ProjectGallery.tsx
  team/
    TeamCard.tsx
  shared/
    SectionHeading.tsx (eyebrow label + big heading)
    RevealOnScroll.tsx
    Counter.tsx
    Button.tsx
    TiltCard.tsx (subtle 3D hover tilt using CSS transform or R3F)
```

### 5. Suggested 3D / Motion Touches (kept tasteful for a home-interiors brand)
- Hero image: mouse-move parallax tilt (max 6–8° rotation, not gimmicky)
- Service & project cards: `TiltCard` — subtle perspective tilt + shadow lift on hover
- Section transitions: fade + slight scale on scroll-in, staggered by 80–120ms per child
- Avoid: heavy WebGL backgrounds, particle systems, or anything that slows mobile load —
  this audience (homeowners/business clients researching interior designers) needs fast,
  trustworthy, premium — not flashy-slow

### 6. Notes / Open Items Before Building
1. Real photography — current site images are low-res; recommend new professional
   project photography for the portfolio grid to make the TUMAR-style hover-zoom cards
   look premium.
2. Confirm real stats (years in business, projects completed) before adding the
   animated counters section — do not fabricate numbers.
3. Confirm brand accent color with the client — gold/brass suggested here as a
   placeholder that fits "interior design," but the current site doesn't specify one.
4. Decide: Next.js (recommended for SEO — this is a lead-gen business site that likely
   depends on Google search) vs. plain Vite React SPA.