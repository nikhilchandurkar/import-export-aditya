"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe2,
  PackageCheck,
  Pause,
  Play,
  Sprout,
} from "lucide-react";

interface HeroCarouselProps {
  productCount: number;
}

const SLIDES = [
  {
    id: "port",
    image: "/images/hero-port.webp",
    eyebrow: "Indian Agricultural Exports",
    title: "Global Trade, Delivered Fresh",
    subtitle: "Rice, spices, pulses, cereals, coconuts & fresh produce packed for export.",
    badge: "Sea & Air Dispatch",
  },
  {
    id: "farm",
    image: "/images/farm-harvest.webp",
    eyebrow: "Harvest-Grade Produce",
    title: "7 Core Export Product Lines",
    subtitle: "Graded grains, botanical spices, lentils, vegetables & seasonal fruits.",
    badge: "Export Graded",
  },
  {
    id: "dubai",
    image: "/images/dubai-hub.webp",
    eyebrow: "International Shipping Lanes",
    title: "GCC, Europe & Global Ports",
    subtitle: "Dry FCL, reefer sea containers, and air freight packaging options.",
    badge: "FOB / CIF Terms",
  },
];

export function HeroCarousel({ productCount }: HeroCarouselProps) {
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
      className="bg-[#faf9f6] py-10 sm:py-14 lg:py-16"
      aria-roledescription="carousel"
      aria-label="Aditya Import-Export Visual Highlights"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        {/* Left Clean Editorial Copy */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#14532d]/20 bg-[#14532d]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#14532d]">
            <span className="h-2 w-2 rounded-full bg-[#c85a17]" />
            <span>{current.eyebrow}</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#0f233a] sm:text-5xl leading-[1.08]">
            {current.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {current.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0f233a] shadow-xs">
              <PackageCheck className="h-4 w-4 text-[#c85a17]" />
              <span className="font-mono">{productCount}</span>
              <span className="text-slate-600">Product Lines</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0f233a] shadow-xs">
              <Sprout className="h-4 w-4 text-[#14532d]" />
              <span>Indian Origin</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0f233a] shadow-xs">
              <Globe2 className="h-4 w-4 text-[#0f233a]" />
              <span>FOB / CIF</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#commodities"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f233a] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#19375a] active:scale-[0.98]"
            >
              <span>View Product Catalog</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0f233a] transition hover:border-[#0f233a] active:scale-[0.98]"
            >
              <span>Request Quote</span>
            </a>
          </div>
        </div>

        {/* Right Bright Interactive Visual Carousel */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100">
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
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              ))}

              <div className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#0f233a] shadow-sm backdrop-blur-sm">
                {current.badge}
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  aria-label={paused ? "Play hero slideshow" : "Pause hero slideshow"}
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0f233a] shadow-sm backdrop-blur-sm transition hover:bg-white"
                >
                  {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0f233a] shadow-sm backdrop-blur-sm transition hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % SLIDES.length)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0f233a] shadow-sm backdrop-blur-sm transition hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Thumbnail Switcher Strip */}
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-2.5 rounded-xl border p-1.5 text-left transition ${
                      active
                        ? "border-[#c85a17] bg-[#c85a17]/5"
                        : "border-slate-200 bg-slate-50/70 hover:bg-slate-100"
                    }`}
                  >
                    <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        sizes="70px"
                        className="object-cover"
                      />
                    </div>
                    <div className="hidden min-w-0 sm:block">
                      <p className="truncate text-xs font-bold text-[#0f233a]">
                        {slide.title}
                      </p>
                      <p className="truncate font-mono text-[10px] text-slate-500">
                        {slide.badge}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
