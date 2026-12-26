"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function InitialLoader() {
  const [phase, setPhase] = useState<"active" | "exiting" | "done">("active");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = window.sessionStorage.getItem("aig_intro_seen") === "1";

    if (prefersReduced || alreadySeen) {
      const quickTimer = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(quickTimer);
    }

    window.sessionStorage.setItem("aig_intro_seen", "1");
    const fadeTimer = window.setTimeout(() => setPhase("exiting"), 420);
    const doneTimer = window.setTimeout(() => setPhase("done"), 680);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhase("exiting");
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase("exiting")}
      className={`fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[#081F35]/95 backdrop-blur-sm transition-opacity duration-250 ${
        phase === "exiting" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="mx-4 w-full max-w-xs rounded-2xl border border-white/15 bg-[#0d2d4b] p-6 text-center shadow-2xl">
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C6A15B] bg-white p-0.5 shadow-md">
          <Image
            src="/images/logo.webp"
            alt=""
            width={56}
            height={56}
            priority
            className="h-14 w-14 rounded-full object-cover"
          />
          <span className="animate-radar-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-[#C6A15B]/70" />
        </div>

        <p className="mt-4 text-sm font-extrabold tracking-wide text-white">
          <span className="text-[#f87171]">ASHA</span> INFINITY GLOBAL
        </p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
          Global Trading · Nagpur
        </p>

        {/* Brand infinity loop trade motif */}
        <div className="mx-auto mt-4 flex h-10 w-36 items-center justify-center">
          <svg
            viewBox="0 0 120 40"
            className="h-9 w-32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M35 20C35 12 20 12 20 20C20 28 35 28 45 20C55 12 65 12 75 20C85 28 100 28 100 20C100 12 85 12 75 20C65 28 55 28 45 20C35 12 35 20 35 20Z"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M20 20C20 12 35 12 45 20C55 28 65 28 75 20C85 12 100 12 100 20C100 28 85 28 75 20C65 12 55 12 45 20C35 28 20 28 20 20Z"
              stroke="#C6A15B"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-infinity-draw"
            />
          </svg>
        </div>

        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div className="animate-loader-bar h-full w-full rounded-full bg-gradient-to-r from-[#c83226] via-[#C6A15B] to-emerald-400" />
        </div>
      </div>
    </div>
  );
}
