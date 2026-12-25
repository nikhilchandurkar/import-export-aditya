"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Globe2, MessageCircle } from "lucide-react";
import type { BusinessProfile } from "@/types/trade";

interface HeroCarouselProps {
  business: BusinessProfile;
}

const SLIDES = [
  {
    id: "port",
    image: "/images/hero-port.webp",
    alt: "Cargo container ship at deep-water export port terminal",
    caption: "Sea (FCL / LCL), Air & Road Freight Coordination",
  },
  {
    id: "farm",
    image: "/images/farm-harvest.webp",
    alt: "Fresh Indian agricultural produce and citrus harvest baskets",
    caption: "Coconut, Fresh Produce, Rice, Pulses & Spices",
  },
  {
    id: "hub",
    image: "/images/dubai-hub.webp",
    alt: "International container port terminal and trade hub",
    caption: "Export Documentation & Global Buyer Support",
  },
];

export function HeroCarousel({ business }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const waHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I would like to know more about your import-export services."
  )}`;

  return (
    <section
      className="bg-gradient-to-b from-slate-50 to-white py-10 sm:py-14"
      aria-roledescription="carousel"
      aria-label="Trade and export visual highlights"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-[#0b2a4a]">
            <Globe2 className="h-3.5 w-3.5 text-amber-600" />
            <span>
              {business.address_city}, {business.address_state} · GST:{" "}
              {business.gst_number}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-5xl leading-[1.1]">
            Import-Export &amp; Logistics Services from Nagpur
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {business.tagline} Supporting Indian manufacturers, traders, and
            buyers with product sourcing, export documentation, and sea, air, and
            road freight coordination.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#15803d] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-xl bg-[#0b2a4a] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#133b66]"
            >
              Request a Quote
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
            <div className="relative aspect-[16/10] w-full">
              {SLIDES.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === index ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent p-4">
                <p className="text-xs font-semibold text-white sm:text-sm">
                  {SLIDES[index].caption}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0b2a4a] shadow hover:bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0b2a4a] shadow hover:bg-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center gap-2 bg-white py-2.5">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === index ? "w-6 bg-[#0b2a4a]" : "w-2 bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
