"use client";

import Image from "next/image";
import { useRef } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import type { Product } from "@/types/trade";

interface CommodityCarouselProps {
  products: Product[];
  phoneRaw: string;
}

export function CommodityCarousel({
  products,
  phoneRaw,
}: CommodityCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    const step = Math.max(300, trackRef.current.clientWidth * 0.75);
    trackRef.current.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="products"
      className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Product Categories
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              What We Supply &amp; Export
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Agricultural produce, spices, rice, pulses, grains, and FMCG
              essentials from India.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous products"
              onClick={() => scrollTrack(-1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#0b2a4a] hover:bg-slate-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next products"
              onClick={() => scrollTrack(1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#0b2a4a] hover:bg-slate-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
        >
          {products.map((product) => (
            <article
              key={product.slug}
              className="flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs sm:w-[47%] lg:w-[31%]"
            >
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <Image
                  src={product.image_webp}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 84vw, (max-width: 1024px) 47vw, 31vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#0b2a4a] shadow-xs">
                  {product.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-[#0b2a4a]">
                  {product.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {product.short_description}
                </p>

                <ul className="mt-4 flex-1 space-y-1.5 text-xs text-slate-600">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-slate-100 pt-3">
                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      product.wa_text
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:underline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
