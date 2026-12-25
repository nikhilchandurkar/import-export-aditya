import { prisma } from "@/lib/prisma";
import type {
  BusinessProfile,
  FaqItem,
  Product,
  ServiceItem,
  TradeOverviewPayload,
} from "@/types/trade";

export async function getBusinessProfile(): Promise<BusinessProfile> {
  const row = await prisma.businessProfile.findFirst({
    orderBy: { id: "asc" },
  });
  if (!row) {
    throw new Error("Business profile missing in Postgres database.");
  }
  return {
    id: row.id,
    name: row.name,
    tagline: row.tagline,
    founder: row.founder,
    gst_number: row.gstNumber,
    gst_state: row.gstState,
    phone_display: row.phoneDisplay,
    phone_raw: row.phoneRaw,
    phone_tel: row.phoneTel,
    secondary_phone_display: row.secondaryPhoneDisplay,
    email: row.email,
    address_street: row.addressStreet,
    address_city: row.addressCity,
    address_state: row.addressState,
    address_pin: row.addressPin,
    address_full: row.addressFull,
    domain: row.domain,
    instagram_handle: row.instagramHandle,
    instagram_url: row.instagramUrl,
    linkedin_url: row.linkedinUrl,
    indiamart_url: row.indiamartUrl,
    map_embed_url: row.mapEmbedUrl,
  };
}

export async function getProducts(
  category?: string,
  includeInactive = false
): Promise<Product[]> {
  const rows = await prisma.product.findMany({
    where: {
      ...(includeInactive ? {} : { isActive: true }),
      ...(category && category !== "All" ? { category } : {}),
    },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    short_description: row.shortDescription,
    highlights: row.highlights,
    image_webp: row.imageWebp,
    wa_text: row.waText,
    sort_order: row.sortOrder,
    is_active: row.isActive,
  }));
}

export async function getServices(includeInactive = false): Promise<ServiceItem[]> {
  const rows = await prisma.serviceItem.findMany({
    where: includeInactive ? {} : { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    badge: row.badge,
    short_desc: row.shortDesc,
    included: row.included,
    wa_text: row.waText,
    sort_order: row.sortOrder,
    is_active: row.isActive,
  }));
}

export async function getFaqs(): Promise<FaqItem[]> {
  const rows = await prisma.faqItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return rows.map((row) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
  }));
}

export async function getTradeOverview(): Promise<TradeOverviewPayload> {
  const [business, products, services, faqs] = await Promise.all([
    getBusinessProfile(),
    getProducts(),
    getServices(),
    getFaqs(),
  ]);
  return { business, products, services, faqs };
}
