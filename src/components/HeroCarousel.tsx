"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  Ship,
  Sprout,
} from "lucide-react";
import type { CompanyProfile } from "@/types/trade";

interface HeroCarouselProps {
  company: CompanyProfile;
  productCount: number;
  activeMarketCount: number;
}

const SLIDES = [
  {
    id: "port",
    image: "/images/hero-port.webp",
    eyebrow: "MUNDRA & JNPT · DEEP-SEA DISPATCH",
    title: "Seamless Trade, Endless Growth",
    subtitle: "Direct Indian agricultural exports engineered for global buyers.",
    badge: "4–6 Days to Jebel Ali",
  },
  {
    id: "farm",
    image: "/images/farm-harvest.webp",
    eyebrow: "NAGPUR HQ · PAN-INDIA NETWORK",
    title: "10,000+ Partner Farmers",
    subtitle: "Traceable citrus, spices, basmati rice, pulses & fresh produce.",
    badge: "100% Farm-Direct Sourcing",
  },
  {
    id: "dubai",
    image: "/images/dubai-hub.webp",
    eyebrow: "DUBAI HUB · VALOR ASSOCIATES LLC",
    title: "Middle East & IMEC Gateway",
    subtitle: "Active GCC distribution expanding into Europe & North America.",
    badge: "5 GCC Markets Active",
  },
];

export function HeroCarousel({
  company,
  productCount,
  activeMarketCount,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = SLIDES[activeIndex];

  return (
    <section
      className="relative overflow-hidden bg-[#0b0f14] min-h-[86svh] flex flex-col justify-between"
      aria-roledescription="carousel"
      aria-label="AD Overseas Visual Highlights"
    >
      {/* Full-bleed WebP Slides */}
      <div className="absolute inset-0">
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
        {/* Clean contrast scrim so text stays sharp without hiding the photography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f14]/92 via-[#0b0f14]/65 to-[#0b0f14]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-transparent to-[#0b0f14]/35" />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0f14]/60 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-[#f5883b] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#e86a17]" />
            <span>{current.eyebrow}</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.05]">
            {current.title}
          </h1>

          <p className="mt-4 text-lg font-medium text-slate-200 sm:text-xl">
            {current.subtitle}
          </p>

          {/* Scannable Visual Metric Pills */}
          <div className="mt-7 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#10161e]/80 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
              <Sprout className="h-4 w-4 text-[#e86a17]" />
              <span className="font-mono">
                {company.farmer_network_count.toLocaleString()}+
              </span>
              <span className="text-slate-300">Farmers</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#10161e]/80 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 text-[#e86a17]" />
              <span className="font-mono">{productCount}</span>
              <span className="text-slate-300">Export Lines</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#10161e]/80 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
              <Ship className="h-4 w-4 text-[#e86a17]" />
              <span className="font-mono">{activeMarketCount} GCC</span>
              <span className="text-slate-300">+ EU/NA</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#commodities"
              className="inline-flex items-center gap-2 rounded-xl bg-[#e86a17] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#d55d0e] active:scale-[0.98]"
            >
              <span>Browse Commodity Carousel</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/40 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15 active:scale-[0.98]"
            >
              <span>Get Export Quote</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Visual Slide Strip */}
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b0f14]/75 p-3 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <div className="grid grid-cols-3 gap-2.5 sm:flex sm:flex-1 sm:gap-3">
            {SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex items-center gap-3 rounded-xl border p-1.5 pr-3 text-left transition sm:flex-1 ${
                    active
                      ? "border-[#e86a17] bg-white/10"
                      : "border-white/10 bg-white/[0.03] hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="hidden min-w-0 sm:block">
                    <p className="truncate text-xs font-semibold text-white">
                      {slide.title}
                    </p>
                    <p className="truncate font-mono text-[10px] text-slate-400">
                      {slide.badge}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label={paused ? "Play hero slideshow" : "Pause hero slideshow"}
              onClick={() => setPaused((p) => !p)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setActiveIndex((prev) => (prev + 1) % SLIDES.length)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
