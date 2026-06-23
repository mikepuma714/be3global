"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ParticleBackground } from "./ParticleBackground";

const headline = ["A", "family", "of", "companies", "building", "the", "future."];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax depth layers move at different speeds.
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yGlowA = useTransform(scrollYProgress, [0, 1], [0, 280]);
  const yGlowB = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Particle field */}
      <div className="absolute inset-0 opacity-70">
        <ParticleBackground />
      </div>

      {/* Parallax glow blobs */}
      <motion.div
        aria-hidden
        style={{ y: yGlowA }}
        className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-[120px]"
      />
      <motion.div
        aria-hidden
        style={{ y: yGlowB }}
        className="pointer-events-none absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-teal/15 blur-[130px]"
      />

      {/* Radial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a0a0a_85%)]" />

      <motion.div
        style={{ y: yContent, opacity }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-stone-300"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
          The BE3 Global Holding Company
        </motion.span>

        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
          {headline.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease: "easeOut" }}
              className={`mr-3 inline-block ${
                word === "future." ? "gold-text" : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mx-auto mt-8 max-w-2xl text-balance text-base leading-relaxed text-stone-400 sm:text-lg"
        >
          BE3 Global is the parent company behind a portfolio of brands
          redefining real estate and artificial intelligence — from a top-ranked
          brokerage to the AI tools powering agents around the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#companies"
            className="group relative w-full overflow-hidden rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] sm:w-auto"
          >
            Explore Our Companies
          </a>
          <a
            href="#be3-labs"
            className="w-full rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 sm:w-auto"
          >
            Discover BE3 Labs
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#companies"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <span className="h-2 w-1 animate-pulse-down rounded-full bg-gold" />
        </span>
      </motion.a>
    </section>
  );
}
