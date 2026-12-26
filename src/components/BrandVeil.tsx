"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Lightweight, non-blocking (pointer-events-none) corporate brand dissolve.
 * Runs once per tab session without delaying user input or hiding SSR HTML.
 */
export function BrandVeil() {
  const [phase, setPhase] = useState<"visible" | "fading" | "gone">("visible");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const seen = window.sessionStorage.getItem("aig_veil_seen") === "1";

    if (prefersReduced || seen) {
      const id = window.requestAnimationFrame(() => setPhase("gone"));
      return () => window.cancelAnimationFrame(id);
    }

    window.sessionStorage.setItem("aig_veil_seen", "1");
    const fadeTimer = window.setTimeout(() => setPhase("fading"), 360);
    const goneTimer = window.setTimeout(() => setPhase("gone"), 720);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(goneTimer);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#081E32] transition-opacity duration-360 ease-out ${
        phase === "fading" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B8924A]/70 bg-white p-0.5 shadow-lg">
          <Image
            src="/images/logo.webp"
            alt=""
            width={48}
            height={48}
            priority
            className="h-12 w-12 rounded-full object-cover"
          />
        </div>

        <svg
          viewBox="0 0 120 32"
          className="mt-4 h-7 w-28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22 16C22 9 36 9 46 16C56 23 64 23 74 16C84 9 98 9 98 16C98 23 84 23 74 16C64 9 56 9 46 16C36 23 22 23 22 16Z"
            stroke="#B8924A"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-infinity-stroke"
          />
        </svg>
      </div>
    </div>
  );
}
