"use client";

import { useEffect, useRef, useState } from "react";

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
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !inView) return;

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
  }, [src, loop, inView]);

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
