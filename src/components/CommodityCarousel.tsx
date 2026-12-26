"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  MessageCircle,
  PackageCheck,
  Plus,
  Search,
} from "lucide-react";
import type { Product } from "@/types/trade";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/analytics";

interface CommodityCarouselProps {
  products: Product[];
  phoneRaw: string;
  selectedBasket: string[];
  onToggleBasket: (productName: string) => void;
  onRequestQuote?: (productName: string) => void;
  enableSearch?: boolean;
  enableQuoteBasket?: boolean;
}

type DivisionGroup = "all" | "agri" | "infra";

function isInfraCategory(category: string): boolean {
  const lower = category.toLowerCase();
  return lower.includes("electronic") || lower.includes("infra") || lower.includes("electrical");
}

export function CommodityCarousel({
  products,
  phoneRaw,
  selectedBasket,
  onToggleBasket,
  onRequestQuote,
  enableSearch = true,
  enableQuoteBasket = true,
}: CommodityCarouselProps) {
  const [loadedSlugs, setLoadedSlugs] = useState<Record<string, boolean>>({});
  const [group, setGroup] = useState<DivisionGroup>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const markLoaded = (slug: string) => {
    setLoadedSlugs((prev) => (prev[slug] ? prev : { ...prev, [slug]: true }));
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesGroup =
        group === "all" ||
        (group === "infra" && isInfraCategory(p.category)) ||
        (group === "agri" && !isInfraCategory(p.category));

      if (!matchesGroup) return false;
      if (!q) return true;

      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [products, group, searchQuery]);

  const agriCount = products.filter((p) => !isInfraCategory(p.category)).length;
  const infraCount = products.filter((p) => isInfraCategory(p.category)).length;

  return (
    <section
      id="products"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
                Commodities &amp; Products We Supply
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Select products into your quote basket for mixed container
                shipments, or inspect full HS codes and packing specs on each
                product page.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0b2a4a] shadow-xs lg:self-auto">
              <PackageCheck className="h-4 w-4 text-[#c83226]" />
              <span>
                {products.length} Export Lines
                {enableQuoteBasket ? " · Build Mixed RFQ" : ""}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Unified Discovery Control Bar: 3 Balanced Division Tabs + Instant Search */}
        {enableSearch && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter products by division"
            >
              {[
                { id: "all" as const, label: `All (${products.length})` },
                { id: "agri" as const, label: `Agri & Food (${agriCount})` },
                {
                  id: "infra" as const,
                  label: `Electronics & Infra (${infraCount})`,
                },
              ].map((tab) => {
                const active = group === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setGroup(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-bold transition active:scale-[0.98] ${
                      active
                        ? "bg-[#0b2a4a] text-white shadow-xs"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-[#0b2a4a]/40 hover:text-[#0b2a4a]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, rice, poles..."
                aria-label="Search export products"
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-[#0b2a4a] placeholder:text-slate-400 focus:border-[#0b2a4a] focus:outline-none sm:text-sm"
              />
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm font-bold text-[#0b2a4a]">
              No products matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Reset search filters or reach out on WhatsApp for custom Indian
              sourcing requirements.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setGroup("all");
              }}
              className="mt-4 rounded-lg bg-[#0b2a4a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#133b66]"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProducts.map((product, idx) => {
              const isLoaded = Boolean(loadedSlugs[product.slug]);
              const inBasket = selectedBasket.includes(product.name);

              return (
                <Reveal key={product.slug} delayMs={(idx % 2) * 80}>
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-xs transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:flex-row ${
                      inBasket
                        ? "border-[#0b2a4a] ring-1 ring-[#0b2a4a]/20"
                        : "border-slate-200 hover:border-[#0b2a4a]/35"
                    }`}
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-slate-900 ring-1 ring-inset ring-slate-950/20 sm:aspect-auto sm:min-h-[255px] sm:w-[46%]"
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
                      <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0b2a4a] shadow-xs transition duration-300 group-hover:bg-[#0b2a4a] group-hover:text-white">
                        {product.category}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#c83226]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <Link
                            href={`/products/${product.slug}`}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0b2a4a] hover:text-[#c83226] hover:underline"
                          >
                            <span>Full Specs</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        </div>

                        <Link href={`/products/${product.slug}`}>
                          <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#0b2a4a] transition group-hover:text-[#c83226]">
                            {product.name}
                          </h3>
                        </Link>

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

                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                        {enableQuoteBasket ? (
                          <button
                            type="button"
                            onClick={() => {
                              trackEvent("quote_basket_toggle", {
                                item: product.slug,
                                added: !inBasket,
                              });
                              onToggleBasket(product.name);
                            }}
                            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b2a4a]/40 ${
                              inBasket
                                ? "bg-[#0b2a4a] text-white"
                                : "border border-[#0b2a4a]/25 bg-slate-50 text-[#0b2a4a] hover:bg-[#0b2a4a] hover:text-white"
                            }`}
                          >
                            {inBasket ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-amber-300" />
                                <span>In Quote Basket</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" />
                                <span>Add to Quote</span>
                              </>
                            )}
                          </button>
                        ) : (
                          onRequestQuote && (
                            <button
                              type="button"
                              onClick={() => onRequestQuote(product.name)}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0b2a4a] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#133b66] active:scale-[0.98]"
                            >
                              <span>Request Quote</span>
                            </button>
                          )
                        )}

                        <a
                          href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                            product.wa_text
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent("whatsapp_click", {
                              source: product.slug,
                            })
                          }
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100 active:scale-[0.98]"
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
        )}
      </div>
    </section>
  );
}
