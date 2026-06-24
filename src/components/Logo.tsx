"use client";

import { SmartImage } from "./SmartImage";

interface LogoProps {
  className?: string;
}

/**
 * Renders the BE3 Global logo image if present at /images/logo.png,
 * otherwise falls back to a styled wordmark.
 */
export function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <SmartImage
        src="/images/be3global.png"
        alt="BE3 Global"
        className="h-[60px] w-auto object-contain"
        fallback={
          <span className="inline-flex items-baseline font-display text-3xl font-bold tracking-tight">
            <span className="text-stone-50">BE</span>
            <span className="gold-text">3</span>
            <span className="ml-1.5 font-medium text-stone-400">Global</span>
          </span>
        }
      />
    </span>
  );
}
