"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import type { Product } from "@/types/trade";

interface CommodityCarouselProps {
  products: Product[];
  phoneRaw: string;
  onRequestQuote?: (productName: string) => void;
}

export function CommodityCarousel({
  products,
  phoneRaw,
  onRequestQuote,
}: CommodityCarouselProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(products.map((p) => p.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [products]);

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <section
      id="products"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Export Product Portfolio
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              Commodities &amp; Products We Supply
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Grade-sorted agricultural produce, Indian spices, basmati and
              non-basmati rice, pulses, grains, and FMCG essentials packed for
              export shipments.
            </p>
          </div>

          {categories.length > 2 && (
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter products by category"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-[#0b2a4a] text-white shadow-xs"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Vertical structured grid — displayed one below another, zero horizontal scroll */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <article
              key={product.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-slate-300 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={product.image_webp}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3.5 top-3.5 rounded-md border border-slate-200/80 bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0b2a4a] shadow-xs">
                  {product.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold tracking-tight text-[#0b2a4a]">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {product.short_description}
                </p>

                {product.highlights.length > 0 && (
                  <ul className="mt-4 flex-1 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      product.wa_text
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:underline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>

                  {onRequestQuote && (
                    <button
                      type="button"
                      onClick={() => onRequestQuote(product.name)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0b2a4a] transition hover:border-[#0b2a4a] hover:bg-[#0b2a4a] hover:text-white"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
