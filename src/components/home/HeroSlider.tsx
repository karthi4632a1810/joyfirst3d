"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { heroSlides, stats } from "@/data/content";
import { heroBackground } from "@/data/images";

/* ------------------------------------------------------------------ *
 * 2.5D layered hero — cinematic depth planes driven by springed mouse
 * parallax + scroll, with continuous (desynced) float loops. All motion
 * is GPU-friendly transform/opacity. Materials are hand-built in CSS so
 * the scene is self-contained and dependency-free.
 * ------------------------------------------------------------------ */

type FloatSpec = {
  y: number;
  rotate: number;
  scale: number;
  duration: number;
  delay: number;
};

function FloatingLayer({
  sx,
  sy,
  scroll,
  parallax,
  scrollShift = 0,
  scrollRotate = 0,
  float,
  enterDelay = 0,
  className = "",
  style,
  reduced,
  children,
}: {
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  scroll: MotionValue<number>;
  parallax: number;
  scrollShift?: number;
  scrollRotate?: number;
  float: FloatSpec;
  enterDelay?: number;
  className?: string;
  style?: CSSProperties;
  reduced: boolean | null;
  children: ReactNode;
}) {
  const mouseX = useTransform(sx, [-0.5, 0.5], [-parallax, parallax]);
  const mouseY = useTransform(sy, [-0.5, 0.5], [-parallax, parallax]);
  const scrollY = useTransform(scroll, [0, 1], [0, scrollShift]);
  const y = useTransform<number, number>([mouseY, scrollY], ([m, s]) => m + s);
  const rotate = useTransform(scroll, [0, 1], [0, scrollRotate]);

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ x: reduced ? 0 : mouseX, y: reduced ? scrollY : y, rotate }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: enterDelay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        style={style}
        animate={
          reduced
            ? undefined
            : {
                y: [0, -float.y, 0],
                rotate: [0, float.rotate, 0],
                scale: [1, float.scale, 1],
              }
        }
        transition={
          reduced
            ? undefined
            : {
                duration: float.duration,
                delay: float.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ----------------------------- materials ---------------------------- */

function GoldRing({ size, thickness }: { size: number; thickness: number }) {
  const mask = `radial-gradient(farthest-side, transparent calc(100% - ${thickness}px), #000 calc(100% - ${thickness}px))`;
  return (
    <div style={{ width: size, height: size }} className="relative flex items-center justify-center">
      {/* Outer Ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 120deg, #5c4718, #caa25a, #f6e6b8, #9c7636, #e8cf8f, #6b5322, #caa25a, #5c4718)",
          WebkitMask: mask,
          mask,
          filter: "saturate(118%)",
          boxShadow:
            "0 40px 80px rgba(0,0,0,0.55), inset 0 0 22px rgba(255,255,255,0.18)",
        }}
      />
      <div
        className="absolute inset-0 rounded-full opacity-70 mix-blend-screen"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0 58%, rgba(255,255,255,0.75) 71%, transparent 82% 100%)",
          WebkitMask: mask,
          mask,
        }}
      />
      
      {/* Inner Logo Branding Medallion */}
      <div className="absolute inset-[18px] rounded-full overflow-hidden bg-black flex items-center justify-center p-3.5 shadow-[inset_0_2px_6px_rgba(255,255,255,0.08),0_10px_30px_rgba(0,0,0,0.5)] select-none pointer-events-none">
        <div className="relative w-full h-full">
          <Image
            src="/logo.png"
            alt="Joy First Interiors Logo"
            fill
            sizes="180px"
            className="object-contain"
            style={{ filter: "invert(1) hue-rotate(180deg) brightness(1.6) saturate(1.6)" }}
            priority
          />
        </div>
      </div>
    </div>
  );
}

function TravertineBlock({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: "linear-gradient(150deg, #ece3d4 0%, #d9ccb7 46%, #c2b298 100%)",
        boxShadow:
          "0 44px 72px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.5), inset -8px -8px 22px rgba(0,0,0,0.16)",
      }}
      className="relative overflow-hidden rounded-[22px] flex flex-col items-center justify-center text-center p-3"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "repeating-linear-gradient(2deg, transparent 0 9px, rgba(138,118,88,0.16) 9px 11px)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/40 to-transparent" />
      
      <div className="relative z-10 flex flex-col items-center select-none">
        <span className="font-display text-4xl font-extrabold leading-none tracking-tight text-[#5c4a30]">
          20
        </span>
        <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.25em] text-[#705c43]">
          Years
        </span>
      </div>
    </div>
  );
}

