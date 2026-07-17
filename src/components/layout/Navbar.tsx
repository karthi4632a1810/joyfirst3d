"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { navLinks, contact } from "@/data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  // Scroll progress: 0 = floating capsule, 1 = locked full-width bar (over the first ~150px).
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [0, 150], [0, 1], { clamp: true });
  // Elastic spring gives the morph natural momentum + a hint of overshoot.
  const smooth = useSpring(progress, { stiffness: 140, damping: 18, mass: 0.7 });
  const p = prefersReduced ? progress : smooth;

  // Geometry — the capsule stretches, slides up, and its radius melts to a flat bar.
  const paddingTop = useTransform(p, [0, 1], [50, 0]);
  const width = useTransform(p, [0, 1], ["80%", "100%"]);
  const maxWidth = useTransform(p, [0, 1], [1500, 100000]);
  const height = useTransform(p, [0, 1], [80, 76]);
  const radius = useTransform(p, [0, 1], [999, 0]);
  // Subtle liquid squash mid-morph — applied to the glass panel only, never the text.
  const panelScaleY = useTransform(p, [0, 0.5, 1], [1, prefersReduced ? 1 : 0.972, 1]);

  // Glass material — darker + blurrier as it locks to the top.
  const bgAlpha = useTransform(p, [0, 1], [0.05, 0.55]);
  const backgroundColor = useMotionTemplate`rgba(16, 16, 18, ${bgAlpha})`;
  const blur = useTransform(p, [0, 1], [16, 26]);
  const backdropFilter = useMotionTemplate`blur(${blur}px) saturate(150%)`;
  const borderAlpha = useTransform(p, [0, 1], [0.14, 0.07]);
  const borderColor = useMotionTemplate`rgba(255, 255, 255, ${borderAlpha})`;
  const shadowY = useTransform(p, [0, 1], [24, 8]);
  const shadowBlur = useTransform(p, [0, 1], [48, 22]);
  const shadowAlpha = useTransform(p, [0, 1], [0.45, 0.28]);
  const boxShadow = useMotionTemplate`0px ${shadowY}px ${shadowBlur}px rgba(0, 0, 0, ${shadowAlpha})`;

  const logoScale = useTransform(p, [0, 1], [1, 0.92]);

  // Mobile panel rides just beneath the capsule wherever the morph currently sits.
  const menuTop = useTransform(p, [0, 1], [142, 84]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <motion.div
        style={{ paddingTop }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center"
      >
        <motion.header
          style={{ width, maxWidth, height, borderRadius: radius, boxShadow }}
          className="pointer-events-auto relative flex items-center will-change-transform"
        >
          {/* Frosted glass panel — carries the material + the liquid squash. */}
          <motion.div
            aria-hidden
            style={{
              scaleY: panelScaleY,
              backgroundColor,
              backdropFilter,
              WebkitBackdropFilter: backdropFilter,
              borderColor,
              borderRadius: radius,
            }}
            className="absolute inset-0 overflow-hidden border shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_0_28px_rgba(255,255,255,0.03)]"
          >
            {/* Glass reflection along the top edge. */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.08] to-transparent" />
            {/* Soft brass inner glow. */}
            <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_-40%,rgba(201,161,90,0.08),transparent_60%)]" />
          </motion.div>

          {/* Content sits above the glass and is never scaled/distorted. */}
          <div className="relative z-10 flex w-full items-center justify-between gap-4 px-6 md:px-8">
            <motion.div style={{ scale: logoScale }} className="origin-left">
              <Link
                href="/"
                className="font-display text-xl font-bold tracking-tight text-ink-primary"
              >
                Joy First<span className="text-accent">.</span>
              </Link>
            </motion.div>

            <nav
              onMouseLeave={() => setHovered(null)}
              className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHovered(link.href)}
                    className="relative whitespace-nowrap rounded-full px-4 py-2 text-sm uppercase tracking-wider"
                  >
                    {hovered === link.href && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span
                      className={
                        active
                          ? "text-accent"
                          : "text-ink-muted transition-colors duration-300 hover:text-ink-primary"
                      }
                    >
                      {link.label}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_1px_rgba(201,161,90,0.85)]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href={`tel:${contact.phones[0].replace(/\s/g, "")}`}
                className="hidden text-sm font-semibold uppercase tracking-wider text-accent transition-colors hover:text-accent-hover lg:block"
              >
                {contact.phones[0]}
              </a>

              <button
                aria-label="Toggle menu"
                aria-expanded={open}
                className="text-ink-primary lg:hidden"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </motion.header>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            style={{ top: menuTop }}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-x-4 z-40 flex flex-col gap-1 rounded-3xl border border-white/10 bg-[rgba(16,16,18,0.7)] p-4 shadow-[0_24px_48px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm uppercase tracking-wider transition-colors ${
                  isActive(link.href)
                    ? "bg-white/[0.06] text-accent"
                    : "text-ink-muted hover:bg-white/[0.04] hover:text-ink-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${contact.phones[0].replace(/\s/g, "")}`}
              className="mt-2 rounded-2xl bg-accent px-4 py-3 text-center text-sm font-semibold uppercase tracking-wider text-bg-primary transition-colors hover:bg-accent-hover"
            >
              {contact.phones[0]}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
