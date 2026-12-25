export interface ProductTradeSpec {
  hsChapter: string;
  origin: string;
  packaging: string[];
  containerModes: string[];
  shelfHandling: string;
  incoterms: string;
}

const SPEC_BY_SLUG: Record<string, ProductTradeSpec> = {
  coconut: {
    hsChapter: "HS 0801.19 / 0801.12",
    origin: "India (Southern & Central Sourcing Belts)",
    packaging: [
      "Ventilated export mesh / jute bags (25–30 kg)",
      "Food-grade cartons for trimmed tender coconuts",
    ],
    containerModes: [
      "20ft / 40ft Reefer FCL Container",
      "Air Cargo (Tender / Young Coconut)",
    ],
    shelfHandling:
      "Temperature-controlled reefer dispatch; graded by nut weight and shell maturity.",
    incoterms: "EXW · FOB · CIF",
  },
  "fresh-vegetables": {
    hsChapter: "HS 0701 / 0702 / 0703",
    origin: "Nagpur & Western India Vegetable Belts",
    packaging: [
      "Leno mesh bags (5 kg, 10 kg, 20 kg, 25 kg)",
      "Ventilated 5-ply corrugated export cartons",
    ],
    containerModes: [
      "20ft / 40ft Reefer Container",
      "Scheduled Air Freight (Perishables)",
    ],
    shelfHandling:
      "Cured & sorted prior to dispatch; APEDA / phytosanitary clearances arranged.",
    incoterms: "EXW · FOB · CIF",
  },
  "fresh-fruits": {
    hsChapter: "HS 0804 / 0805 / 0806 / 0810",
    origin: "Nagpur (Oranges) & Maharashtra Orchards",
    packaging: [
      "CFB cushioned export cartons (4.5 kg / 5 kg / 10 kg)",
      "Pre-cooled cold-chain palletized trays",
    ],
    containerModes: [
      "40ft Reefer FCL Container",
      "Express Air Cargo for Prime Harvest",
    ],
    shelfHandling:
      "Uniform size grading, residue/quality check, and phytosanitary documentation.",
    incoterms: "EXW · FOB · CIF",
  },
  "herbs-spices": {
    hsChapter: "HS 0904 – 0910",
    origin: "Central & Western Indian Spice Markets",
    packaging: [
      "25 kg / 50 kg laminated PP & kraft paper multiwall bags",
      "Moisture-barrier inner liners / private export cartons",
    ],
    containerModes: [
      "20ft / 40ft Dry FCL Container",
      "LCL Consolidated / Air Freight",
    ],
    shelfHandling:
      "Machine-cleaned whole or powder grades; sealed against ambient humidity.",
    incoterms: "EXW · FOB · CIF",
  },
  "rice-varieties": {
    hsChapter: "HS 1006.30",
    origin: "Certified Indian Rice Mills",
    packaging: [
      "25 kg / 50 kg BOPP, Non-Woven, or Jute sacks",
      "5 kg / 10 kg wholesale retail consumer packs",
    ],
    containerModes: [
      "20ft FCL (~24–26 MT Payload)",
      "40ft FCL Mixed Varietal Loads",
    ],
    shelfHandling:
      "Sortex-cleaned long-grain Basmati (Steam, Sella, Golden Sella) and non-Basmati.",
    incoterms: "EXW · FOB · CIF",
  },
  "pulses-lentils": {
    hsChapter: "HS 0713",
    origin: "Nagpur & Central India Dal Mills",
    packaging: [
      "25 kg / 50 kg laminated PP woven sacks",
      "Containerized bulk liner bags on request",
    ],
    containerModes: ["20ft FCL (~24–25 MT Grains)", "LCL Consolidated Cargo"],
    shelfHandling:
      "Machine-cleaned chickpeas, red lentils, toor, and mung with low moisture spec.",
    incoterms: "EXW · FOB · CIF",
  },
  "cereals-grains": {
    hsChapter: "HS 1001 / 1007 / 1008",
    origin: "Madhya Pradesh & Vidarbha Grain Hubs",
    packaging: [
      "50 kg heavy-duty PP woven bags",
      "1 MT Jumbo FIBC tote bags for milling buyers",
    ],
    containerModes: ["20ft / 40ft Dry FCL Container", "Bulk Breakbulk Dispatch"],
    shelfHandling:
      "Screened wheat, millet (bajra), sorghum (jowar), and feed-grade cereals.",
    incoterms: "EXW · FOB · CIF",
  },
  "fmcg-products": {
    hsChapter: "HS 1905 / 2106 / Consumer Lines",
    origin: "Verified Indian FMCG Distributors",
    packaging: [
      "Master shipper cartons for mixed retail SKUs",
      "Export shrink-wrapped pallets & batch labeling",
    ],
    containerModes: [
      "20ft / 40ft High-Cube FCL Container",
      "LCL Consolidated Shipments",
    ],
    shelfHandling:
      "Consolidated packaged foods, cooking oils, snacks, and everyday essentials.",
    incoterms: "EXW · FOB · CIF",
  },
  "electrical-electronic-equipment": {
    hsChapter: "HS 8504 / 8536 / 8544",
    origin: "Industrial Manufacturing Partners, India",
    packaging: [
      "Foam-lined heavy-duty export wooden crates",
      "Anti-static & moisture-sealed pallet boxes",
    ],
    containerModes: [
      "20ft / 40ft Dry FCL Container",
      "Air Cargo (Sensitive Control Hardware)",
    ],
    shelfHandling:
      "Pre-dispatch model/rating checklist verification, switchgear, MCBs & power cables.",
    incoterms: "EXW · FOB · CIF",
  },
  "utility-poles-infrastructure": {
    hsChapter: "HS 7308 / Structural Steel",
    origin: "Nagpur & Central India Fabrication Yards",
    packaging: [
      "Bundled steel strapping on timber dunnage",
      "Dedicated hardware bolt/bracket export crates",
    ],
    containerModes: [
      "40ft Open-Top / Flat-Rack Container",
      "Breakbulk Vessel / Heavy Road Transport",
    ],
    shelfHandling:
      "Hot-dip galvanized finish check, length & thickness tolerance inspection.",
    incoterms: "EXW · FOB · CIF",
  },
};

const DEFAULT_SPEC: ProductTradeSpec = {
  hsChapter: "HSN Classified per Buyer Spec",
  origin: "Nagpur & Verified Indian Suppliers",
  packaging: [
    "Standard export cartons, PP sacks, or sea-worthy wooden crates",
    "Custom buyer labeling & palletization available",
  ],
  containerModes: [
    "Sea Freight (20ft / 40ft FCL & LCL)",
    "Air Cargo & Domestic Road Transport",
  ],
  shelfHandling:
    "Pre-shipment physical & photo verification coordinated directly from our trade desk.",
  incoterms: "EXW · FOB · CIF",
};

export function getProductTradeSpec(slug: string): ProductTradeSpec {
  return SPEC_BY_SLUG[slug] ?? DEFAULT_SPEC;
}