function MarblePanel({ width, height }: { width: number; height: number }) {
  return (
    <div
      style={{
        width,
        height,
        background: "linear-gradient(160deg, #f4f2ee 0%, #dddbd6 58%, #c9c7c3 100%)",
        boxShadow:
          "0 52px 92px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.7)",
      }}
      className="relative overflow-hidden rounded-[20px] flex flex-col justify-start items-center pt-8 px-4"
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "linear-gradient(115deg, transparent 40%, rgba(120,120,132,0.35) 46%, transparent 52%), linear-gradient(72deg, transparent 60%, rgba(88,88,100,0.24) 64%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
      
      <p className="relative z-10 font-display text-center text-xs font-semibold tracking-wide text-[#3f3f46]/80 leading-relaxed max-w-[110px] select-none">
        &ldquo;Details define the design&rdquo;
      </p>
    </div>
  );
}

function GlassCard({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="relative w-[210px] overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-[0_24px_54px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
      <p className="text-[10px] uppercase tracking-[0.24em] text-ink-muted">{label}</p>
      <p
        className={`mt-1.5 font-display text-2xl font-bold tracking-tight ${
          accent ? "text-accent" : "text-ink-primary"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

/* ------------------------------- hero ------------------------------- */

const materials = [
  { name: "Travertine", swatch: "linear-gradient(135deg,#ece3d4,#c2b298)" },
  { name: "Brushed Brass", swatch: "linear-gradient(135deg,#f6e6b8,#9c7636)" },
  { name: "Smoked Glass", swatch: "linear-gradient(135deg,#3a3a40,#17171a)" },
  { name: "Carrara Marble", swatch: "linear-gradient(135deg,#f4f2ee,#c9c7c3)" },
];

const enter: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function HeroSlider() {
  const slide = heroSlides[0];
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const spring = { stiffness: 50, damping: 18, mass: 0.8 };
  const sx = useSpring(mvX, spring);
  const sy = useSpring(mvY, spring);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mvX.set((e.clientX - rect.left) / rect.width - 0.5);
    mvY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  // Central render — mouse parallax + scroll zoom/drift.
  const imgX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const imgY = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const imgScrollY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const imgY2 = useTransform<number, number>([imgY, imgScrollY], ([m, s]) => m + s);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.2]);

  // Fog thickens on scroll.
  const fogOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 0.85]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const particles = [
    { top: "18%", left: "20%", size: 6, p: 46, f: { y: 20, rotate: 0, scale: 1, duration: 9.4, delay: 0 } },
    { top: "62%", left: "12%", size: 4, p: 54, f: { y: 26, rotate: 0, scale: 1, duration: 11.2, delay: 0.6 } },
    { top: "30%", left: "78%", size: 5, p: 50, f: { y: 22, rotate: 0, scale: 1, duration: 10.1, delay: 1.2 } },
    { top: "80%", left: "66%", size: 7, p: 58, f: { y: 30, rotate: 0, scale: 1, duration: 12.6, delay: 0.3 } },
    { top: "46%", left: "50%", size: 3, p: 42, f: { y: 18, rotate: 0, scale: 1, duration: 8.7, delay: 1.6 } },
    { top: "10%", left: "58%", size: 4, p: 52, f: { y: 24, rotate: 0, scale: 1, duration: 10.8, delay: 0.9 } },
  ];

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mvX.set(0);
        mvY.set(0);
      }}
      className="relative h-screen min-h-[680px] overflow-hidden"
    >
      {/* base gradient wash */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_10%,#17171b,#0e0e0e_55%,#0b0b0d_100%)]" />
      {/* volumetric brass glow behind the composition */}
      <div className="pointer-events-none absolute right-[-6%] top-[18%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(201,161,90,0.16),transparent_62%)] blur-2xl" />

      <div className="container-max relative z-10 grid h-full items-center gap-6 pb-6 pt-28 lg:grid-cols-[45fr_55fr] lg:gap-8 lg:pt-32">
        {/* -------------------------- LEFT -------------------------- */}
        <motion.div style={{ y: reduced ? 0 : textY }}>
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}>
            <motion.p variants={enter} className="eyebrow mb-3">
              {slide.eyebrow}
            </motion.p>

            <motion.h1
              variants={enter}
              className="font-display text-4xl font-bold leading-[1.0] tracking-tight text-ink-primary sm:text-5xl lg:text-6xl xl:text-[4.5rem]"
            >
              {slide.headline}
            </motion.h1>

            <motion.p variants={enter} className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
              {slide.sub}
            </motion.p>

            <motion.div variants={enter} className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/15 bg-white/[0.06] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-ink-primary backdrop-blur-md transition-all duration-500 hover:border-accent/60 hover:shadow-[0_0_40px_rgba(201,161,90,0.35)]"
              >
                <span className="pointer-events-none absolute inset-0 -z-10 translate-y-full bg-gradient-to-r from-accent/25 via-accent/40 to-accent/25 transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="transition-colors duration-500 group-hover:text-white">Start a Project</span>
                <ArrowRight size={17} className="transition-transform duration-500 group-hover:translate-x-1.5" />
              </Link>

              <Link
                href="/projects"
                className="text-sm font-semibold uppercase tracking-wider text-ink-muted transition-colors hover:text-ink-primary"
              >
                View Projects
              </Link>
            </motion.div>

            {/* project statistics */}
            <motion.div 
              variants={enter} 
              className="mt-8 flex items-center gap-8 rounded-2xl border border-white/5 bg-white/[0.02] px-6 py-4.5 backdrop-blur-md w-fit hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
            >
              <div className="flex flex-col">
                <p className="font-display text-3xl font-extrabold tracking-tight text-accent">
                  {stats[1].value}
                  <span className="text-ink-primary">{stats[1].suffix}</span>
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">{stats[1].label}</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="flex flex-col">
                <p className="font-display text-3xl font-extrabold tracking-tight text-accent">
                  {stats[3].value}
                  <span className="text-ink-primary">{stats[3].suffix}</span>
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">{stats[3].label}</p>
              </div>
            </motion.div>

            {/* material labels */}
            <motion.div variants={enter} className="mt-6 flex flex-wrap gap-2.5">
              {materials.map((m) => (
                <span
                  key={m.name}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/5 bg-white/[0.02] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-primary backdrop-blur-sm transition-all duration-300 hover:border-white/12 hover:bg-white/[0.06] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)] cursor-default"
                >
                  <span 
                    className="h-3 w-3 rounded-full ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110" 
                    style={{ 
                      background: m.swatch,
                      boxShadow: m.name === "Brushed Brass" ? "0 0 10px rgba(246,230,184,0.45)" : 
                                 m.name === "Travertine" ? "0 0 10px rgba(236,227,212,0.3)" :
                                 m.name === "Smoked Glass" ? "0 0 10px rgba(58,58,64,0.3)" : 
                                 "0 0 10px rgba(244,242,238,0.3)"
                    }} 
                  />
                  <span className="text-ink-muted transition-colors duration-300 group-hover:text-ink-primary">{m.name}</span>
                </span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* -------------------------- RIGHT ------------------------- */}
        <div className="relative hidden h-[450px] w-full lg:block xl:h-[530px]">
          {/* marble panel — deep back */}
          <FloatingLayer
            sx={sx} sy={sy} scroll={scrollYProgress} reduced={reduced}
            parallax={12} scrollShift={64} enterDelay={0.5}
            float={{ y: 10, rotate: 1.2, scale: 1.02, duration: 12.5, delay: 0.4 }}
            className="right-[2%] top-[2%] z-10"
          >
            <MarblePanel width={150} height={230} />
          </FloatingLayer>

          {/* central architectural render */}
          <motion.div
            className="absolute left-[6%] top-[9%] z-20 h-[74%] w-[70%] overflow-hidden rounded-[26px] border border-white/10 shadow-[0_60px_120px_rgba(0,0,0,0.6)]"
            style={{ x: reduced ? 0 : imgX, y: reduced ? imgScrollY : imgY2 }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div className="absolute inset-0" style={{ scale: reduced ? 1.06 : imgScale }}>
              <Image
                src={heroBackground}
                alt="Luxury interior render"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            {/* glass reflection sweep */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15" />
            {/* interior vignette */}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.7)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>

          {/* glass strip */}
          <FloatingLayer
            sx={sx} sy={sy} scroll={scrollYProgress} reduced={reduced}
            parallax={30} scrollShift={-40} enterDelay={0.7}
            float={{ y: 16, rotate: 2, scale: 1, duration: 9.6, delay: 0.8 }}
            className="left-[2%] top-[26%] z-30"
          >
            <div className="h-[210px] w-[26px] rounded-full border border-white/12 bg-white/[0.05] shadow-[0_24px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-md" />
          </FloatingLayer>

          {/* travertine block */}
          <FloatingLayer
            sx={sx} sy={sy} scroll={scrollYProgress} reduced={reduced}
            parallax={26} scrollShift={-34} enterDelay={0.6}
            float={{ y: 14, rotate: -2.5, scale: 1.03, duration: 8.8, delay: 0.2 }}
            className="left-[-3%] top-[8%] z-30"
          >
            <TravertineBlock size={132} />
          </FloatingLayer>

          {/* brushed gold ring — rotates on scroll + slow drift */}
          <FloatingLayer
            sx={sx} sy={sy} scroll={scrollYProgress} reduced={reduced}
            parallax={34} scrollShift={44} scrollRotate={140} enterDelay={0.55}
            float={{ y: 18, rotate: 0, scale: 1, duration: 11.4, delay: 0.5 }}
            className="bottom-[6%] right-[6%] z-40"
          >
            <GoldRing size={220} thickness={18} />
          </FloatingLayer>

          {/* smoked glass info cards — foreground */}
          <FloatingLayer
            sx={sx} sy={sy} scroll={scrollYProgress} reduced={reduced}
            parallax={44} scrollShift={96} enterDelay={0.8}
            float={{ y: 20, rotate: -1.5, scale: 1, duration: 10.2, delay: 0.9 }}
            className="right-[-4%] top-[24%] z-50"
          >
            <GlassCard label="Certified" value="ISO 9001" accent />
          </FloatingLayer>

          <FloatingLayer
            sx={sx} sy={sy} scroll={scrollYProgress} reduced={reduced}
            parallax={50} scrollShift={-90} enterDelay={0.95}
            float={{ y: 22, rotate: 1.8, scale: 1, duration: 9.1, delay: 0.4 }}
            className="bottom-[10%] left-[8%] z-50"
          >
            <GlassCard label="Projects delivered" value={`${stats[1].value}${stats[1].suffix}`} />
          </FloatingLayer>

          {/* light particles */}
          {particles.map((pt, i) => (
            <FloatingLayer
              key={i}
              sx={sx} sy={sy} scroll={scrollYProgress} reduced={reduced}
              parallax={pt.p} scrollShift={40} enterDelay={0.6 + i * 0.05}
              float={pt.f}
              className="z-40"
              style={{ position: "relative" }}
            >
              <div
                style={{ width: pt.size, height: pt.size, top: pt.top, left: pt.left }}
                className="absolute rounded-full bg-white/70 shadow-[0_0_12px_4px_rgba(255,255,255,0.35)] blur-[0.5px]"
              />
            </FloatingLayer>
          ))}
        </div>
      </div>

      {/* fog / atmosphere */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-2/3 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent"
        style={{ opacity: reduced ? 0.5 : fogOpacity }}
      />
      {/* left readability wash */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-bg-primary via-bg-primary/50 to-transparent lg:via-bg-primary/20" />
      {/* vignette */}
      <div className="pointer-events-none absolute inset-0 z-[3] shadow-[inset_0_0_200px_rgba(0,0,0,0.6)]" />

      {/* film grain */}
      <svg className="pointer-events-none absolute inset-0 z-[4] h-full w-full opacity-[0.05] mix-blend-overlay" aria-hidden>
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      {/* scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-ink-muted"
        animate={reduced ? undefined : { y: [0, 8, 0] }}
        transition={reduced ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
