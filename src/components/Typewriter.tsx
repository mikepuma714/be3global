"use client";

import { useEffect, useRef, useState } from "react";

interface TypewriterProps {
  text: string;
  className?: string;
  speed?: number;
}

/** Types out text character-by-character once it scrolls into view. */
export function Typewriter({ text, className = "", speed = 45 }: TypewriterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setShown(text);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [started, text, speed]);

  return (
    <span ref={ref} className={className}>
      {shown}
      {started && shown.length < text.length && (
        <span className="ml-0.5 inline-block h-[0.9em] w-0.5 animate-pulse bg-teal align-middle" />
      )}
    </span>
  );
}
