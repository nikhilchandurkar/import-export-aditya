"use client";

import Image from "next/image";
import { ArrowRight, Check, MessageCircle, PackageCheck } from "lucide-react";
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
  return (
    <section
      id="products"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Export Product Showcase
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              Commodities &amp; Products We Supply
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Grade-sorted Indian agricultural produce, spices, rice, pulses,
              grains, and FMCG goods — inspected and packed for container or air
              dispatch.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0b2a4a] shadow-xs md:self-auto">
            <PackageCheck className="h-4 w-4 text-amber-600" />
            <span>{products.length} Export Lines · FOB / CIF / EXW</span>
          </div>
        </div>

        {/* Clean 2-column horizontal visual cards stacked vertically (4 balanced rows, zero orphan gap) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {products.map((product, idx) => (
            <article
              key={product.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#0b2a4a]/35 hover:shadow-lg sm:flex-row"
            >
              {/* Left visual image panel */}
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-slate-900 sm:aspect-auto sm:min-h-[255px] sm:w-[46%]">
                <Image
                  src={product.image_webp}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 46vw, 23vw"
                  className="object-cover transition duration-500 ease-out motion-safe:group-hover:scale-[1.07]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent transition duration-500 group-hover:from-slate-950/45 sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-slate-950/15" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0b2a4a] shadow-xs transition duration-300 group-hover:bg-[#0b2a4a] group-hover:text-white">
                  {product.category}
                </span>
              </div>

              {/* Right clean spec & CTA panel */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-amber-600">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">
                      Export Ready
                    </span>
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
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0b2a4a] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#133b66]"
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
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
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
