"use client";

import { useEffect, useState } from "react";
import { Anchor, Truck, X } from "lucide-react";

const LOADER_DURATION_MS = 2400;

export function TradeLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const totalDuration = prefersReduced ? 600 : LOADER_DURATION_MS;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / totalDuration, 1);
      const eased = 1 - Math.pow(1 - ratio, 2.1);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
      }
    };

    rafId = requestAnimationFrame(tick);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, totalDuration + 300);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  const isSeaLeg = progress >= 45;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Aditya Import-Export"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-md transition-opacity duration-300 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative w-full max-w-lg mx-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f233a] text-white">
              {isSeaLeg ? <Anchor className="h-4 w-4" /> : <Truck className="h-4 w-4" />}
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight text-[#0f233a]">
                ADITYA IMPORT-EXPORT
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Preparing Export Catalog
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Dismiss loader"
            onClick={() => {
              setFading(true);
              window.setTimeout(() => setVisible(false), 180);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-[#0f233a]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-[#faf9f6] p-4">
          <video
            src="/animations/Shipment.webm"
            autoPlay
            muted
            playsInline
            loop
            aria-label="Shipment dispatch animation"
            className="h-28 w-28 object-contain"
          />

          <div className="relative mt-2 h-10 w-full overflow-hidden rounded-xl bg-white border border-slate-200/80 px-3">
            <div
              className="absolute bottom-1 left-2 will-change-transform"
              style={{
                transform: `translateX(${Math.min(progress * 3.1, 290)}%)`,
              }}
            >
              <svg viewBox="0 0 96 42" className="h-7 w-16 animate-truck-bob" aria-hidden="true">
                <rect x="4" y="7" width="54" height="23" rx="2.5" fill="#c85a17" />
                <path d="M60 13 H78 L88 21 V30 H60 Z" fill="#0f233a" />
                <path d="M64 16 H75 L82 21 H64 Z" fill="#e2e8f0" />
                <circle cx="18" cy="34" r="4.5" fill="#0f233a" />
                <circle cx="44" cy="34" r="4.5" fill="#0f233a" />
                <circle cx="74" cy="34" r="4.5" fill="#0f233a" />
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full w-full origin-left rounded-full bg-[#c85a17] will-change-transform"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
