"use client";

import { useEffect, useState } from "react";
import { Anchor, ArrowRight, Truck, X } from "lucide-react";

const LOADER_DURATION_MS = 2500;

export function TradeLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const totalDuration = prefersReduced ? 650 : LOADER_DURATION_MS;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / totalDuration, 1);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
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
    }, totalDuration + 320);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  const isSeaLeg = progress >= 45;
  const stageLabel =
    progress < 38
      ? "PACKING & SEALING EXPORT CARGO"
      : progress < 72
        ? "INLAND ICD → MUNDRA / JNPT TRUCKING"
        : "GLOBAL MARITIME EXPORT DISPATCH";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Aditya Import-Export Portal"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#090d12]/65 backdrop-blur-sm transition-opacity duration-300 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative w-full max-w-2xl mx-4 rounded-2xl border border-white/15 bg-[#10161e]/95 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#e86a17]/15 border border-[#e86a17]/30 text-[#f5883b]">
              {isSeaLeg ? <Anchor className="h-4 w-4" /> : <Truck className="h-4 w-4" />}
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-white">
                ADITYA IMPORT-EXPORT
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                {stageLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setFading(true);
              window.setTimeout(() => setVisible(false), 180);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e86a17]"
          >
            <span>Skip</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Dual Visual Stage: Shipment.webm Export Box + Truck/Ship Corridor */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-stretch">
          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white p-2 sm:col-span-4">
            <video
              src="/animations/Shipment.webm"
              autoPlay
              muted
              playsInline
              loop
              aria-label="Export shipment box packing and dispatch animation"
              className="h-28 w-28 object-contain"
            />
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#0b1118] to-[#0f1b28] p-4 sm:col-span-8">
            <div className="relative h-28 w-full overflow-hidden">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-300">
                <span className="flex items-center gap-1 text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e86a17]" />
                  Inland ICD
                </span>
                <span className="flex items-center gap-1">
                  <ArrowRight className="h-3 w-3 text-slate-400" />
                  Mundra / JNPT
                </span>
                <span className="flex items-center gap-1 text-[#f5883b]">
                  <ArrowRight className="h-3 w-3 text-slate-400" />
                  Global Ports
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-5 h-px bg-white/15" />

              <div
                className="absolute bottom-5 left-0 will-change-transform transition-opacity duration-200"
                style={{
                  transform: `translateX(${Math.min(progress * 1.9, 105)}%)`,
                  opacity: progress < 58 ? 1 : 0.25,
                }}
              >
                <svg
                  viewBox="0 0 96 42"
                  className="h-11 w-24 animate-truck-bob"
                  aria-hidden="true"
                >
                  <rect x="4" y="7" width="54" height="23" rx="2.5" fill="#e86a17" />
                  <line x1="14" y1="10" x2="14" y2="27" stroke="#b94d08" strokeWidth="2" />
                  <line x1="24" y1="10" x2="24" y2="27" stroke="#b94d08" strokeWidth="2" />
                  <line x1="34" y1="10" x2="34" y2="27" stroke="#b94d08" strokeWidth="2" />
                  <line x1="44" y1="10" x2="44" y2="27" stroke="#b94d08" strokeWidth="2" />
                  <path d="M60 13 H78 L88 21 V30 H60 Z" fill="#f4f1ea" />
                  <path d="M64 16 H75 L82 21 H64 Z" fill="#1e293b" />
                  <rect x="4" y="30" width="84" height="3" rx="1" fill="#64748b" />
                  <g className="animate-wheel-spin" style={{ transformOrigin: "18px 35px" }}>
                    <circle cx="18" cy="35" r="5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
                  </g>
                  <g className="animate-wheel-spin" style={{ transformOrigin: "44px 35px" }}>
                    <circle cx="44" cy="35" r="5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
                  </g>
                  <g className="animate-wheel-spin" style={{ transformOrigin: "74px 35px" }}>
                    <circle cx="74" cy="35" r="5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
                  </g>
                </svg>
              </div>

              <div
                className="absolute bottom-3 left-[24%] will-change-transform transition-opacity duration-200"
                style={{
                  transform: `translateX(${Math.max(0, (progress - 30) * 1.8)}%)`,
                  opacity: progress >= 28 ? 1 : 0.3,
                }}
              >
                <svg
                  viewBox="0 0 132 54"
                  className="h-14 w-32 animate-ship-rock"
                  aria-hidden="true"
                >
                  <rect x="26" y="16" width="18" height="9" rx="1" fill="#e86a17" />
                  <rect x="46" y="16" width="18" height="9" rx="1" fill="#38bdf8" />
                  <rect x="66" y="16" width="18" height="9" rx="1" fill="#f59e0b" />
                  <rect x="34" y="7" width="18" height="8" rx="1" fill="#10b981" />
                  <rect x="54" y="7" width="18" height="8" rx="1" fill="#e86a17" />
                  <rect x="88" y="8" width="14" height="17" rx="1.5" fill="#f4f1ea" />
                  <rect x="91" y="11" width="8" height="4" rx="0.5" fill="#1e293b" />
                  <rect x="93" y="2" width="4" height="6" fill="#e86a17" />
                  <path
                    d="M12 26 H118 L108 42 H22 Z"
                    fill="#1e293b"
                    stroke="#94a3b8"
                    strokeWidth="1.2"
                  />
                  <path d="M18 36 H111 L108 42 H22 Z" fill="#b94d08" />
                </svg>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-5 overflow-hidden">
                <svg
                  viewBox="0 0 400 20"
                  preserveAspectRatio="none"
                  className="h-full w-[200%] animate-wave-drift opacity-70"
                  aria-hidden="true"
                >
                  <path
                    d="M0 10 Q 25 2, 50 10 T 100 10 T 150 10 T 200 10 T 250 10 T 300 10 T 350 10 T 400 10 V 20 H 0 Z"
                    fill="#0ea5e9"
                    fillOpacity="0.22"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="text-slate-300">
            Loading WebP catalog &amp; SQLite trade manifest
          </span>
          <span className="font-mono font-semibold tabular-nums text-[#f5883b]">
            {progress}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#e86a17] to-[#f59e0b] will-change-transform"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
