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
    const fadeTimer = window.setTimeout(() => setPhase("exiting"), 560);
    const doneTimer = window.setTimeout(() => setPhase("done"), 860);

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
      className={`fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[#0b2a4a]/95 backdrop-blur-sm transition-opacity duration-300 ${
        phase === "exiting" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="mx-4 w-full max-w-sm rounded-2xl border border-white/15 bg-[#0e345b] p-6 text-center shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-400 bg-white p-0.5 shadow-md">
          <Image
            src="/images/logo.webp"
            alt=""
            width={52}
            height={52}
            priority
            className="h-12 w-12 rounded-full object-cover"
          />
        </div>

        <p className="mt-4 text-sm font-extrabold tracking-wide text-white">
          <span className="text-red-400">ASHA</span> INFINITY GLOBAL
        </p>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-widest text-slate-300">
          Nagpur · Global Trading Desk
        </p>

        <div className="relative mx-auto mt-5 h-10 w-56 overflow-hidden rounded-lg border border-white/10 bg-[#08203a] px-3">
          <svg
            viewBox="0 0 220 38"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="12"
              y1="27"
              x2="208"
              y2="27"
              stroke="#334155"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              className="animate-route-dash"
            />
            <g className="animate-ship-rock">
              <path d="M72 22H142L135 31H79L72 22Z" fill="#c83226" />
              <rect x="82" y="15" width="16" height="7" rx="1" fill="#f59e0b" />
              <rect x="100" y="15" width="16" height="7" rx="1" fill="#38bdf8" />
              <rect x="118" y="12" width="13" height="10" rx="1" fill="#f8fafc" />
            </g>
          </svg>
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          <div className="animate-loader-bar h-full w-full rounded-full bg-gradient-to-r from-[#c83226] via-amber-400 to-emerald-400" />
        </div>
      </div>
    </div>
  );
}
