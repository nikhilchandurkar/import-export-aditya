export interface BusinessProfile {
  id: number;
  name: string;
  tagline: string;
  founder: string;
  gst_number: string;
  gst_state: string;
  phone_display: string;
  phone_raw: string;
  phone_tel: string;
  secondary_phone_display: string;
  email: string;
  address_street: string;
  address_city: string;
  address_state: string;
  address_pin: string;
  address_full: string;
  domain: string;
  instagram_handle: string;
  instagram_url: string;
  linkedin_url: string;
  indiamart_url: string;
  map_embed_url: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  short_description: string;
  highlights: string[];
  image_webp: string;
  wa_text: string;
  sort_order: number;
  is_active: boolean;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  badge: string;
  short_desc: string;
  included: string[];
  wa_text: string;
  sort_order: number;
  is_active: boolean;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface EnquiryItem {
  id: number;
  referenceId: string;
  contactName: string;
  companyName: string;
  email: string;
  phone: string;
  destinationPort: string;
  commodity: string;
  quantityMt: string;
  incoterm: string;
  notes: string;
  status: string;
  createdAt: string;
}

export interface TradeOverviewPayload {
  business: BusinessProfile;
  products: Product[];
  services: ServiceItem[];
  faqs: FaqItem[];
}
