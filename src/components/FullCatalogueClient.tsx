"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import type { BusinessProfile, Product } from "@/types/trade";
import { Navbar } from "@/components/Navbar";
import { CommodityCarousel } from "@/components/CommodityCarousel";

interface FullCatalogueClientProps {
  business: BusinessProfile;
  products: Product[];
}

const BASKET_STORAGE_KEY = "aig_quote_basket";

export function FullCatalogueClient({
  business,
  products,
}: FullCatalogueClientProps) {
  const [selectedBasket, setSelectedBasket] = useState<string[]>([]);
  const [initialDivision, setInitialDivision] = useState<"all" | "agri" | "infra">("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const div = params.get("division");
    let savedBasket: string[] = [];

    try {
      const saved = window.sessionStorage.getItem(BASKET_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          savedBasket = parsed.filter((x): x is string => typeof x === "string");
        }
      }
    } catch {
      // sessionStorage unavailable
    }

    const id = window.requestAnimationFrame(() => {
      if (div === "agri" || div === "infra") {
        setInitialDivision(div);
      }
      if (savedBasket.length > 0) {
        setSelectedBasket(savedBasket);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const toggleBasket = (name: string) => {
    const next = selectedBasket.includes(name)
      ? selectedBasket.filter((x) => x !== name)
      : [...selectedBasket, name];
    setSelectedBasket(next);
    try {
      window.sessionStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // sessionStorage unavailable
    }
  };

  return (
    <>
      <Navbar
        business={business}
        basketCount={
          siteConfig.features.enableQuoteBasket ? selectedBasket.length : 0
        }
      />

      <main className="flex-1 bg-white">
        <div className="border-b border-[#E1E6EA] bg-[#F7F8F8] py-4">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[#586675]">
              <Link href="/" prefetch={false} className="hover:text-[#081E32]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#081E32]">
                Product Catalogue
              </span>
            </nav>

            {selectedBasket.length > 0 && (
              <Link
                href="/#contact"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded bg-[#081E32] px-3.5 py-1.5 font-semibold text-white transition hover:bg-[#163B56]"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#B8924A]" />
                <span>Proceed to Quote ({selectedBasket.length})</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        <CommodityCarousel
          key={initialDivision}
          products={products}
          phoneRaw={business.phone_raw}
          selectedBasket={selectedBasket}
          onToggleBasket={toggleBasket}
          enableSearch={siteConfig.features.enableProductSearch}
          enableQuoteBasket={siteConfig.features.enableQuoteBasket}
          featuredMode={false}
          initialDivision={initialDivision}
        />
      </main>

      <footer className="border-t border-white/10 bg-[#081E32] py-8 text-xs text-slate-300">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            <strong className="text-white">{business.name}</strong> ·{" "}
            {business.address_full}
          </p>
          <p className="font-mono text-[#B8924A]">
            GSTIN: {business.gst_number}
          </p>
        </div>
      </footer>
    </>
  );
}
