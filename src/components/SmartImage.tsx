"use client";

import { useEffect, useRef, useState } from "react";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Rendered until (and unless) the image successfully loads. */
  fallback: React.ReactNode;
}

/**
 * Shows `fallback` by default and only swaps in the image once it has
 * loaded successfully. This avoids the broken-image icon and the SSR
 * hydration race where a 404 fires `onError` before React attaches handlers.
 * When a real asset is dropped in later, it upgrades automatically.
 */
export function SmartImage({ src, alt, className = "", fallback }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <>
      {!loaded && fallback}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={loaded ? className : "absolute h-0 w-0 opacity-0"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
      />
    </>
  );
}
