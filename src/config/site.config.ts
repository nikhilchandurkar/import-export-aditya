import type {
  BusinessProfile,
  FaqItem,
  Product,
  ServiceItem,
} from "@/types/trade";

/**
 * ============================================================================
 * ASHA INFINITY GLOBAL — CENTRAL SITE CONFIGURATION
 * ============================================================================
 * Manage feature flags, business contact details, product lines, services,
 * and FAQs from this single file before building for Cloudflare Pages.
 * ============================================================================
 */

export interface ProductSpecMeta {
  origin: string;
  varieties: string[];
  packaging: string[];
  shippingModes: string[];
  handlingNote: string;
  incoterms: string;
  faqs: { question: string; answer: string }[];
}

export interface SiteConfig {
  features: {
    enableProductSearch: boolean;
    enableQuoteBasket: boolean;
    enableExportProcess: boolean;
    enableWhatsAppFab: boolean;
    enableInquiryForm: boolean;
    /** Optional Formspree / server endpoint URL for form submissions */
    formEndpoint: string;
    gaMeasurementId: string;
    clarityProjectId: string;
    googleSiteVerification: string;
  };
  business: BusinessProfile & {
    direct_email: string;
    google_maps_link: string;
  };
  products: (Product & { specs: ProductSpecMeta })[];
  services: ServiceItem[];
  faqs: FaqItem[];
}

