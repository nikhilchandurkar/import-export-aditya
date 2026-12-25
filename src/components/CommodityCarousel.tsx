"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Maximize2,
  MessageCircle,
  PackageCheck,
  X,
} from "lucide-react";
import type { Product } from "@/types/trade";
import { Reveal } from "@/components/Reveal";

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
  const [loadedSlugs, setLoadedSlugs] = useState<Record<string, boolean>>({});
  const [inspectProduct, setInspectProduct] = useState<Product | null>(null);

  const markLoaded = (slug: string) => {
    setLoadedSlugs((prev) => (prev[slug] ? prev : { ...prev, [slug]: true }));
  };

  useEffect(() => {
    if (!inspectProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectProduct]);

  return (
    <section
      id="products"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
                Commodities &amp; Products We Supply
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Grade-sorted agricultural produce, spices, rice, pulses, FMCG,
                electrical hardware, and utility infrastructure inspected for
                export dispatch.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0b2a4a] shadow-xs md:self-auto">
              <PackageCheck className="h-4 w-4 text-[#c83226]" />
              <span>{products.length} Export Lines · Select to inspect</span>
            </div>
          </div>
        </Reveal>

        {/* Clean 2-column horizontal visual cards stacked vertically with scroll-reveal & lazy image shimmer */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {products.map((product, idx) => {
            const isLoaded = Boolean(loadedSlugs[product.slug]);
            return (
              <Reveal key={product.slug} delayMs={(idx % 2) * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#0b2a4a]/35 hover:shadow-lg sm:flex-row">
                  {/* Left visual image panel with interactive quick-inspect trigger */}
                  <button
                    type="button"
                    onClick={() => setInspectProduct(product)}
                    aria-label={`Inspect ${product.name} trade specifications`}
                    className="relative aspect-[16/10] w-full shrink-0 cursor-pointer overflow-hidden bg-slate-900 text-left sm:aspect-auto sm:min-h-[255px] sm:w-[46%]"
                  >
                    {!isLoaded && (
                      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-slate-800">
                        <div className="animate-shimmer h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                      </div>
                    )}
                    <Image
                      src={product.image_webp}
                      alt={product.name}
                      fill
                      loading="lazy"
                      onLoad={() => markLoaded(product.slug)}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 46vw, 23vw"
                      className={`object-cover transition duration-500 ease-out motion-safe:group-hover:scale-[1.07] ${
                        isLoaded ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent transition duration-500 group-hover:from-slate-950/45 sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-slate-950/15" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                    <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0b2a4a] shadow-xs transition duration-300 group-hover:bg-[#0b2a4a] group-hover:text-white">
                      {product.category}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-slate-950/75 px-2 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-xs transition duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      <span>Quick View</span>
                    </span>
                  </button>

                  {/* Right clean spec & CTA panel */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#c83226]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          onClick={() => setInspectProduct(product)}
                          className="text-[11px] font-semibold text-slate-500 hover:text-[#0b2a4a] hover:underline"
                        >
                          Trade Specs
                        </button>
                      </div>

                      <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#0b2a4a]">
                        {product.name}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                        {product.short_description}
                      </p>

                      {product.highlights.length > 0 && (
                        <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700">
                          {product.highlights.slice(0, 2).map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                              <span className="line-clamp-1">{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                      {onRequestQuote && (
                        <button
                          type="button"
                          onClick={() => onRequestQuote(product.name)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0b2a4a] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#133b66] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b2a4a]/40"
                        >
                          <span>Get Quote</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}

                      <a
                        href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                          product.wa_text
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/40"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Interactive Product Specification Modal */}
      {inspectProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${inspectProduct.name} export specifications`}
          onClick={() => setInspectProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="relative aspect-[16/10] bg-slate-900 sm:col-span-5 sm:aspect-auto sm:min-h-[300px]">
                <Image
                  src={inspectProduct.image_webp}
                  alt={inspectProduct.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0b2a4a]">
                  {inspectProduct.category}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#c83226]">
                        Export Trade Specification
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold text-[#0b2a4a]">
                        {inspectProduct.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label="Close specifications"
                      onClick={() => setInspectProduct(null)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0b2a4a]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {inspectProduct.short_description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {inspectProduct.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                        <span>{h}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                      <span>
                        Incoterms: FOB · CIF · EXW (20ft / 40ft FCL &amp; Air)
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
                  {onRequestQuote && (
                    <button
                      type="button"
                      onClick={() => {
                        const chosen = inspectProduct.name;
                        setInspectProduct(null);
                        onRequestQuote(chosen);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0b2a4a] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133b66]"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      inspectProduct.wa_text
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
