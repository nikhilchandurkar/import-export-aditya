"use client";

import { useEffect, useRef } from "react";

interface LottieAnimationProps {
  src: string;
  className?: string;
  loop?: boolean;
  ariaLabel?: string;
}

export function LottieAnimation({
  src,
  className = "h-36 w-36",
  loop = true,
  ariaLabel,
}: LottieAnimationProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let instance: { destroy: () => void } | null = null;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    import("lottie-web")
      .then((mod) => {
        if (cancelled || !container) return;
        const lottie = mod.default;
        instance = lottie.loadAnimation({
          container,
          renderer: "svg",
          loop: !prefersReduced && loop,
          autoplay: !prefersReduced,
          path: src,
          rendererSettings: {
            preserveAspectRatio: "xMidYMid meet",
          },
        });
      })
      .catch(() => {
        // Keep clean empty container if animation cannot load
      });

    return () => {
      cancelled = true;
      if (instance) {
        instance.destroy();
      }
    };
  }, [src, loop]);

  return (
    <div
      ref={containerRef}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={className}
    />
  );
}
