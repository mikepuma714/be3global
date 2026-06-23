"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Typewriter } from "./Typewriter";

const features = [
  {
    title: "AI Tool Development",
    description:
      "Custom AI tools built around how your business actually runs — from chat assistants and automations to bespoke internal apps that save real hours.",
    icon: "◆",
  },
  {
    title: "Website & App Builds",
    description:
      "Modern, fast websites and applications designed and shipped end-to-end. Beautiful on the outside, engineered to convert on the inside.",
    icon: "▣",
  },
  {
    title: "AI Operations Consulting",
    description:
      "We map your operations and embed AI where it counts — cutting busywork, speeding up decisions, and giving small teams enterprise-grade leverage.",
    icon: "⬡",
  },
];

export function BE3LabsSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section
      ref={ref}
      id="be3-labs"
      className="relative overflow-hidden border-y border-white/5 bg-ink-soft py-28 sm:py-36"
    >
      {/* Parallax tech grid */}
      <motion.div
        aria-hidden
        style={{ y: gridY }}
        className="grid-bg pointer-events-none absolute inset-0 -top-20 h-[calc(100%+10rem)] opacity-60"
      />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-teal/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            BE3 Labs
          </span>
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            <Typewriter text="We build what's next for small business." />
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-400">
            BE3 Labs is our consulting and build studio. We design and ship AI
            tools, websites, and apps for small businesses of any industry — from
            full applications to AI operational consulting. The same technology
            powering our own companies, made radically affordable for owners who
            want to build AI into their business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-teal/40"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-teal/30 bg-teal/10 text-xl text-teal transition-transform duration-300 group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="mb-3 font-display text-xl font-bold text-white">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-stone-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex flex-col items-start gap-5 rounded-2xl border border-teal/20 bg-gradient-to-r from-teal/[0.07] to-transparent p-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Have something you want to build?
            </h3>
            <p className="mt-2 text-sm text-stone-400">
              Tell us about your business and we&apos;ll show you what AI can do
              for it.
            </p>
          </div>
          <a
            href="#contact"
            className="whitespace-nowrap rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            Start a Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
