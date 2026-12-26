import { siteConfig } from "@/config/site.config";
import type {
  BusinessProfile,
  FaqItem,
  Product,
  ServiceItem,
  TradeOverviewPayload,
} from "@/types/trade";

export function getSiteFeatures() {
  return siteConfig.features;
}

export function getBusinessProfile(): BusinessProfile & {
  direct_email: string;
  google_maps_link: string;
  founding_month: string;
} {
  return siteConfig.business;
}

export function getProducts(
  category?: string,
  includeInactive = false
): (Product & { specs: (typeof siteConfig.products)[number]["specs"] })[] {
  return siteConfig.products
    .filter((p) => (includeInactive ? true : p.is_active))
    .filter((p) => (category ? p.category === category : true))
    .sort((a, b) => a.sort_order - b.sort_order);
}

export function getProductBySlug(slug: string) {
  return (
    siteConfig.products.find((p) => p.is_active && p.slug === slug) ?? null
  );
}

export function getServices(includeInactive = false): ServiceItem[] {
  return siteConfig.services
    .filter((s) => (includeInactive ? true : s.is_active))
    .sort((a, b) => a.sort_order - b.sort_order);
}

export function getFaqs(): FaqItem[] {
  return siteConfig.faqs;
}

export function getTradeOverview(): TradeOverviewPayload {
  return {
    business: getBusinessProfile(),
    products: getProducts(),
    services: getServices(),
    faqs: getFaqs(),
  };
}
