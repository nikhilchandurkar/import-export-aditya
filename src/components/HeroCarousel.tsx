"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const HERO_SLIDES = [
  {
    id: "shipping",
    category: "International Logistics",
    src: "/images/hero-port.webp",
    alt: "Deep-water maritime container terminal ready for global shipping",
  },
  {
    id: "agriculture",
    category: "Agriculture & Food Exports",
    src: "/images/farm-harvest.webp",
    alt: "Harvested Indian agricultural produce and graded food crops",
  },
  {
    id: "infrastructure",
    category: "Electrical & Infrastructure",
    src: "/images/infrastructure.webp",
    alt: "Steel utility poles and commercial infrastructure equipment",
  },
] as const;

export function HeroCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<number[]>([0]);
  const [paused, setPaused] = useState(false);

  const selectSlide = (nextIdx: number) => {
    setLoadedIndices((prev) =>
      prev.includes(nextIdx) ? prev : [...prev, nextIdx]
    );
    setActiveIdx(nextIdx);
  };

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        setLoadedIndices((curr) =>
          curr.includes(next) ? curr : [...curr, next]
        );
        return next;
      });
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section className="relative overflow-hidden bg-[#081E32] text-white">
      {/* Full-width photographic stage with restrained Ken Burns zoom */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          if (!loadedIndices.includes(idx)) return null;
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-900 ease-in-out ${
                isCurrent ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center ${
                  isCurrent ? "animate-hero-zoom" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Controlled corporate directional scrim preserving photographic depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#081E32]/88 via-[#081E32]/58 to-[#081E32]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081E32]/75 via-transparent to-transparent" />
      </div>

      {/* Editorial 12-Column Focal Composition */}
      <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1360px] flex-col justify-between px-4 py-16 sm:min-h-[600px] sm:px-6 sm:py-24 lg:min-h-[660px] lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 xl:col-span-7">
            <div className="animate-rule-draw h-[2px] w-12 bg-[#B8924A]" />

            <h1 className="heading-hero mt-6 text-white">
              <span
                className="animate-rise-fade block"
                style={{ animationDelay: "60ms" }}
              >
                Connecting Indian Products
              </span>
              <span
                className="animate-rise-fade block text-[#E8EDF2]"
                style={{ animationDelay: "150ms" }}
              >
                with Global Markets.
              </span>
            </h1>

            <p
              className="animate-rise-fade mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
              style={{ animationDelay: "240ms" }}
            >
              Sourcing and export solutions for agricultural produce, food
              products, electrical equipment and infrastructure supplies from
              India.
            </p>

            <div
              className="animate-rise-fade mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "320ms" }}
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded bg-[#B8924A] px-6 py-3.5 text-sm font-semibold text-[#081E32] transition-colors duration-200 hover:bg-[#cca55c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <Link
                href="/products"
                prefetch={false}
                className="inline-flex items-center rounded border border-white/55 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#081E32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>

        {/* Accessible Slide Indicator, Timing Hairline & Controls */}
        <div className="mt-12">
          <div className="relative h-[1.5px] w-full overflow-hidden bg-white/15">
            {!paused && (
              <div
                key={`timer-${activeIdx}`}
                className="animate-slide-progress h-full w-full bg-[#B8924A]"
              />
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-200">
            <div className="flex flex-wrap items-center gap-3">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => selectSlide(idx)}
                    aria-pressed={active}
                    className={`text-left transition-colors ${
                      active
                        ? "font-semibold text-white"
                        : "text-slate-300/75 hover:text-white"
                    }`}
                  >
                    <span className={active ? "text-[#B8924A]" : "text-slate-400"}>
                      0{idx + 1}
                    </span>{" "}
                    <span className="hidden sm:inline">{slide.category}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous image slide"
                onClick={() =>
                  selectSlide(
                    (activeIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-[#081E32]/50 text-white transition hover:border-white hover:bg-white hover:text-[#081E32] active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                aria-pressed={paused}
                onClick={() => setPaused((p) => !p)}
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-[#081E32]/50 text-white transition hover:border-white hover:bg-white hover:text-[#081E32] active:scale-95"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                aria-label="Next image slide"
                onClick={() => selectSlide((activeIdx + 1) % HERO_SLIDES.length)}
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-[#081E32]/50 text-white transition hover:border-white hover:bg-white hover:text-[#081E32] active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
