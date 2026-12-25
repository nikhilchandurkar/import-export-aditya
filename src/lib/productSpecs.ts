export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductTradeSpec {
  hsChapter: string;
  origin: string;
  moqReference: string;
  varieties: string[];
  packaging: string[];
  containerModes: string[];
  shelfHandling: string;
  incoterms: string;
  faqs: ProductFaq[];
}

const SPEC_BY_SLUG: Record<string, ProductTradeSpec> = {
  coconut: {
    hsChapter: "HS 0801.19 / 0801.12",
    origin: "India (Southern & Central Sourcing Belts)",
    moqReference: "1 x 20ft Reefer / Air Trial Pallet",
    varieties: [
      "Semi-Husked Mature Coconut",
      "Young / Tender Drinking Coconut",
      "Graded Husked Commercial Lots",
    ],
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
    faqs: [
      {
        question: "What grading sizes are available for semi-husked coconuts?",
        answer:
          "Grading is aligned to buyer specs based on average nut weight and bags packed per container, with pre-dispatch weight checks.",
      },
      {
        question: "Are phytosanitary certificates arranged for coconut export?",
        answer:
          "Yes, commercial invoice, packing list, Certificate of Origin, and phytosanitary inspection clearances are coordinated prior to dispatch.",
      },
    ],
  },
  "fresh-vegetables": {
    hsChapter: "HS 0701 / 0702 / 0703",
    origin: "Nagpur & Western India Vegetable Belts",
    moqReference: "Air Consolidated or 1 x 20ft/40ft Reefer",
    varieties: [
      "Indian Red & White Onions",
      "Table & Processing Potatoes",
      "Fresh Tomatoes & Seasonal Green Produce",
    ],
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
    faqs: [
      {
        question: "Can mixed fresh vegetables be sent via air freight?",
        answer:
          "Yes, ventilated carton assortments can be coordinated via air cargo alongside bulk sea reefer loads for staples such as onions and potatoes.",
      },
      {
        question: "How is produce protected during sea transit?",
        answer:
          "Produce is cured, dry-sorted, packed in ventilated mesh/cartons, and dispatched in temperature-set reefer containers.",
      },
    ],
  },
  "fresh-fruits": {
    hsChapter: "HS 0804 / 0805 / 0806 / 0810",
    origin: "Nagpur (Oranges) & Maharashtra Orchards",
    moqReference: "Air Priority Dispatch or Reefer FCL",
    varieties: [
      "Nagpur Mandarin Oranges",
      "Seasonal Alphonso & Kesar Mangoes",
      "Thompson Seedless Grapes & Bhagwa Pomegranates",
    ],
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
    faqs: [
      {
        question: "Are Nagpur Oranges available during harvest season?",
        answer:
          "Yes, sourcing directly from the Nagpur belt enables fresh seasonal procurement with cold-chain carton grading.",
      },
      {
        question: "What export certificates are supported for fresh fruits?",
        answer:
          "Phytosanitary certificates, Certificate of Origin, and destination packing compliance are coordinated per country rules.",
      },
    ],
  },
  "herbs-spices": {
    hsChapter: "HS 0904 – 0910",
    origin: "Central & Western Indian Spice Markets",
    moqReference: "LCL Consolidated or 20ft Dry FCL",
    varieties: [
      "Whole & Ground Turmeric",
      "Cumin Seeds, Coriander Seeds & Black Pepper",
      "Dry Red Chilies & Dried Culinary Herbs",
    ],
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
    faqs: [
      {
        question: "Can buyers mix several Indian spices in one shipment?",
        answer:
          "Yes, multiple whole and ground spices can be consolidated in a single container using the Quote Basket.",
      },
      {
        question: "How do you preserve aroma and low moisture?",
        answer:
          "Spices are packed in multiwall kraft or laminated PP bags with inner moisture liners immediately after cleaning.",
      },
    ],
  },
  "rice-varieties": {
    hsChapter: "HS 1006.30",
    origin: "Certified Indian Rice Mills",
    moqReference: "1 x 20ft FCL (~24–26 MT) / LCL Trial",
    varieties: [
      "1121 Basmati (Steam, Creamy Sella, Golden Sella)",
      "Raw Long-Grain Basmati",
      "Non-Basmati Parboiled & Raw Rice (IR64, Sona Masoori)",
    ],
    packaging: [
      "25 kg / 50 kg BOPP, Non-Woven, or Jute sacks",
      "5 kg / 10 kg wholesale retail consumer packs",
    ],
    containerModes: [
      "20ft FCL (~24–26 MT Payload)",
      "40ft FCL Mixed Varietal Loads",
    ],
    shelfHandling:
      "Sortex-cleaned long-grain Basmati and non-Basmati grades prepared per buyer moisture spec.",
    incoterms: "EXW · FOB · CIF",
    faqs: [
      {
        question: "Which Basmati finishes do you supply?",
        answer:
          "We coordinate Steam, White/Creamy Sella, Golden Sella, and Raw Basmati grades alongside non-Basmati rice.",
      },
      {
        question: "Can bags carry buyer-specified private labeling?",
        answer:
          "BOPP, jute, or non-woven sacks in 5 kg, 10 kg, 25 kg, or 50 kg weights can be arranged based on confirmed order quantity.",
      },
    ],
  },
  "pulses-lentils": {
    hsChapter: "HS 0713",
    origin: "Nagpur & Central India Dal Mills",
    moqReference: "1 x 20ft FCL (~24–25 MT) / Mixed Grain LCL",
    varieties: [
      "Kabuli & Desi Chickpeas",
      "Red Lentils (Masoor) & Pigeon Peas (Toor)",
      "Green Mung Beans & Split Black Gram",
    ],
    packaging: [
      "25 kg / 50 kg laminated PP woven sacks",
      "Containerized bulk liner bags on request",
    ],
    containerModes: ["20ft FCL (~24–25 MT Grains)", "LCL Consolidated Cargo"],
    shelfHandling:
      "Machine-cleaned chickpeas, red lentils, toor, and mung sorted to uniform size.",
    incoterms: "EXW · FOB · CIF",
    faqs: [
      {
        question: "Are both whole and split pulses available?",
        answer:
          "Yes, machine-cleaned whole legumes and split dal varieties are sourced from Nagpur-region mills per specification.",
      },
      {
        question: "Can pulses be combined with rice or cereals in one load?",
        answer:
          "Mixed container consolidation can be quoted depending on destination regulations and total tonnage.",
      },
    ],
  },
  "cereals-grains": {
    hsChapter: "HS 1001 / 1007 / 1008",
    origin: "Madhya Pradesh & Vidarbha Grain Hubs",
    moqReference: "1 x 20ft FCL / Bulk FIBC Bags",
    varieties: [
      "Milling & Food-Grade Wheat",
      "Pearl Millet (Bajra) & Finger Millet",
      "Sorghum (Jowar) & Feed Grains",
    ],
    packaging: [
      "50 kg heavy-duty PP woven bags",
      "1 MT Jumbo FIBC tote bags for milling buyers",
    ],
    containerModes: ["20ft / 40ft Dry FCL Container", "Bulk Breakbulk Dispatch"],
    shelfHandling:
      "Screened wheat, millet, sorghum, and bulk feed grains checked for foreign matter.",
    incoterms: "EXW · FOB · CIF",
    faqs: [
      {
        question: "Do you offer 1 MT jumbo FIBC tote packing?",
        answer:
          "Yes, grains can be packed in 50 kg PP bags or 1 MT FIBC jumbo bags depending on buyer unloading facilities.",
      },
      {
        question: "Can you coordinate FOB and CIF ocean quotes?",
        answer:
          "Yes, both FOB Indian port and CIF destination port options are quoted against destination details.",
      },
    ],
  },
  "fmcg-products": {
    hsChapter: "HS 1905 / 2106 / Consumer Lines",
    origin: "Verified Indian FMCG Distributors",
    moqReference: "LCL Consolidated Pallet or 20ft / 40ft High-Cube",
    varieties: [
      "Packaged Indian Foods & Snacks",
      "Cooking Oils, Tea, Biscuits & Pantry Staples",
      "Consolidated Multi-SKU Supermarket Assortments",
    ],
    packaging: [
      "Master shipper cartons for mixed retail SKUs",
      "Export shrink-wrapped pallets & batch labeling",
    ],
    containerModes: [
      "20ft / 40ft High-Cube FCL Container",
      "LCL Consolidated Shipments",
    ],
    shelfHandling:
      "Consolidated consumer lines packed in master export shippers with clear batch dates.",
    incoterms: "EXW · FOB · CIF",
    faqs: [
      {
        question: "Can I consolidate multiple Indian grocery/FMCG SKUs?",
        answer:
          "Yes, multi-SKU consolidation in LCL pallets or 20ft/40ft containers is arranged with master carton packing lists.",
      },
      {
        question: "Do you verify manufacturing and expiry dates before loading?",
        answer:
          "Batch coding and expiry windows are checked prior to dispatch, with packing photos shared before shipment.",
      },
    ],
  },
  "electrical-electronic-equipment": {
    hsChapter: "HS 8504 / 8536 / 8544",
    origin: "Industrial Manufacturing Partners, India",
    moqReference: "BOQ / Project Lot / Air or Sea FCL",
    varieties: [
      "Switchgear, MCCBs, MCBs & Control Panels",
      "Transformers, Relays & Power Distribution Units",
      "Copper Power Cables, Busbars & Terminal Hardware",
    ],
    packaging: [
      "Foam-lined heavy-duty export wooden crates",
      "Anti-static & moisture-sealed pallet boxes",
    ],
    containerModes: [
      "20ft / 40ft Dry FCL Container",
      "Air Cargo (Sensitive Control Hardware)",
    ],
    shelfHandling:
      "Pre-dispatch model/rating checklist verification and protective wooden crating.",
    incoterms: "EXW · FOB · CIF",
    faqs: [
      {
        question: "Can buyers send a custom BOQ or equipment specification sheet?",
        answer:
          "Yes, attach or paste your electrical ratings and quantity schedule in the enquiry form for supplier matching.",
      },
      {
        question: "How is fragile electrical switchgear packed for sea freight?",
        answer:
          "Equipment is crated in foam-lined, moisture-protected timber cases with itemized HSN packing lists.",
      },
    ],
  },
  "utility-poles-infrastructure": {
    hsChapter: "HS 7308 / Structural Steel",
    origin: "Nagpur & Central India Fabrication Yards",
    moqReference: "40ft Open-Top / Flat-Rack or Road Lot",
    varieties: [
      "Hot-Dip Galvanized Tubular Utility Poles",
      "Octagonal Lighting & Transmission Masts",
      "Mounting Brackets, U-Bolts, Flange Plates & Hardware",
    ],
    packaging: [
      "Bundled steel strapping on timber dunnage",
      "Dedicated hardware bolt/bracket export crates",
    ],
    containerModes: [
      "40ft Open-Top / Flat-Rack Container",
      "Breakbulk Vessel / Heavy Road Transport",
    ],
    shelfHandling:
      "Hot-dip galvanized finish check, length & thickness tolerance verification prior to dispatch.",
    incoterms: "EXW · FOB · CIF",
    faqs: [
      {
        question: "How are long utility poles shipped overseas?",
        answer:
          "Lengths are coordinated via 40ft high-cube, open-top, flat-rack containers, or breakbulk transport depending on pole dimensions.",
      },
      {
        question: "Are mounting brackets and fasteners supplied alongside poles?",
        answer:
          "Yes, companion hardware kits (U-bolts, clamps, base plates, and cross-arms) can be packed and dispatched together.",
      },
    ],
  },
};

const DEFAULT_SPEC: ProductTradeSpec = {
  hsChapter: "HSN Classified per Buyer Spec",
  origin: "Nagpur & Verified Indian Suppliers",
  moqReference: "Quoted per Buyer Volume (EXW / FOB / CIF)",
  varieties: ["Standard Commercial Export Grade", "Custom Bulk & Packed Formats"],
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
  faqs: [
    {
      question: "How do I request pricing and specifications for this item?",
      answer:
        "Use the Request Quote button or WhatsApp link with your target quantity, packing format, and destination port.",
    },
  ],
};

export function getProductTradeSpec(slug: string): ProductTradeSpec {
  return SPEC_BY_SLUG[slug] ?? DEFAULT_SPEC;
}
