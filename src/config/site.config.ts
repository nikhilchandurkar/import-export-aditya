import type {
  BusinessProfile,
  FaqItem,
  Product,
  ServiceItem,
} from "@/types/trade";

/**
 * ============================================================================
 * ASHA INFINITY GLOBAL — SINGLE CENTRAL SITE CONFIGURATION
 * ============================================================================
 * Edit this file before deploying to Cloudflare Pages to manage:
 *   1. Feature toggles (loader, search, basket, export workflow, analytics)
 *   2. Business contact details, GSTIN, phones, emails & Nagpur map URL
 *   3. Products catalog, trade specs, packaging & pricing visibility
 *   4. Services list & FAQs
 * Zero database or admin dashboard required — 100% static Cloudflare-ready!
 * ============================================================================
 */

export interface ProductSpecMeta {
  hsChapter: string;
  origin: string;
  moqReference: string;
  varieties: string[];
  packaging: string[];
  containerModes: string[];
  shelfHandling: string;
  incoterms: string;
  faqs: { question: string; answer: string }[];
}

export interface SiteConfig {
  features: {
    /** Brief ~560ms branded sea-route reveal on first visit of a session */
    enableInitialLoader: boolean;
    /** 3-tab division filter + live keyword search above products */
    enableProductSearch: boolean;
    /** Allow buyers to select multiple products/services into a Quote Basket */
    enableQuoteBasket: boolean;
    /** Interactive 6-step Export Process & ISO Container Reference section */
    enableExportProcess: boolean;
    /** 4-pillar "Why Buyers Source With Us" trust strip */
    enableWhyChooseUs: boolean;
    /** Single floating circular WhatsApp button in bottom-right corner */
    enableWhatsAppFab: boolean;
    /** Enquiry & Quote section */
    enableInquiryForm: boolean;
    /**
     * Optional static form backend URL (e.g. Web3Forms / Formspree / Cloudflare Worker).
     * Leave "" to generate a structured RFQ receipt and hand off via WhatsApp or Email.
     */
    formEndpoint: string;
    /** Optional Google Analytics 4 Measurement ID (e.g. "G-XXXXXXXXXX") */
    gaMeasurementId: string;
    /** Optional Microsoft Clarity Project ID */
    clarityProjectId: string;
    /** Optional Google Search Console HTML verification meta token */
    googleSiteVerification: string;
  };
  business: BusinessProfile & {
    direct_email: string;
    google_maps_link: string;
    founding_month: string;
  };
  products: (Product & { specs: ProductSpecMeta })[];
  services: ServiceItem[];
  faqs: FaqItem[];
}

