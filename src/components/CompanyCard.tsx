"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Company } from "@/lib/companies";
import { SmartImage } from "./SmartImage";

interface CompanyCardProps {
  company: Company;
  index: number;
}

export function CompanyCard({ company, index }: CompanyCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const accentText =
    company.accent === "gold"
      ? "gold-text"
      : company.accent === "lime"
      ? "lime-text"
      : "teal-text";
  const accentBorder =
    company.accent === "gold"
      ? "hover:border-gold/50"
      : company.accent === "lime"
      ? "hover:border-lime/50"
      : "hover:border-teal/50";
  const accentGlow =
    company.accent === "gold"
      ? "rgba(201, 168, 76, 0.15)"
      : company.accent === "lime"
      ? "rgba(163, 230, 53, 0.15)"
      : "rgba(0, 212, 255, 0.15)";

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 10;
    const rotateX = (0.5 - py) * 10;
    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`
    );
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)"
    );
    setSpotlight((s) => ({ ...s, active: false }));
  };

  const CardInner = (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform, transition: "transform 0.15s ease-out" }}
      className={`group relative h-full overflow-hidden rounded-2xl border border-white/10 glass p-8 ${accentBorder}`}
    >
      {/* Spotlight follow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${accentGlow}, transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="relative mb-6 flex h-20 items-center">
          {company.logo ? (
            <SmartImage
              src={company.logo}
              alt={company.name}
              className="h-16 w-auto max-w-[220px] object-contain"
              fallback={
                <h3 className={`font-display text-3xl font-bold ${accentText}`}>
                  {company.name}
                </h3>
              }
            />
          ) : (
            <h3 className={`font-display text-3xl font-bold ${accentText}`}>
              {company.name}
            </h3>
          )}
        </div>

        <p className="mb-1 text-sm font-medium uppercase tracking-wider text-stone-500">
          {company.tagline}
        </p>
        <p className="mb-6 text-sm leading-relaxed text-stone-300">
          {company.description}
        </p>

        <div className="mb-8 mt-auto grid grid-cols-3 gap-3 border-t border-white/5 pt-6">
          {company.stats.map((stat) => (
            <div key={stat.label}>
              <div
                className={`font-display text-lg font-bold ${
                  company.accent === "gold"
                    ? "text-gold"
                    : company.accent === "lime"
                    ? "text-lime"
                    : "text-teal"
                }`}
              >
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-wide text-stone-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
          {company.external ? "Learn More" : "Explore BE3 Labs"}
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className="h-full"
    >
      {company.external ? (
        <a
          href={company.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full"
        >
          {CardInner}
        </a>
      ) : (
        <a href={company.href} className="block h-full">
          {CardInner}
        </a>
      )}
    </motion.div>
  );
}
