"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Pause,
  Play,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { Product } from "@/types/trade";

interface CommodityCarouselProps {
  initialProducts: Product[];
  onSelectForQuote: (productName: string) => void;
}

export function CommodityCarousel({
  initialProducts,
  onSelectForQuote,
}: CommodityCarouselProps) {
  const [products] = useState<Product[]>(initialProducts);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [spotlightIndex, setSpotlightIndex] = useState<number>(0);
  const [autoplay, setAutoplay] = useState<boolean>(true);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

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

  const safeIndex =
    products.length > 0 ? spotlightIndex % products.length : 0;
  const activeProduct = products[safeIndex];

  useEffect(() => {
    if (!autoplay || modalProduct || products.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [autoplay, modalProduct, products.length]);

  useEffect(() => {
    if (!modalProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalProduct]);

  const scrollTrack = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    const amount = Math.max(300, trackRef.current.clientWidth * 0.72);
    trackRef.current.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="commodities"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#c85a17]">
              Export Product Showcase
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0f233a] sm:text-4xl">
              Agricultural Export Catalog
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoplay((a) => !a)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0f233a] hover:bg-slate-100"
            >
              {autoplay ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#c85a17]" />
                  <span>Auto-Slide On</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#c85a17]" />
                  <span>Paused</span>
                </>
              )}
            </button>
            <button
              type="button"
              aria-label="Previous commodity"
              onClick={() =>
                setSpotlightIndex(
                  (prev) => (prev - 1 + products.length) % products.length
                )
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0f233a] hover:border-[#c85a17]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next commodity"
              onClick={() =>
                setSpotlightIndex((prev) => (prev + 1) % products.length)
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0f233a] hover:border-[#c85a17]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* SPOTLIGHT PRODUCT CAROUSEL */}
        {activeProduct && (
          <div
            className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-[#faf9f6] shadow-lg"
            onMouseEnter={() => setAutoplay(false)}
            onMouseLeave={() => setAutoplay(true)}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[430px] bg-slate-100">
                {products.map((prod, idx) => (
                  <div
                    key={prod.slug}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      idx === safeIndex
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={prod.image_webp}
                      alt={`${prod.name} — Aditya Import-Export`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-white/95 px-3 py-1.5 font-mono text-xs font-bold text-[#0f233a] shadow-sm">
                    {String(safeIndex + 1).padStart(2, "0")} /{" "}
                    {String(products.length).padStart(2, "0")}
                  </span>
                  <span className="rounded-lg bg-[#c85a17] px-3 py-1.5 font-mono text-xs font-semibold text-white shadow-sm">
                    HS {activeProduct.hs_code}
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                      {activeProduct.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      {activeProduct.name}
                    </h3>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0f233a] shadow-sm">
                    <MapPin className="h-3.5 w-3.5 text-[#c85a17]" />
                    {activeProduct.origin_regions}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-3.5">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-slate-500">
                        <Sparkles className="h-3.5 w-3.5 text-[#c85a17]" />
                        MOQ
                      </span>
                      <p className="mt-1 font-mono text-sm font-bold text-[#0f233a]">
                        {activeProduct.moq_metric_tons}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-3.5">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-slate-500">
                        <Clock className="h-3.5 w-3.5 text-[#c85a17]" />
                        Shelf Life
                      </span>
                      <p className="mt-1 font-mono text-sm font-bold text-[#0f233a]">
                        {activeProduct.shelf_life}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-slate-200 bg-[#faf9f6] p-3.5">
                    <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-slate-500">
                      <Box className="h-3.5 w-3.5 text-[#c85a17]" />
                      Export Packaging
                    </span>
                    <p className="mt-1 text-sm font-medium text-[#0f233a]">
                      {activeProduct.packaging_options}
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Available Varieties
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activeProduct.varieties.map((v) => (
                        <span
                          key={v}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectForQuote(activeProduct.name)}
                    className="flex-1 rounded-xl bg-[#c85a17] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ad4b10] active:scale-[0.98]"
                  >
                    Request Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalProduct(activeProduct)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0f233a] transition hover:bg-slate-50"
                  >
                    <span>Full Specs</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 7-Product Filmstrip */}
            <div className="border-t border-slate-200 bg-[#faf9f6] p-3">
              <div className="flex gap-3 overflow-x-auto pb-1">
                {products.map((prod, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={prod.slug}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      className={`flex shrink-0 items-center gap-3 rounded-xl border p-1.5 pr-4 text-left transition ${
                        active
                          ? "border-[#c85a17] bg-white shadow-sm"
                          : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white"
                      }`}
                    >
                      <div className="relative h-12 w-16 overflow-hidden rounded-lg">
                        <Image
                          src={prod.image_webp}
                          alt={prod.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#0f233a] whitespace-nowrap">
                          {prod.name}
                        </p>
                        <p className="font-mono text-[10px] text-slate-500">
                          HS {prod.hs_code}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* HORIZONTAL SLIDING GALLERY */}
        <div className="mt-14">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-[#0f233a] text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 lg:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  aria-label="Filter visual product gallery"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search rice, spices, 0801..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0f233a] placeholder:text-slate-400 focus:border-[#c85a17] focus:outline-none"
                />
              </div>
              <button
                type="button"
                aria-label="Scroll product carousel left"
                onClick={() => scrollTrack(-1)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0f233a] hover:border-[#c85a17]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll product carousel right"
                onClick={() => scrollTrack(1)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0f233a] hover:border-[#c85a17]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
              <p className="text-sm font-semibold text-[#0f233a]">
                No visual match for &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="mt-3 rounded-xl bg-[#0f233a] px-4 py-2 text-xs font-semibold text-white"
              >
                Show All 7 Products
              </button>
            </div>
          ) : (
            <div
              ref={trackRef}
              className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
            >
              {filtered.map((product) => (
                <article
                  key={product.slug}
                  className="group w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md sm:w-[46%] lg:w-[31%]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={product.image_webp}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 31vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0f233a] shadow-xs">
                      HS {product.hs_code}
                    </span>
                  </div>

                  <div className="p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#14532d]">
                      {product.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#0f233a]">
                      {product.name}
                    </h3>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`View specifications for ${product.name}`}
                        onClick={() => {
                          const idx = products.findIndex(
                            (p) => p.slug === product.slug
                          );
                          if (idx >= 0) setSpotlightIndex(idx);
                          setModalProduct(product);
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0f233a] hover:bg-slate-50"
                      >
                        Specs
                      </button>
                      <button
                        type="button"
                        aria-label={`Request quote for ${product.name}`}
                        onClick={() => onSelectForQuote(product.name)}
                        className="rounded-lg bg-[#c85a17] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#ad4b10]"
                      >
                        Quote
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Specification Modal */}
      {modalProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setModalProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#c85a17]">
                  {modalProduct.category} · HS {modalProduct.hs_code}
                </span>
                <h3
                  id="modal-product-title"
                  className="mt-1 text-2xl font-bold text-[#0f233a]"
                >
                  {modalProduct.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close specifications"
                onClick={() => setModalProduct(null)}
                className="rounded-full border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0f233a]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200">
              <Image
                src={modalProduct.image_webp}
                alt={modalProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Box className="h-3.5 w-3.5 text-[#c85a17]" />
                  Export Packaging
                </span>
                <p className="mt-1 text-sm font-medium text-[#0f233a]">
                  {modalProduct.packaging_options}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Sparkles className="h-3.5 w-3.5 text-[#c85a17]" />
                  MOQ Capacity
                </span>
                <p className="mt-1 font-mono text-sm font-bold text-[#0f233a]">
                  {modalProduct.moq_metric_tons}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#c85a17]" />
                  Sourcing Belts
                </span>
                <p className="mt-1 text-sm font-medium text-[#0f233a]">
                  {modalProduct.origin_regions}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-[#c85a17]" />
                  Transit Shelf Life
                </span>
                <p className="mt-1 text-sm font-medium text-[#0f233a]">
                  {modalProduct.shelf_life}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {modalProduct.varieties.map((v) => (
                <span
                  key={v}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {v}
                </span>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const name = modalProduct.name;
                  setModalProduct(null);
                  onSelectForQuote(name);
                }}
                className="rounded-xl bg-[#c85a17] px-5 py-2 text-sm font-semibold text-white hover:bg-[#ad4b10]"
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