export const siteConfig: SiteConfig = {
  features: {
    enableInitialLoader: true,
    enableProductSearch: true,
    enableQuoteBasket: true,
    enableExportProcess: true,
    enableWhyChooseUs: true,
    enableWhatsAppFab: true,
    enableInquiryForm: true,
    formEndpoint: "",
    gaMeasurementId: "",
    clarityProjectId: "",
    googleSiteVerification: "",
  },

  business: {
    id: 1,
    name: "Asha Infinity Global",
    tagline: "Connecting India to the world, one shipment at a time.",
    founder: "Aditya Godharu Jumde",
    gst_number: "27CJFPJ8491N1ZE",
    gst_state: "Maharashtra (State Code: 27)",
    phone_display: "+91 7769960473",
    phone_raw: "917769960473",
    phone_tel: "+917769960473",
    secondary_phone_display: "+91 7666121956",
    email: "info@ashainfinityglobal.com",
    direct_email: "adityajumde1208@gmail.com",
    address_street: "Plot no 58 E, Kawtha Road, Harsh Kirana Store, New Khasala",
    address_city: "Nagpur",
    address_state: "Maharashtra",
    address_pin: "441001",
    address_full:
      "Plot no 58 E, Kawtha Road, Harsh Kirana Store, New Khasala, Nagpur - 441001",
    domain: "https://www.ashainfinityglobal.com",
    founding_month: "2026-06",
    instagram_handle: "asha.infinity.global",
    instagram_url: "https://www.instagram.com/asha.infinity.global",
    linkedin_url: "https://www.linkedin.com/in/aditya-jumde-46aa7841a/",
    indiamart_url: "https://www.indiamart.com/company/136577655/",
    google_maps_link: "https://maps.app.goo.gl/tjWfhd5MBQtFQFLd6",
    map_embed_url:
      "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3719.8385089299536!2d79.13062097526141!3d21.1985732804933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjHCsDExJzU0LjkiTiA3OcKwMDcnNTkuNSJF!5e0!3m2!1sen!2sin!4v1798185360588!5m2!1sen!2sin",
  },

  products: [
    {
      id: 1,
      slug: "coconut",
      name: "Coconut",
      category: "Agro Export",
      short_description:
        "Export-grade young/tender coconuts and semi-husked mature coconuts sourced from trusted Indian farms.",
      highlights: [
        "Young / tender coconut & mature semi-husked options",
        "Careful grading, sizing, and export-ready packing",
        "Sea (reefer/FCL) and air freight coordination",
      ],
      image_webp: "/images/coconuts.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Coconut supply/export. Please share details.",
      sort_order: 1,
      is_active: true,
      specs: {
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
            question:
              "What grading sizes are available for semi-husked coconuts?",
            answer:
              "Grading is aligned to buyer specs based on average nut weight and bags packed per container, with pre-dispatch weight checks.",
          },
          {
            question:
              "Are phytosanitary certificates arranged for coconut export?",
            answer:
              "Yes, commercial invoice, packing list, Certificate of Origin, and phytosanitary inspection clearances are coordinated prior to dispatch.",
          },
        ],
      },
    },
    {
      id: 2,
      slug: "fresh-vegetables",
      name: "Fresh Vegetables",
      category: "Fresh Produce",
      short_description:
        "Farm-fresh Indian onions, tomatoes, potatoes, and seasonal vegetables sorted and packed for export.",
      highlights: [
        "Fresh seasonal Indian vegetables",
        "Hygienic sorting and ventilated packaging",
        "Timely dispatch via air and sea cargo",
      ],
      image_webp: "/images/vegetables.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Fresh Vegetables. Please share details.",
      sort_order: 2,
      is_active: true,
      specs: {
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
    },
    {
      id: 3,
      slug: "fresh-fruits",
      name: "Fresh Fruits",
      category: "Fresh Produce",
      short_description:
        "Quality Indian oranges, mangoes, grapes, and pomegranates sourced with cold-chain and documentation support.",
      highlights: [
        "Seasonal export-grade Indian fruits",
        "Careful handling to preserve freshness",
        "Phytosanitary & export paperwork coordination",
      ],
      image_webp: "/images/fruits.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Fresh Fruits. Please share details.",
      sort_order: 3,
      is_active: true,
      specs: {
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
            question:
              "What export certificates are supported for fresh fruits?",
            answer:
              "Phytosanitary certificates, Certificate of Origin, and destination packing compliance are coordinated per country rules.",
          },
        ],
      },
    },
    {
      id: 4,
      slug: "herbs-spices",
      name: "Herbs & Spices",
      category: "Spices & Herbs",
      short_description:
        "Authentic Indian turmeric, cumin, coriander, black pepper, and dried herbs for global food importers.",
      highlights: [
        "Whole & ground Indian spices and herbs",
        "Custom bulk & moisture-safe packing",
        "Certificate of Origin & export compliance support",
      ],
      image_webp: "/images/spices.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Herbs and Spices. Please share details.",
      sort_order: 4,
      is_active: true,
      specs: {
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
    },
    {
      id: 5,
      slug: "rice-varieties",
      name: "Basmati & Non-Basmati Rice",
      category: "Grains & Rice",
      short_description:
        "Aged long-grain Basmati and non-Basmati Indian rice varieties sorted and packed for wholesale export.",
      highlights: [
        "Steam, Sella, Golden Sella & raw white rice options",
        "Sortex-cleaned bulk & retail bag packing",
        "20ft / 40ft container freight coordination",
      ],
      image_webp: "/images/rice.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Rice export. Please share details.",
      sort_order: 5,
      is_active: true,
      specs: {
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
    },
    {
      id: 6,
      slug: "pulses-lentils",
      name: "Pulses & Lentils",
      category: "Pulses & Legumes",
      short_description:
        "Machine-cleaned chickpeas, red lentils, pigeon peas, and mung beans packed for international markets.",
      highlights: [
        "Uniform graded chickpeas, lentils & beans",
        "25 kg & 50 kg laminated PP / woven sacks",
        "Pre-shipment quality & phytosanitary support",
      ],
      image_webp: "/images/pulses.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Pulses and Lentils. Please share details.",
      sort_order: 6,
      is_active: true,
      specs: {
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
            question:
              "Can pulses be combined with rice or cereals in one load?",
            answer:
              "Mixed container consolidation can be quoted depending on destination regulations and total tonnage.",
          },
        ],
      },
    },
    {
      id: 7,
      slug: "cereals-grains",
      name: "Cereals & Grains",
      category: "Cereals & Feed",
      short_description:
        "Export-grade wheat, pearl millet, sorghum, and bulk food grains for milling and feed buyers.",
      highlights: [
        "Cleaned wheat, millet & sorghum supply",
        "50 kg PP bags or jumbo FIBC container loads",
        "FOB & CIF shipment coordination",
      ],
      image_webp: "/images/cereals.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Cereals and Grains. Please share details.",
      sort_order: 7,
      is_active: true,
      specs: {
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
        containerModes: [
          "20ft / 40ft Dry FCL Container",
          "Bulk Breakbulk Dispatch",
        ],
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
    },
    {
      id: 8,
      slug: "fmcg-products",
      name: "FMCG Products",
      category: "Consumer Goods",
      short_description:
        "Fast-moving consumer goods, packaged foods, and daily essentials for wholesale and cross-border trade.",
      highlights: [
        "Packaged food & daily-use FMCG lines",
        "Bulk and container-load consolidation",
        "Export labeling & documentation support",
      ],
      image_webp: "/images/fmcg.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in FMCG Products. Please share details.",
      sort_order: 8,
      is_active: true,
      specs: {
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
            question:
              "Do you verify manufacturing and expiry dates before loading?",
            answer:
              "Batch coding and expiry windows are checked prior to dispatch, with packing photos shared before shipment.",
          },
        ],
      },
    },
    {
      id: 9,
      slug: "electrical-electronic-equipment",
      name: "Electrical & Electronic Equipment",
      category: "Electronics & Infra",
      short_description:
        "Switchgear, circuit breakers, transformers, copper cables, and industrial electronic hardware for export.",
      highlights: [
        "Commercial electrical & electronic components",
        "Pre-dispatch testing & export-safe crating",
      ],
      image_webp: "/images/electronics.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Electrical & Electronic Equipment. Please share details.",
      sort_order: 9,
      is_active: true,
      specs: {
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
            question:
              "Can buyers send a custom BOQ or equipment specification sheet?",
            answer:
              "Yes, paste your electrical ratings and quantity schedule in the enquiry form for supplier matching.",
          },
          {
            question: "How is fragile electrical switchgear packed for sea freight?",
            answer:
              "Equipment is crated in foam-lined, moisture-protected timber cases with itemized HSN packing lists.",
          },
        ],
      },
    },
    {
      id: 10,
      slug: "utility-poles-infrastructure",
      name: "Utility Poles & Infrastructure Supplies",
      category: "Infrastructure",
      short_description:
        "Galvanized steel utility poles, mounting hardware, structural components, and commercial project supplies.",
      highlights: [
        "Utility poles, brackets & commercial steel lines",
        "Containerized & breakbulk freight logistics",
      ],
      image_webp: "/images/infrastructure.webp",
      wa_text:
        "Hello Asha Infinity Global, I am interested in Utility Poles & Infrastructure Supplies. Please share details.",
      sort_order: 10,
      is_active: true,
      specs: {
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
            question:
              "Are mounting brackets and fasteners supplied alongside poles?",
            answer:
              "Yes, companion hardware kits (U-bolts, clamps, base plates, and cross-arms) can be packed and dispatched together.",
          },
        ],
      },
    },
  ],

  services: [
    {
      id: 1,
      slug: "import-export-consultancy",
      title: "Import-Export Consultancy",
      badge: "Advisory",
      short_desc:
        "Practical guidance for starting or scaling international trade from Nagpur and central India.",
      included: [
        "Guidance on starting import or export operations",
        "Target market and buyer/supplier research",
        "Country-specific trade compliance overview",
        "Dedicated single point of contact for your trade queries",
      ],
      wa_text:
        "Hello Asha Infinity Global, I need a quote for Import-Export Consultancy. Please help.",
      sort_order: 1,
      is_active: true,
    },
    {
      id: 2,
      slug: "export-documentation",
      title: "Export Documentation Support",
      badge: "Documentation",
      short_desc:
        "Accurate commercial invoices, packing lists, certificates of origin, and shipping bill coordination.",
      included: [
        "Commercial invoice and packing list preparation support",
        "Certificate of Origin coordination",
        "Shipping bill and export paperwork coordination",
        "Country-wise documentation checklist before dispatch",
      ],
      wa_text:
        "Hello Asha Infinity Global, I need help with Export Documentation Support. Please share details.",
      sort_order: 2,
      is_active: true,
    },
    {
      id: 3,
      slug: "import-support",
      title: "Import Support",
      badge: "Imports",
      short_desc:
        "Structured import documentation review, duty estimation support, and customs broker coordination.",
      included: [
        "Pre-arrival import documentation review",
        "Estimated customs duty and landed-cost overview",
        "Coordination with licensed customs brokers",
        "Clear status updates until cargo release",
      ],
      wa_text:
        "Hello Asha Infinity Global, I need a quote for Import Support. Please help.",
      sort_order: 3,
      is_active: true,
    },
    {
      id: 4,
      slug: "freight-logistics",
      title: "Freight & Logistics Coordination",
      badge: "Logistics",
      short_desc:
        "Sea (FCL/LCL), air, and road freight coordination with transparent quotes and milestone updates.",
      included: [
        "Sea, air, and road freight quote comparisons",
        "FCL and LCL container coordination",
        "Inland transport coordination from Nagpur / ICDs",
        "Regular shipment milestone updates",
      ],
      wa_text:
        "Hello Asha Infinity Global, I need a quote for Freight and Logistics Coordination. Please help.",
      sort_order: 4,
      is_active: true,
    },
    {
      id: 5,
      slug: "sourcing-supplier-connection",
      title: "Sourcing & Supplier Connection",
      badge: "Sourcing",
      short_desc:
        "Connecting buyers and verified suppliers with sample coordination and quality check support.",
      included: [
        "Supplier or buyer discovery based on product specs",
        "Sample dispatch and evaluation coordination",
        "Pre-shipment quality check coordination",
        "Structured communication between buyer and seller",
      ],
      wa_text:
        "Hello Asha Infinity Global, I need a quote for Sourcing and Supplier Connection. Please help.",
      sort_order: 5,
      is_active: true,
    },
  ],

  faqs: [
    {
      id: 1,
      question: "Where is Asha Infinity Global located?",
      answer:
        "Our office is in New Khasala, Nagpur, Maharashtra (Plot no 58 E, Kawtha Road, Harsh Kirana Store, Nagpur - 441001). We coordinate sourcing and exports across Nagpur, Maharashtra, and India.",
    },
    {
      id: 2,
      question: "Do you handle both sea and air shipments?",
      answer:
        "Yes. We coordinate sea freight (both FCL and LCL containers), air freight for time-sensitive cargo, and domestic road transport to ports and ICDs.",
    },
    {
      id: 3,
      question: "Can buyers request mixed container loads or multiple SKUs?",
      answer:
        "Yes. Use the Add to Quote button across products or services to build a multi-item enquiry basket for consolidated quotes.",
    },
    {
      id: 4,
      question: "Which Incoterms and packaging formats do you support?",
      answer:
        "We quote EXW, FOB, and CIF shipments with 25 kg / 50 kg PP sacks, ventilated cartons, reefer pallets, jumbo FIBC bags, or export wooden crating depending on cargo.",
    },
    {
      id: 5,
      question: "Can first-time exporters work with you?",
      answer:
        "Yes. We explain documentation, shipping options, and compliance requirements in plain language and guide buyers and suppliers step by step.",
    },
    {
      id: 6,
      question: "How quickly can I get a quote or response?",
      answer:
        "Message us on WhatsApp (+91 7769960473) or call +91 7666121956, or submit your enquiry below to send it directly to our Nagpur trade desk.",
    },
  ],
};
