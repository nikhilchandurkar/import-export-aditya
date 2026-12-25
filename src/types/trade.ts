export interface CompanyProfile {
  id: number;
  name: string;
  tagline: string;
  founded_year: number;
  founder_director: string;
  hq_address: string;
  city: string;
  state: string;
  country: string;
  dubai_entity: string;
  dubai_role: string;
  farmer_network_count: number;
  website: string;
  primary_email: string;
  secondary_email: string;
  phone_primary: string;
  phone_secondary: string;
  instagram_handle: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  hs_code: string;
  short_description: string;
  full_description: string;
  origin_regions: string;
  varieties: string[];
  packaging_options: string;
  moq_metric_tons: string;
  shelf_life: string;
  image_webp: string;
  is_featured: boolean;
  sort_order: number;
}

export interface ExportMarket {
  id: number;
  country: string;
  code: string;
  region: string;
  status: "active" | "expanding";
  corridor_port: string;
  transit_days: string;
  top_commodities: string;
  notes: string;
}

export interface SupplyChainPillar {
  id: number;
  step_number: string;
  title: string;
  summary: string;
  details: string;
}

export interface Initiative {
  id: number;
  title: string;
  mode: string;
  summary: string;
  impact_metric: string;
}

export interface TradeOverviewPayload {
  company: CompanyProfile;
  products: Product[];
  markets: ExportMarket[];
  pillars: SupplyChainPillar[];
  initiatives: Initiative[];
}
