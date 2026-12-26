"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Eye,
  MessageCircle,
  Plus,
  Search,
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
  featuredMode?: boolean;
  initialDivision?: DivisionFilter;
}

type DivisionFilter = "all" | "agri" | "infra";

const FEATURED_SLUGS = [
  "coconut",
  "fresh-fruits",
  "herbs-spices",
  "rice-varieties",
  "fmcg-products",
  "utility-poles-infrastructure",
];

function isInfraCategory(category: string): boolean {
  const lower = category.toLowerCase();
  return lower.includes("electrical") || lower.includes("infra");
}

export function CommodityCarousel({
  products,
  phoneRaw,
  selectedBasket,
  onToggleBasket,
  onRequestQuote,
  enableSearch = true,
  enableQuoteBasket = true,
  featuredMode = false,
  initialDivision = "all",
}: CommodityCarouselProps) {
  const [loadedSlugs, setLoadedSlugs] = useState<Record<string, boolean>>({});
  const [division, setDivision] = useState<DivisionFilter>(initialDivision);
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

  const displayedProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const isFiltering = division !== "all" || q.length > 0;

    return products.filter((p) => {
      if (featuredMode && !isFiltering && !FEATURED_SLUGS.includes(p.slug)) {
        return false;
      }

      const matchesGroup =
        division === "all" ||
        (division === "infra" && isInfraCategory(p.category)) ||
        (division === "agri" && !isInfraCategory(p.category));

      if (!matchesGroup) return false;
      if (!q) return true;

      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [products, division, searchQuery, featuredMode]);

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
      }, 1100);
    }
  };

  return (
    <section
      id="products"
      className="border-t border-[#E1E6EA] bg-[#F7F8F8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-[#E1E6EA] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                Product Portfolio
              </p>
              <h2 className="heading-section mt-2 text-[#081E32]">
                {featuredMode ? "Selected Export Lines" : "Complete Export Catalogue"}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#586675]">
                Explore agricultural commodities, packaged consumer food goods,
                and commercial electrical or infrastructure supplies.
              </p>
            </div>

            {featuredMode && (
              <Link
                href="/products"
                prefetch={false}
                className="group inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-[#081E32] transition-colors hover:text-[#163B56] lg:self-auto"
              >
                <span>View Full Catalogue ({products.length} Categories)</span>
                <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Clean Filters & Search */}
        {enableSearch && (
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="inline-flex flex-wrap gap-1.5 rounded-md border border-[#E1E6EA] bg-white p-1"
              role="group"
              aria-label="Filter products by division"
            >
              {[
                { id: "all" as const, label: "All Categories" },
                { id: "agri" as const, label: "Agriculture, Food & FMCG" },
                { id: "infra" as const, label: "Electrical & Infrastructure" },
              ].map((tab) => {
                const active = division === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDivision(tab.id)}
                    className={`rounded px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                      active
                        ? "bg-[#081E32] text-white"
                        : "text-[#586675] hover:bg-[#F7F8F8] hover:text-[#081E32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#586675]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products or categories..."
                aria-label="Search export products"
                className="w-full rounded-md border border-[#E1E6EA] bg-white py-2.5 pl-10 pr-4 text-sm text-[#17232D] placeholder:text-[#586675]/75 transition focus:border-[#163B56] focus:outline-none"
              />
            </div>
          </div>
        )}

        {displayedProducts.length === 0 ? (
          <div className="mt-10 rounded-lg border border-[#E1E6EA] bg-white p-12 text-center">
            <p className="font-heading text-lg font-semibold text-[#081E32]">
              No matching commodities found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-2 text-sm text-[#586675]">
              Clear your search filter or submit a custom product enquiry
              directly to our trade desk.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setDivision("all");
              }}
              className="mt-6 rounded bg-[#081E32] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#163B56]"
            >
              Reset Catalogue Filters
            </button>
          </div>
        ) : (
          <div
            key={division}
            className="animate-rise-fade mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {displayedProducts.map((product, idx) => {
              const isLoaded = Boolean(loadedSlugs[product.slug]);
              const inBasket = selectedBasket.includes(product.name);
              const justAdded = justAddedSlug === product.slug;

              return (
                <Reveal key={product.slug} delayMs={(idx % 3) * 70}>
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-lg border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(8,30,50,0.08)] ${
                      inBasket
                        ? "border-[#081E32] ring-1 ring-[#B8924A]"
                        : "border-[#E1E6EA]"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081E32]/5">
                      {!isLoaded && (
                        <div className="pointer-events-none absolute inset-0 animate-pulse bg-[#E1E6EA]" />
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
                          className={`object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04] ${
                            isLoaded ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setQuickViewSlug(product.slug)}
                        aria-label={`Quick view specifications for ${product.name}`}
                        className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-[#081E32] shadow-xs transition hover:bg-[#081E32] hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Quick View</span>
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#586675]">
                          {product.category}
                        </p>
                        <Link href={`/products/${product.slug}`} prefetch={false}>
                          <h3 className="mt-1.5 font-heading text-xl font-semibold text-[#081E32] transition-colors group-hover:text-[#163B56]">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#586675]">
                          {product.short_description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E1E6EA] pt-4">
                        <Link
                          href={`/products/${product.slug}`}
                          prefetch={false}
                          className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-[#081E32] transition-colors hover:text-[#B8924A]"
                        >
                          <span>View Specifications</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                        </Link>

                        {enableQuoteBasket ? (
                          <button
                            type="button"
                            onClick={() => handleBasketAction(product)}
                            className={`inline-flex items-center gap-1.5 rounded px-3.5 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
                              justAdded
                                ? "bg-[#15803d] text-white"
                                : inBasket
                                ? "bg-[#081E32] text-white"
                                : "border border-[#E1E6EA] bg-[#F7F8F8] text-[#081E32] hover:border-[#081E32] hover:bg-[#081E32] hover:text-white"
                            }`}
                          >
                            {justAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Added</span>
                              </>
                            ) : inBasket ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#B8924A]" />
                                <span>In Quote</span>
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
                              className="inline-flex items-center rounded bg-[#081E32] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#163B56]"
                            >
                              Request Quote
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Quick-View Modal */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081E32]/70 p-4 backdrop-blur-xs"
          onClick={() => setQuickViewSlug(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-reveal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E1E6EA] bg-white shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close product overview"
              onClick={() => setQuickViewSlug(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded bg-white/95 text-[#081E32] shadow-xs transition hover:bg-[#081E32] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-[#081E32]/10">
              <Image
                src={quickViewProduct.image_webp}
                alt={quickViewProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8924A]">
                {quickViewProduct.category}
              </p>
              <h3
                id="quick-view-heading"
                className="mt-1 font-heading text-2xl font-semibold text-[#081E32]"
              >
                {quickViewProduct.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#586675]">
                {quickViewProduct.short_description}
              </p>

              {quickViewProduct.specs && (
                <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E1E6EA] pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#081E32]">
                      Available Varieties / Formats
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#586675]">
                      {quickViewProduct.specs.varieties.map((v) => (
                        <li key={v} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8924A]" />
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#081E32]">
                      Packaging Options
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#586675]">
                      {quickViewProduct.specs.packaging.map((pk) => (
                        <li key={pk} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#163B56]" />
                          <span>{pk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E1E6EA] pt-5">
                {enableQuoteBasket && (
                  <button
                    type="button"
                    onClick={() => {
                      handleBasketAction(quickViewProduct);
                      setQuickViewSlug(null);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-[#081E32] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                  >
                    <ShoppingBag className="h-4 w-4 text-[#B8924A]" />
                    <span>
                      {selectedBasket.includes(quickViewProduct.name)
                        ? "Remove from Quote"
                        : "Add to Quote"}
                    </span>
                  </button>
                )}

                <Link
                  href={`/products/${quickViewProduct.slug}`}
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-1.5 rounded border border-[#E1E6EA] bg-[#F7F8F8] px-5 py-3 text-xs font-semibold text-[#081E32] transition hover:border-[#081E32]"
                >
                  <span>Full Commodity Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    quickViewProduct.wa_text
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded bg-[#15803d] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
