"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Eye,
  MapPin,
  MessageCircle,
  Package,
  PackageCheck,
  Plus,
  Search,
  Ship,
  ShoppingBag,
  X,
} from "lucide-react";
import type { Product } from "@/types/trade";
import { siteConfig } from "@/config/site.config";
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
  return (
    lower.includes("electronic") ||
    lower.includes("infra") ||
    lower.includes("electrical")
  );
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
  const [quickViewSlug, setQuickViewSlug] = useState<string | null>(null);
  const [justAddedSlug, setJustAddedSlug] = useState<string | null>(null);

  const markLoaded = (slug: string) => {
    setLoadedSlugs((prev) => (prev[slug] ? prev : { ...prev, [slug]: true }));
  };

  useEffect(() => {
    if (!quickViewSlug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewSlug(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewSlug]);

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

  const quickViewProduct = useMemo(() => {
    if (!quickViewSlug) return null;
    const base = products.find((p) => p.slug === quickViewSlug);
    const meta = siteConfig.products.find((p) => p.slug === quickViewSlug)?.specs;
    return base ? { ...base, specs: meta } : null;
  }, [quickViewSlug, products]);

  const handleBasketAction = (product: Product) => {
    const adding = !selectedBasket.includes(product.name);
    trackEvent("quote_basket_toggle", {
      item: product.slug,
      added: adding,
    });
    onToggleBasket(product.name);
    if (adding) {
      setJustAddedSlug(product.slug);
      window.setTimeout(() => {
        setJustAddedSlug((curr) => (curr === product.slug ? null : curr));
      }, 1200);
    }
  };

  return (
    <section
      id="products"
      className="border-t border-slate-200 bg-[#f5f7fa] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c83226]">
                Export Catalogue
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#081F35] sm:text-4xl">
                Commodities &amp; Products We Supply
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Browse verified Indian agricultural produce, FMCG, electrical
                equipment, and infrastructure lines. Open Quick View or view full
                specifications to build your container quote.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#081F35] shadow-2xs lg:self-auto">
              <PackageCheck className="h-4 w-4 text-[#C6A15B]" />
              <span>
                {products.length} Export Lines
                {enableQuoteBasket && selectedBasket.length > 0
                  ? ` · ${selectedBasket.length} in Basket`
                  : ""}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Tabs + Product Search */}
        {enableSearch && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="inline-flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xs"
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
                    className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-all duration-200 active:scale-[0.98] ${
                      active
                        ? "bg-[#081F35] text-white shadow-xs"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#081F35]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coconut, rice, spices, poles..."
                aria-label="Search export products"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#081F35] shadow-2xs placeholder:text-slate-400 transition focus:border-[#17466B] focus:outline-none focus:ring-2 focus:ring-[#17466B]/15"
              />
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-2xs">
            <p className="text-base font-bold text-[#081F35]">
              No products matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
              Reset filters or message our Nagpur trade desk on WhatsApp for
              custom sourcing requirements.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setGroup("all");
              }}
              className="mt-5 rounded-xl bg-[#081F35] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#17466B]"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => {
              const isLoaded = Boolean(loadedSlugs[product.slug]);
              const inBasket = selectedBasket.includes(product.name);
              const justAdded = justAddedSlug === product.slug;

              return (
                <Reveal key={product.slug} delayMs={(idx % 3) * 65}>
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                      inBasket
                        ? "border-[#081F35] ring-2 ring-[#C6A15B]/50"
                        : "border-slate-200 hover:border-[#17466B]/40"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                      {!isLoaded && (
                        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-slate-800">
                          <div className="animate-shimmer h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        </div>
                      )}
                      <Link
                        href={`/products/${product.slug}`}
                        prefetch={false}
                        className="relative block h-full w-full"
                      >
                        <Image
                          src={product.image_webp}
                          alt={product.name}
                          fill
                          loading="lazy"
                          onLoad={() => markLoaded(product.slug)}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className={`object-cover transition duration-500 ease-out motion-safe:group-hover:scale-[1.06] ${
                            isLoaded ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081F35]/65 via-transparent to-transparent transition duration-300 group-hover:from-[#081F35]/45" />
                      </Link>

                      <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#081F35] shadow-2xs">
                        {product.category}
                      </span>

                      <button
                        type="button"
                        onClick={() => setQuickViewSlug(product.slug)}
                        aria-label={`Quick view ${product.name}`}
                        className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#081F35]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs transition hover:bg-[#c83226]"
                      >
                        <Eye className="h-3 w-3" />
                        <span>Quick View</span>
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#C6A15B]">
                            #{String(idx + 1).padStart(2, "0")}
                          </span>
                          <Link
                            href={`/products/${product.slug}`}
                            prefetch={false}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#17466B] transition hover:text-[#c83226]"
                          >
                            <span>View specifications</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <Link href={`/products/${product.slug}`} prefetch={false}>
                          <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-[#081F35] transition group-hover:text-[#17466B]">
                            {product.name}
                          </h3>
                        </Link>

                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                          {product.short_description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                        {enableQuoteBasket ? (
                          <button
                            type="button"
                            onClick={() => handleBasketAction(product)}
                            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 text-xs font-bold transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081F35]/40 ${
                              justAdded
                                ? "bg-[#15803d] text-white"
                                : inBasket
                                ? "bg-[#081F35] text-white"
                                : "border border-slate-200 bg-[#f5f7fa] text-[#081F35] hover:border-[#081F35] hover:bg-[#081F35] hover:text-white"
                            }`}
                          >
                            {justAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-white" />
                                <span>Added to Basket</span>
                              </>
                            ) : inBasket ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#C6A15B]" />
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
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#081F35] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#17466B] active:scale-[0.98]"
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
                          aria-label={`WhatsApp enquiry for ${product.name}`}
                          onClick={() =>
                            trackEvent("whatsapp_click", {
                              source: product.slug,
                            })
                          }
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-[#15803d] transition hover:bg-[#15803d] hover:text-white active:scale-[0.98]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span className="sr-only sm:not-sr-only">WhatsApp</span>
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

      {/* Quick-View Product Specifications Modal */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081F35]/70 p-4 backdrop-blur-xs"
          onClick={() => setQuickViewSlug(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close quick view"
              onClick={() => setQuickViewSlug(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#081F35] shadow-md transition hover:bg-[#c83226] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-slate-900">
              <Image
                src={quickViewProduct.image_webp}
                alt={quickViewProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-md bg-white/95 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#081F35]">
                {quickViewProduct.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="quick-view-title"
                className="text-2xl font-extrabold text-[#081F35]"
              >
                {quickViewProduct.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {quickViewProduct.short_description}
              </p>

              {quickViewProduct.specs && (
                <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#f5f7fa] p-4 text-xs sm:grid-cols-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c83226]" />
                    <div>
                      <span className="block font-bold text-[#081F35]">
                        Origin
                      </span>
                      <span className="text-slate-600">
                        {quickViewProduct.specs.origin}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#17466B]" />
                    <div>
                      <span className="block font-bold text-[#081F35]">
                        Reference HS
                      </span>
                      <span className="font-mono text-slate-600">
                        {quickViewProduct.specs.hsChapter}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Ship className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                    <div>
                      <span className="block font-bold text-[#081F35]">
                        Incoterms
                      </span>
                      <span className="text-slate-600">
                        {quickViewProduct.specs.incoterms}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {quickViewProduct.specs && (
                <div className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                  <div>
                    <p className="font-bold uppercase tracking-wider text-[#081F35]">
                      Available Varieties / Grades
                    </p>
                    <ul className="mt-2 space-y-1.5 text-slate-600">
                      {quickViewProduct.specs.varieties.map((v) => (
                        <li key={v} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-wider text-[#081F35]">
                      Export Packing Options
                    </p>
                    <ul className="mt-2 space-y-1.5 text-slate-600">
                      {quickViewProduct.specs.packaging.map((pk) => (
                        <li key={pk} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#17466B]" />
                          <span>{pk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
                {enableQuoteBasket && (
                  <button
                    type="button"
                    onClick={() => {
                      handleBasketAction(quickViewProduct);
                      setQuickViewSlug(null);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#081F35] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#17466B]"
                  >
                    <ShoppingBag className="h-4 w-4 text-[#C6A15B]" />
                    <span>
                      {selectedBasket.includes(quickViewProduct.name)
                        ? "Remove from Quote Basket"
                        : "Add to Quote Basket"}
                    </span>
                  </button>
                )}
                <Link
                  href={`/products/${quickViewProduct.slug}`}
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-[#081F35] transition hover:bg-slate-50"
                >
                  <span>Full Commodity Page</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
