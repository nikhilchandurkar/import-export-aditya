"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, Globe2, MessageCircle, ShieldCheck } from "lucide-react";
import type { BusinessProfile } from "@/types/trade";

interface HeroCarouselProps {
  business: BusinessProfile;
}

const HERO_SCENES = [
  {
    id: "shipping",
    label: "Maritime Freight",
    subtitle: "Sea FCL / LCL & Air Freight Coordination",
    src: "/images/hero-port.webp",
    alt: "Cargo container vessel docked at deep-water export port terminal",
  },
  {
    id: "agri",
    label: "Agricultural Produce",
    subtitle: "Coconuts, Fresh Produce, Spices, Rice & FMCG",
    src: "/images/farm-harvest.webp",
    alt: "Direct Indian farm harvest and export-grade agricultural commodities",
  },
  {
    id: "infra",
    label: "Infra & Electrical",
    subtitle: "Electrical Equipment & Galvanized Utility Poles",
    src: "/images/infrastructure.webp",
    alt: "Industrial utility poles and electrical export infrastructure yard",
  },
] as const;

export function HeroCarousel({ business }: HeroCarouselProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<number[]>([0]);

  const activateSlide = (nextIdx: number) => {
    setLoadedIndices((prev) =>
      prev.includes(nextIdx) ? prev : [...prev, nextIdx]
    );
    setActiveIdx(nextIdx);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % HERO_SCENES.length;
        setLoadedIndices((curr) =>
          curr.includes(next) ? curr : [...curr, next]
        );
        return next;
      });
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const waHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I would like to discuss import-export and product sourcing."
  )}`;

  return (
    <section className="relative overflow-hidden bg-[#081F35] text-white">
      {/* Cinematic crossfading background imagery with subtle slow zoom */}
      <div className="absolute inset-0">
        {HERO_SCENES.map((scene, idx) => {
          if (!loadedIndices.includes(idx)) return null;
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={scene.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isCurrent ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover ${
                  isCurrent ? "animate-hero-zoom" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Multi-stop corporate navy overlay ensuring crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#081F35]/95 via-[#081F35]/84 to-[#081F35]/52" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081F35] via-transparent to-[#081F35]/35" />

        {/* Subtle animated SVG trade routes layer */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        >
          <path
            d="M 180 430 Q 480 180 860 260 T 1160 150"
            fill="none"
            stroke="#C6A15B"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            className="animate-route-dash"
          />
          <path
            d="M 220 480 Q 600 320 980 390"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.25"
            strokeDasharray="5 9"
            className="animate-route-dash"
          />
          <circle cx="860" cy="260" r="4" fill="#C6A15B" />
          <circle cx="980" cy="390" r="3.5" fill="#38bdf8" />
        </svg>
      </div>

      {/* Main Above-the-Fold Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="animate-hero-rise inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/45 bg-[#081F35]/75 px-3.5 py-1.5 text-xs font-semibold text-[#C6A15B] backdrop-blur-xs">
            <Globe2 className="h-3.5 w-3.5 text-[#C6A15B]" />
            <span>Nagpur, India · Registered Global Trading House</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            <span className="block overflow-hidden">
              <span
                className="animate-hero-rise block"
                style={{ animationDelay: "60ms" }}
              >
                Connecting Indian Products
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="animate-hero-rise block text-[#C6A15B]"
                style={{ animationDelay: "160ms" }}
              >
                With Global Markets.
              </span>
            </span>
          </h1>

          <p
            className="animate-hero-rise mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
            style={{ animationDelay: "260ms" }}
          >
            Your sourcing and export partner from Central India for agricultural
            produce, packaged FMCG, electrical equipment, and utility
            infrastructure hardware.
          </p>

          <div
            className="animate-hero-rise mt-8 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: "340ms" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#c83226] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/25 transition duration-200 hover:bg-[#b0281e] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#products"
              className="inline-flex items-center rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition duration-200 hover:border-white hover:bg-white hover:text-[#081F35] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Explore Our Products
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-600/20 px-5 py-3.5 text-sm font-semibold text-emerald-200 backdrop-blur-xs transition duration-200 hover:bg-[#15803d] hover:text-white active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Desk</span>
            </a>
          </div>

          {/* Scene switcher & Verified Trade Credentials Strip */}
          <div
            className="animate-hero-rise mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between"
            style={{ animationDelay: "420ms" }}
          >
            <div className="flex flex-wrap items-center gap-2">
              {HERO_SCENES.map((scene, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => activateSlide(idx)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "border-[#C6A15B] bg-[#C6A15B]/20 text-white"
                        : "border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        active ? "bg-[#C6A15B]" : "bg-slate-400"
                      }`}
                    />
                    <span>{scene.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#C6A15B]" />
              <span>EXW · FOB · CIF · GSTIN {business.gst_number}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
