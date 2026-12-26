"use client";

import { useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface ProductAddQuoteButtonProps {
  productName: string;
  productSlug: string;
}

const BASKET_STORAGE_KEY = "aig_quote_basket";

export function ProductAddQuoteButton({
  productName,
  productSlug,
}: ProductAddQuoteButtonProps) {
  const [inBasket, setInBasket] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(BASKET_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.includes(productName)) {
          const id = window.requestAnimationFrame(() => setInBasket(true));
          return () => window.cancelAnimationFrame(id);
        }
      }
    } catch {
      // sessionStorage unavailable
    }
  }, [productName]);

  const toggleItem = () => {
    try {
      const saved = window.sessionStorage.getItem(BASKET_STORAGE_KEY);
      const list: string[] = saved
        ? (JSON.parse(saved) as unknown[]).filter(
            (x): x is string => typeof x === "string"
          )
        : [];
      const exists = list.includes(productName);
      const next = exists
        ? list.filter((item) => item !== productName)
        : [...list, productName];

      window.sessionStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("aig-basket-change"));
      setInBasket(!exists);
      trackEvent("quote_basket_toggle", {
        item: productSlug,
        added: !exists,
      });
    } catch {
      // sessionStorage unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={toggleItem}
      className={`inline-flex flex-1 items-center justify-center gap-2 rounded border px-5 py-3.5 text-xs font-semibold transition-colors ${
        inBasket
          ? "border-[#15803d] bg-[#15803d] text-white"
          : "border-[#081E32] bg-white text-[#081E32] hover:bg-[#F7F8F8]"
      }`}
    >
      {inBasket ? (
        <>
          <Check className="h-4 w-4" />
          <span>In Quote Basket</span>
        </>
      ) : (
        <>
          <Plus className="h-4 w-4" />
          <span>Add to Quote</span>
        </>
      )}
    </button>
  );
}
