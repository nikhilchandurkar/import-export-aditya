import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.businessProfile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "Asha Infinity Global",
      tagline: "Connecting India to the world, one shipment at a time.",
      founder: "Aditya Godharu Jumde",
      gstNumber: "27CJFPJ8491N1ZE",
      gstState: "Maharashtra (State Code: 27)",
      phoneDisplay: "+91 7769960473",
      phoneRaw: "917769960473",
      phoneTel: "+917769960473",
      secondaryPhoneDisplay: "+91 7666121956",
      email: "info@ashainfinityglobal.com",
      addressStreet: "Plot no 58 E, Kawtha Road, Harsh Kirana Store, New Khasala",
      addressCity: "Nagpur",
      addressState: "Maharashtra",
      addressPin: "441001",
      addressFull:
        "Plot no 58 E, Kawtha Road, Harsh Kirana Store, New Khasala, Nagpur, Maharashtra 441001, India",
      domain: "https://www.ashainfinityglobal.com",
      instagramHandle: "asha.infinity.global",
      instagramUrl: "https://www.instagram.com/asha.infinity.global",
      linkedinUrl: "https://www.linkedin.com/in/aditya-jumde-46aa7841a/",
      indiamartUrl: "https://www.indiamart.com/company/136577655/",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3719.8385089299536!2d79.13062097526141!3d21.1985732804933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjHCsDExJzU0LjkiTiA3OcKwMDcnNTkuNSJF!5e0!3m2!1sen!2sin!4v1798185360588!5m2!1sen!2sin",
    },
  });

  const products = [
    {
      slug: "coconut",
      name: "Coconut",
      category: "Agro Export",
      shortDescription:
        "Export-grade young/tender coconuts and semi-husked mature coconuts sourced from trusted Indian farms.",
      highlights: [
        "Young / tender coconut & mature semi-husked options",
        "Careful grading, sizing, and export-ready packing",
        "Sea (reefer/FCL) and air freight coordination",
      ],
      imageWebp: "/images/coconuts.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Coconut supply/export. Please share details.",
      sortOrder: 1,
    },
    {
      slug: "fresh-vegetables",
      name: "Fresh Vegetables",
      category: "Fresh Produce",
      shortDescription:
        "Farm-fresh Indian onions, tomatoes, potatoes, and seasonal vegetables sorted and packed for export.",
      highlights: [
        "Fresh seasonal Indian vegetables",
        "Hygienic sorting and ventilated packaging",
        "Timely dispatch via air and sea cargo",
      ],
      imageWebp: "/images/vegetables.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Fresh Vegetables. Please share details.",
      sortOrder: 2,
    },
    {
      slug: "fresh-fruits",
      name: "Fresh Fruits",
      category: "Fresh Produce",
      shortDescription:
        "Quality Indian oranges, mangoes, grapes, and pomegranates sourced with cold-chain and documentation support.",
      highlights: [
        "Seasonal export-grade Indian fruits",
        "Careful handling to preserve freshness",
        "Phytosanitary & export paperwork coordination",
      ],
      imageWebp: "/images/fruits.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Fresh Fruits. Please share details.",
      sortOrder: 3,
    },
    {
      slug: "herbs-spices",
      name: "Herbs & Spices",
      category: "Spices & Herbs",
      shortDescription:
        "Authentic Indian turmeric, cumin, coriander, black pepper, and dried herbs for global food importers.",
      highlights: [
        "Whole & ground Indian spices and herbs",
        "Custom bulk & moisture-safe packing",
        "Certificate of Origin & export compliance support",
      ],
      imageWebp: "/images/spices.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Herbs and Spices. Please share details.",
      sortOrder: 4,
    },
    {
      slug: "rice-varieties",
      name: "Basmati & Non-Basmati Rice",
      category: "Grains & Rice",
      shortDescription:
        "Aged long-grain Basmati and non-Basmati Indian rice varieties sorted and packed for wholesale export.",
      highlights: [
        "Steam, Sella, Golden Sella & raw white rice options",
        "Sortex-cleaned bulk & retail bag packing",
        "20ft / 40ft container freight coordination",
      ],
      imageWebp: "/images/rice.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Rice export. Please share details.",
      sortOrder: 5,
    },
    {
      slug: "pulses-lentils",
      name: "Pulses & Lentils",
      category: "Pulses & Legumes",
      shortDescription:
        "Machine-cleaned chickpeas, red lentils, pigeon peas, and mung beans packed for international markets.",
      highlights: [
        "Uniform graded chickpeas, lentils & beans",
        "25 kg & 50 kg laminated PP / woven sacks",
        "Pre-shipment quality & phytosanitary support",
      ],
      imageWebp: "/images/pulses.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Pulses and Lentils. Please share details.",
      sortOrder: 6,
    },
    {
      slug: "cereals-grains",
      name: "Cereals & Grains",
      category: "Cereals & Feed",
      shortDescription:
        "Export-grade wheat, pearl millet, sorghum, and bulk food grains for milling and feed buyers.",
      highlights: [
        "Cleaned wheat, millet & sorghum supply",
        "50 kg PP bags or jumbo FIBC container loads",
        "FOB & CIF shipment coordination",
      ],
      imageWebp: "/images/cereals.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Cereals and Grains. Please share details.",
      sortOrder: 7,
    },
    {
      slug: "fmcg-products",
      name: "FMCG Products",
      category: "Consumer Goods",
      shortDescription:
        "Fast-moving consumer goods, packaged foods, and daily essentials for wholesale and cross-border trade.",
      highlights: [
        "Packaged food & daily-use FMCG lines",
        "Bulk and container-load consolidation",
        "Export labeling & documentation support",
      ],
      imageWebp: "/images/fmcg.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in FMCG Products. Please share details.",
      sortOrder: 8,
    },
    {
      slug: "electrical-electronic-equipment",
      name: "Electrical & Electronic Equipment",
      category: "Electronics & Infra",
      shortDescription:
        "Switchgear, circuit breakers, transformers, copper cables, and industrial electronic hardware for export.",
      highlights: [
        "Commercial electrical & electronic components",
        "Pre-dispatch testing & export-safe crating",
      ],
      imageWebp: "/images/electronics.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Electrical & Electronic Equipment. Please share details.",
      sortOrder: 9,
    },
    {
      slug: "utility-poles-infrastructure",
      name: "Utility Poles & Infrastructure Supplies",
      category: "Infrastructure",
      shortDescription:
        "Galvanized steel utility poles, mounting hardware, structural components, and commercial project supplies.",
      highlights: [
        "Utility poles, brackets & commercial steel lines",
        "Containerized & breakbulk freight logistics",
      ],
      imageWebp: "/images/infrastructure.webp",
      waText:
        "Hello Asha Infinity Global, I am interested in Utility Poles & Infrastructure Supplies. Please share details.",
      sortOrder: 10,
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  const services = [
    {
      slug: "import-export-consultancy",
      title: "Import-Export Consultancy",
      badge: "Advisory",
      shortDesc:
        "Practical guidance for starting or scaling international trade from Nagpur and central India.",
      included: [
        "Guidance on starting import or export operations",
        "Target market and buyer/supplier research",
        "Country-specific trade compliance overview",
        "Dedicated single point of contact for your trade queries",
      ],
      waText:
        "Hello Asha Infinity Global, I need a quote for Import-Export Consultancy. Please help.",
      sortOrder: 1,
    },
    {
      slug: "export-documentation",
      title: "Export Documentation Support",
      badge: "Documentation",
      shortDesc:
        "Accurate commercial invoices, packing lists, certificates of origin, and shipping bill coordination.",
      included: [
        "Commercial invoice and packing list preparation support",
        "Certificate of Origin coordination",
        "Shipping bill and export paperwork coordination",
        "Country-wise documentation checklist before dispatch",
      ],
      waText:
        "Hello Asha Infinity Global, I need help with Export Documentation Support. Please share details.",
      sortOrder: 2,
    },
    {
      slug: "import-support",
      title: "Import Support",
      badge: "Imports",
      shortDesc:
        "Structured import documentation review, duty estimation support, and customs broker coordination.",
      included: [
        "Pre-arrival import documentation review",
        "Estimated customs duty and landed-cost overview",
        "Coordination with licensed customs brokers",
        "Clear status updates until cargo release",
      ],
      waText:
        "Hello Asha Infinity Global, I need a quote for Import Support. Please help.",
      sortOrder: 3,
    },
    {
      slug: "freight-logistics",
      title: "Freight & Logistics Coordination",
      badge: "Logistics",
      shortDesc:
        "Sea (FCL/LCL), air, and road freight coordination with transparent quotes and milestone updates.",
      included: [
        "Sea, air, and road freight quote comparisons",
        "FCL and LCL container coordination",
        "Inland transport coordination from Nagpur / ICDs",
        "Regular shipment milestone updates",
      ],
      waText:
        "Hello Asha Infinity Global, I need a quote for Freight and Logistics Coordination. Please help.",
      sortOrder: 4,
    },
    {
      slug: "sourcing-supplier-connection",
      title: "Sourcing & Supplier Connection",
      badge: "Sourcing",
      shortDesc:
        "Connecting buyers and verified suppliers with sample coordination and quality check support.",
      included: [
        "Supplier or buyer discovery based on product specs",
        "Sample dispatch and evaluation coordination",
        "Pre-shipment quality check coordination",
        "Structured communication between buyer and seller",
      ],
      waText:
        "Hello Asha Infinity Global, I need a quote for Sourcing and Supplier Connection. Please help.",
      sortOrder: 5,
    },
  ];

  for (const s of services) {
    await prisma.serviceItem.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    });
  }

  const existingFaqCount = await prisma.faqItem.count();
  if (existingFaqCount === 0) {
    await prisma.faqItem.createMany({
      data: [
        {
          question: "Where is Asha Infinity Global located?",
          answer:
            "Our office is in New Khasala, Nagpur, Maharashtra (Plot no 58 E, Kawtha Road, Harsh Kirana Store, Nagpur - 441001). We support businesses across Nagpur, Maharashtra, and India.",
          sortOrder: 1,
        },
        {
          question: "Do you handle both sea and air shipments?",
          answer:
            "Yes. We coordinate sea freight (both FCL and LCL containers), air freight for time-sensitive cargo, and domestic road transport to ports and ICDs.",
          sortOrder: 2,
        },
        {
          question: "Can first-time exporters work with you?",
          answer:
            "Yes. We explain documentation, shipping options, and compliance requirements in plain language and guide you step by step.",
          sortOrder: 3,
        },
        {
          question: "How quickly can I get a quote or response?",
          answer:
            "Message us on WhatsApp at +91 7769960473 or submit the enquiry form on our Contact section. We aim to respond promptly during business hours.",
          sortOrder: 4,
        },
      ],
    });
  }

  console.log("Prisma Postgres seeded cleanly for Asha Infinity Global.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
