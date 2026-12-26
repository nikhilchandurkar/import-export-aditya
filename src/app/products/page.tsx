import type { Metadata } from "next";
import { getBusinessProfile, getProducts } from "@/lib/db";
import { FullCatalogueClient } from "@/components/FullCatalogueClient";

export const metadata: Metadata = {
  title: "Product Catalogue | Indian Agricultural, Food & Infrastructure Supply",
  description:
    "Browse the complete Asha Infinity Global catalogue covering coconuts, fresh vegetables, fruits, spices, rice, pulses, cereals, FMCG, electrical equipment, and utility poles.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsIndexPage() {
  const business = getBusinessProfile();
  const products = getProducts();

  return <FullCatalogueClient business={business} products={products} />;
}