export const siteConfig: SiteConfig = {
  features: {
    enableProductSearch: true,
    enableQuoteBasket: true,
    enableExportProcess: true,
    enableWhatsAppFab: true,
    enableInquiryForm: true,
    formEndpoint: "/api/inquiry",
    gaMeasurementId: "",
    clarityProjectId: "",
    googleSiteVerification: "",
  },

  business: {
    id: 1,
    name: "Asha Infinity Global",
    tagline:
      "Sourcing and export coordination for agricultural produce, consumer goods, electrical equipment, and utility infrastructure supplies from India.",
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
      category: "Agriculture & Produce",
      short_description:
        "Semi-husked mature coconuts and tender coconuts sourced, graded, and packed for wholesale export.",
      highlights: [
        "Mature semi-husked and tender coconut formats",
        "Sized and graded according to buyer requirement",
        "Sea and air freight coordination from India",
      ],
      image_webp: "/images/coconuts.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Coconut export supply.",
      sort_order: 1,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Semi-Husked Mature Coconut",
          "Young / Tender Coconut",
          "Commercial Graded Husked Lots",
        ],
        packaging: [
          "Ventilated mesh bags and jute sacks",
          "Export-grade corrugated cartons on request",
        ],
        shippingModes: [
          "Sea Freight (FCL / Reefer Containers)",
          "Air Freight for time-sensitive orders",
        ],
        handlingNote:
          "Sorted for maturity and packed for transit conditions with standard export paperwork.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "What coconut types can be supplied?",
            answer:
              "We coordinate sourcing for both semi-husked mature coconuts and young tender coconuts based on order requirements.",
          },
          {
            question: "Is export documentation supported?",
            answer:
              "Yes. Commercial invoices, packing lists, certificates of origin, and phytosanitary coordination are handled alongside dispatch.",
          },
        ],
      },
    },
    {
      id: 2,
      slug: "fresh-vegetables",
      name: "Fresh Vegetables",
      category: "Agriculture & Produce",
      short_description:
        "Farm-fresh Indian onions, potatoes, tomatoes, and seasonal produce sorted with ventilated packing.",
      highlights: [
        "Seasonal Indian vegetables sourced from growing regions",
        "Ventilated mesh bags and corrugated carton packing",
        "Sea and air cargo dispatch coordination",
      ],
      image_webp: "/images/vegetables.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Fresh Vegetables.",
      sort_order: 2,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Red & White Onions",
          "Table & Processing Potatoes",
          "Tomatoes & Seasonal Green Produce",
        ],
        packaging: [
          "Ventilated mesh bags in buyer-requested weights",
          "Corrugated ventilated export cartons",
        ],
        shippingModes: [
          "Temperature-controlled Sea Containers",
          "Air Freight for perishable assortments",
        ],
        handlingNote:
          "Dry-sorted and packed for transit hygiene, with pre-dispatch inspection photos provided.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Can mixed vegetable lots be requested?",
            answer:
              "Yes, assorted seasonal vegetables can be quoted depending on harvest availability and transport mode.",
          },
        ],
      },
    },
    {
      id: 3,
      slug: "fresh-fruits",
      name: "Fresh Fruits",
      category: "Agriculture & Produce",
      short_description:
        "Seasonal Indian oranges, mangoes, grapes, and pomegranates coordinated with export packing.",
      highlights: [
        "Seasonal Indian orchard produce",
        "Cushioned export cartons and cold-chain planning",
        "Phytosanitary and customs paperwork coordination",
      ],
      image_webp: "/images/fruits.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Fresh Fruits.",
      sort_order: 3,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Nagpur Oranges",
          "Seasonal Mangoes",
          "Table Grapes & Pomegranates",
        ],
        packaging: [
          "Cushioned corrugated export cartons",
          "Palletized trays suited for air and sea cold-chain",
        ],
        shippingModes: [
          "Air Cargo for fresh seasonal harvest",
          "Reefer Ocean Freight",
        ],
        handlingNote:
          "Sorted by uniform size and packed to safeguard peel quality during transit.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Are seasonal fruits available year-round?",
            answer:
              "Availability depends on Indian harvest windows. Contact our desk with target dates for seasonal sourcing.",
          },
        ],
      },
    },
    {
      id: 4,
      slug: "herbs-spices",
      name: "Herbs & Spices",
      category: "Food & Commodities",
      short_description:
        "Indian turmeric, cumin, coriander, black pepper, and dried spices packed for commercial importers.",
      highlights: [
        "Whole and ground Indian spice varieties",
        "Moisture-barrier bulk bags and cartons",
        "Export compliance and origin paperwork support",
      ],
      image_webp: "/images/spices.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Herbs & Spices.",
      sort_order: 4,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Whole & Ground Turmeric",
          "Cumin, Coriander & Black Pepper",
          "Dry Chilies & Culinary Herbs",
        ],
        packaging: [
          "Laminated PP & kraft multiwall sacks",
          "Inner moisture-barrier liners and cartons",
        ],
        shippingModes: [
          "Dry FCL / LCL Sea Containers",
          "Air Freight for samples and priority lots",
        ],
        handlingNote:
          "Cleaned, graded, and sealed against ambient humidity prior to loading.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Can multiple spices be combined in one quotation?",
            answer:
              "Yes, use Add to Quote across commodities or specify items in the enquiry form for a combined offer.",
          },
        ],
      },
    },
    {
      id: 5,
      slug: "rice-varieties",
      name: "Basmati & Non-Basmati Rice",
      category: "Food & Commodities",
      short_description:
        "Indian long-grain Basmati and non-Basmati rice varieties sorted and packed for bulk trade.",
      highlights: [
        "Steam, Sella, Golden Sella, and raw white rice formats",
        "Bulk PP, non-woven, jute, and BOPP bag options",
        "Containerized ocean freight coordination",
      ],
      image_webp: "/images/rice.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Rice varieties.",
      sort_order: 5,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Basmati (Steam, Creamy Sella, Golden Sella, Raw)",
          "Non-Basmati Parboiled & Raw Rice",
        ],
        packaging: [
          "PP, BOPP, non-woven, and jute sacks",
          "Retail and bulk bag weights packed to order",
        ],
        shippingModes: ["Dry FCL / LCL Containerized Sea Freight"],
        handlingNote:
          "Milled and sortex-cleaned lots aligned to buyer grade and bag preference.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Do you offer both Basmati and non-Basmati grades?",
            answer:
              "Yes, both long-grain Basmati finishes and non-Basmati varieties can be quoted against target market requirements.",
          },
        ],
      },
    },
    {
      id: 6,
      slug: "pulses-lentils",
      name: "Pulses & Lentils",
      category: "Food & Commodities",
      short_description:
        "Machine-cleaned chickpeas, red lentils, pigeon peas, and mung beans for wholesale food supply.",
      highlights: [
        "Uniform whole and split Indian pulses",
        "Woven PP sack packaging for transit safety",
        "Pre-dispatch inspection and paperwork coordination",
      ],
      image_webp: "/images/pulses.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Pulses & Lentils.",
      sort_order: 6,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Chickpeas",
          "Red Lentils & Pigeon Peas",
          "Mung Beans & Split Pulses",
        ],
        packaging: [
          "Laminated PP woven bags",
          "Lined container bulk bags on request",
        ],
        shippingModes: ["Dry FCL / LCL Sea Freight"],
        handlingNote:
          "Machine-cleaned legumes sorted and packed for dry cargo transit.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Are both whole and split lentils available?",
            answer:
              "Yes, both whole pulses and split dals are sourced according to buyer specifications.",
          },
        ],
      },
    },
    {
      id: 7,
      slug: "cereals-grains",
      name: "Cereals & Grains",
      category: "Food & Commodities",
      short_description:
        "Bulk food and milling grains including wheat, pearl millet, and sorghum for commercial buyers.",
      highlights: [
        "Cleaned Indian wheat, millet, and sorghum",
        "PP woven sacks and bulk tote bag packaging",
        "Structured documentation and freight coordination",
      ],
      image_webp: "/images/cereals.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Cereals & Grains.",
      sort_order: 7,
      is_active: true,
      specs: {
        origin: "India",
        varieties: ["Wheat", "Pearl & Finger Millet", "Sorghum & Milling Grains"],
        packaging: [
          "Heavy-duty PP woven bags",
          "Jumbo FIBC bags for bulk buyers",
        ],
        shippingModes: ["Dry FCL Sea Freight", "Road & Multimodal Dispatch"],
        handlingNote:
          "Screened grains prepared to order with standard commercial export paperwork.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Can buyers specify bulk FIBC bags or 50 kg sacks?",
            answer:
              "Yes, packing options are arranged during quotation based on destination port handling.",
          },
        ],
      },
    },
    {
      id: 8,
      slug: "fmcg-products",
      name: "FMCG Products",
      category: "FMCG & Retail",
      short_description:
        "Packaged Indian consumer foods, pantry staples, and everyday commercial goods consolidated for export.",
      highlights: [
        "Packaged consumer foods and retail goods",
        "Multi-SKU carton consolidation",
        "Export labeling and customs documentation support",
      ],
      image_webp: "/images/fmcg.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about FMCG Products.",
      sort_order: 8,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Packaged Indian Food & Snacks",
          "Pantry Staples, Tea & Consumer Goods",
        ],
        packaging: [
          "Master shipper cartons for mixed assortments",
          "Shrink-wrapped pallets with batch visibility",
        ],
        shippingModes: ["Dry FCL / LCL Consolidated Containers", "Air Cargo"],
        handlingNote:
          "Consolidated consumer assortments packed carefully for wholesale distribution.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Can assorted FMCG products be consolidated together?",
            answer:
              "Yes, multi-SKU consolidation can be quoted depending on item compatibility and volume.",
          },
        ],
      },
    },
    {
      id: 9,
      slug: "electrical-electronic-equipment",
      name: "Electrical & Electronic Equipment",
      category: "Electrical & Infra",
      short_description:
        "Commercial electrical hardware, switchgear, circuit protection, and industrial components from Indian suppliers.",
      highlights: [
        "Electrical switchgear, cables, and components",
        "Custom crating for protective sea and air transit",
        "Requirement-based supplier sourcing",
      ],
      image_webp: "/images/electronics.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Electrical & Electronic Equipment.",
      sort_order: 9,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Switchgear & Circuit Protection Devices",
          "Power Distribution Units & Industrial Components",
          "Cables & Electrical Hardware",
        ],
        packaging: [
          "Foam-lined wooden export cases",
          "Moisture-protected industrial pallets",
        ],
        shippingModes: [
          "Containerized Sea Freight",
          "Air Freight for priority hardware",
        ],
        handlingNote:
          "Sourced against buyer bill of materials with protective export crating.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Can we send a custom technical requirement list?",
            answer:
              "Yes, share model specifications and quantities through the enquiry form to receive a supplier-matched quote.",
          },
        ],
      },
    },
    {
      id: 10,
      slug: "utility-poles-infrastructure",
      name: "Utility Poles & Infrastructure Supplies",
      category: "Electrical & Infra",
      short_description:
        "Steel utility poles, mounting brackets, fasteners, and structural commercial project hardware.",
      highlights: [
        "Utility poles and structural hardware lines",
        "Project-oriented bundling and freight coordination",
        "Companion fasteners and bracket assortments",
      ],
      image_webp: "/images/infrastructure.webp",
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Utility Poles & Infrastructure Supplies.",
      sort_order: 10,
      is_active: true,
      specs: {
        origin: "India",
        varieties: [
          "Steel Utility & Lighting Poles",
          "Mounting Brackets, Clamps & Base Plates",
          "Commercial Infrastructure Hardware",
        ],
        packaging: [
          "Bundled steel strapping on timber dunnage",
          "Crated companion bolts, nuts, and hardware kits",
        ],
        shippingModes: [
          "Open-Top, Flat-Rack, or Dry Sea Containers",
          "Domestic Road & Project Cargo Transport",
        ],
        handlingNote:
          "Coordinated for dimension checks, secure strapping, and project dispatch paperwork.",
        incoterms: "EXW, FOB, or CIF (subject to confirmation)",
        faqs: [
          {
            question: "Can mounting hardware be packed with utility poles?",
            answer:
              "Yes, companion brackets, clamps, and fasteners can be quoted and dispatched alongside poles.",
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
        "Practical advisory for new and growing buyers seeking reliable trade coordination from India.",
      included: [
        "Guidance on planning import or export operations",
        "Target supplier or product category research",
        "Compliance overview tailored to shipment type",
        "Dedicated desk contact from initial brief onward",
      ],
      wa_text:
        "Hello Asha Infinity Global, I would like to discuss Import-Export Consultancy.",
      sort_order: 1,
      is_active: true,
    },
    {
      id: 2,
      slug: "export-documentation",
      title: "Export Documentation",
      badge: "Documentation",
      short_desc:
        "Preparation and coordination of commercial invoices, packing lists, certificates of origin, and shipping bills.",
      included: [
        "Commercial invoice and packing list alignment",
        "Certificate of Origin coordination",
        "Shipping bill and customs paperwork readiness",
        "Pre-dispatch document checklist verification",
      ],
      wa_text:
        "Hello Asha Infinity Global, I need assistance with Export Documentation.",
      sort_order: 2,
      is_active: true,
    },
    {
      id: 3,
      slug: "import-support",
      title: "Import Support",
      badge: "Imports",
      short_desc:
        "Document review and licensed customs broker coordination for smooth import clearance workflows.",
      included: [
        "Pre-arrival document verification",
        "Estimated duty and landed-cost coordination overview",
        "Working alongside licensed customs clearing partners",
        "Clear milestone updates through cargo release",
      ],
      wa_text:
        "Hello Asha Infinity Global, I would like to enquire about Import Support.",
      sort_order: 3,
      is_active: true,
    },
    {
      id: 4,
      slug: "freight-logistics",
      title: "Freight & Logistics Coordination",
      badge: "Logistics",
      short_desc:
        "Coordinated sea, air, and road transport options aligned with cargo specifications and schedule needs.",
      included: [
        "Sea (FCL/LCL), air, and road freight coordination",
        "Inland movement from Nagpur to port gateways",
        "Clear quotation comparisons prior to booking",
        "Dispatch status updates shared promptly",
      ],
      wa_text:
        "Hello Asha Infinity Global, I need Freight & Logistics Coordination support.",
      sort_order: 4,
      is_active: true,
    },
    {
      id: 5,
      slug: "sourcing-supplier-connection",
      title: "Sourcing & Supplier Connection",
      badge: "Sourcing",
      short_desc:
        "Requirement-led sourcing across Indian agricultural markets, food processors, and industrial suppliers.",
      included: [
        "Supplier discovery matched to buyer specification",
        "Sample request and packing format alignment",
        "Pre-shipment visual quality verification",
        "Transparent buyer-supplier communication",
      ],
      wa_text:
        "Hello Asha Infinity Global, I would like Sourcing & Supplier Connection assistance.",
      sort_order: 5,
      is_active: true,
    },
  ],

  faqs: [
    {
      id: 1,
      question: "Where is Asha Infinity Global based?",
      answer:
        "Our office is located in New Khasala, Nagpur, Maharashtra (Plot no 58 E, Kawtha Road, Harsh Kirana Store, Nagpur - 441001), coordinating trade and supply across India.",
    },
    {
      id: 2,
      question: "Which product categories does Asha Infinity Global supply?",
      answer:
        "We operate across two primary divisions: Agriculture, Food & FMCG (coconut, fresh vegetables, fresh fruits, herbs & spices, rice, pulses, cereals, and FMCG) and Electrical & Infrastructure Supplies (electrical equipment and utility poles).",
    },
    {
      id: 3,
      question: "Can buyers request quotations for multiple items together?",
      answer:
        "Yes. Use Add to Quote on any product or service to build a single multi-item enquiry basket and submit it directly via the quote form.",
    },
    {
      id: 4,
      question: "Which shipping modes and Incoterms can be discussed?",
      answer:
        "We coordinate Sea (FCL/LCL), Air, and Road transport under EXW, FOB, or CIF terms depending on destination port and confirmed cargo requirements.",
    },
    {
      id: 5,
      question: "What export documentation is supported?",
      answer:
        "We coordinate commercial invoices, packing lists, certificates of origin, and destination-required phytosanitary or inspection paperwork.",
    },
    {
      id: 6,
      question: "How can buyers request samples or bulk quotations?",
      answer:
        "Submit your product requirement, quantity, packaging preference, and destination via our Request a Quote form or reach us directly on WhatsApp (+91 7769960473).",
    },
  ],
};
