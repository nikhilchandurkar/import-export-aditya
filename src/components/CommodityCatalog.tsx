"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Box,
  Clock,
  Database,
  MapPin,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { Product } from "@/types/trade";

interface CommodityCatalogProps {
  initialProducts: Product[];
  onSelectForQuote: (productName: string) => void;
}

export function CommodityCatalog({
  initialProducts,
  onSelectForQuote,
}: CommodityCatalogProps) {
  const [products] = useState<Product[]>(initialProducts);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["All", ...unique];
  }, [products]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const catMatch =
        activeCategory === "All" || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.hs_code.toLowerCase().includes(q) ||
        item.origin_regions.toLowerCase().includes(q) ||
        item.varieties.some((v) => v.toLowerCase().includes(q))
      );
    });
  }, [products, activeCategory, searchQuery]);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct]);

  return (
    <section
      id="commodities"
      className="border-t border-white/10 bg-[#0b0f14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + SQLite Indicator */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e86a17]/30 bg-[#e86a17]/10 px-3 py-1 text-xs font-medium text-[#f5883b]">
              <Database className="h-3.5 w-3.5" />
              <span>Export Catalog · Live SQLite Read Store</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Seven Core Agricultural Export Lines
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-400">
              Directly sourced from our 10,000+ PAN India farmer network,
              Sortex-graded, MRL-checked, and packed for Middle East, European,
              and North American import standards.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80">
            <label
              htmlFor="commodity-search"
              className="mb-1.5 block text-xs font-medium text-slate-400"
            >
              Search product, variety, or HS code
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="commodity-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. 1121 Basmati, 0801, Turmeric"
                className="w-full rounded-xl border border-white/10 bg-[#121821] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-[#e86a17] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter commodities by category"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                  active
                    ? "bg-[#e86a17] text-white"
                    : "border border-white/10 bg-[#121821] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-white/15 bg-[#121821]/60 p-12 text-center">
            <p className="text-base font-semibold text-white">
              No commodities matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Clear the search or select &ldquo;All&rdquo; to inspect all 7 export
              lines from SQLite.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 rounded-lg bg-[#e86a17] px-4 py-2 text-xs font-semibold text-white hover:bg-[#d55d0e]"
            >
              Reset Catalog Filters
            </button>
          </div>
        ) : (
          /* Asymmetric Bento Grid (first item spans 2 columns on desktop when showing all) */
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {filtered.map((product, index) => {
              const isHeroTile =
                activeCategory === "All" && !searchQuery && index === 0;
              const colSpan = isHeroTile
                ? "lg:col-span-12"
                : index % 3 === 1
                  ? "lg:col-span-7"
                  : "lg:col-span-5";

              return (
                <article
                  key={product.slug}
                  className={`group overflow-hidden rounded-2xl border border-white/10 bg-[#121821] transition hover:border-[#e86a17]/50 ${colSpan}`}
                >
                  <div
                    className={
                      isHeroTile
                        ? "grid grid-cols-1 lg:grid-cols-12"
                        : "flex h-full flex-col"
                    }
                  >
                    <div
                      className={`relative overflow-hidden bg-[#0b0f14] ${
                        isHeroTile
                          ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
                          : "aspect-[16/10]"
                      }`}
                    >
                      <Image
                        src={product.image_webp}
                        alt={`${product.name} — AD Overseas India export grade`}
                        fill
                        sizes={
                          isHeroTile
                            ? "(max-width: 1024px) 100vw, 50vw"
                            : "(max-width: 768px) 100vw, 45vw"
                        }
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14]/80 via-transparent to-transparent" />
                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <span className="rounded-md bg-[#0b0f14]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-sm border border-white/10">
                          HS {product.hs_code}
                        </span>
                      </div>
                      <span className="absolute bottom-3 left-4 text-xs font-medium text-slate-200">
                        {product.category}
                      </span>
                    </div>

                    <div
                      className={`flex flex-1 flex-col justify-between p-6 ${
                        isHeroTile ? "lg:col-span-6 lg:p-8" : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-xl font-bold tracking-tight text-white">
                            {product.name}
                          </h3>
                          <span className="shrink-0 font-mono text-xs text-[#f5883b]">
                            MOQ: {product.moq_metric_tons.split(" ")[0]}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                          {product.short_description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {product.varieties.slice(0, 4).map((variety) => (
                            <span
                              key={variety}
                              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                            >
                              {variety}
                            </span>
                          ))}
                          {product.varieties.length > 4 && (
                            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-400">
                              +{product.varieties.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-[#e86a17]" />
                          {product.origin_regions}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/5 active:scale-[0.98]"
                          >
                            <span>Specs</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectForQuote(product.name)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#e86a17] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#d55d0e] active:scale-[0.98]"
                          >
                            <span>Quote</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Specification Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#121821] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#f5883b]">
                  {selectedProduct.category} · HS {selectedProduct.hs_code}
                </span>
                <h3
                  id="modal-product-title"
                  className="mt-1 text-2xl font-bold text-white"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close specifications"
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10">
              <Image
                src={selectedProduct.image_webp}
                alt={selectedProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {selectedProduct.full_description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#0b0f14] p-4">
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <Box className="h-3.5 w-3.5 text-[#e86a17]" />
                  Export Packaging
                </span>
                <p className="mt-1.5 text-sm text-white">
                  {selectedProduct.packaging_options}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0b0f14] p-4">
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-[#e86a17]" />
                  Minimum Order Quantity
                </span>
                <p className="mt-1.5 font-mono text-sm text-white">
                  {selectedProduct.moq_metric_tons}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0b0f14] p-4">
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-[#e86a17]" />
                  Sourcing Belts
                </span>
                <p className="mt-1.5 text-sm text-white">
                  {selectedProduct.origin_regions}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0b0f14] p-4">
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-[#e86a17]" />
                  Transit Shelf Life
                </span>
                <p className="mt-1.5 text-sm text-white">
                  {selectedProduct.shelf_life}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Available Export Grades &amp; Varieties
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedProduct.varieties.map((v) => (
                  <span
                    key={v}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/5"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const name = selectedProduct.name;
                  setSelectedProduct(null);
                  onSelectForQuote(name);
                }}
                className="rounded-lg bg-[#e86a17] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d55d0e]"
              >
                Request FOB / CIF Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
