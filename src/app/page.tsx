import { getTradeOverview } from "@/lib/db";
import { siteConfig } from "@/config/site.config";
import { TradePortalClient } from "@/components/TradePortalClient";

export default function HomePage() {
  const data = getTradeOverview();
  const { business, products, services, faqs } = data;
  const baseUrl = business.domain || "https://www.ashainfinityglobal.com";

  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    url: baseUrl,
    logo: `${baseUrl}/images/logo.webp`,
    description: business.tagline,
    foundingDate: siteConfig.business.founding_month,
    founder: {
      "@type": "Person",
      name: business.founder,
    },
    taxID: business.gst_number,
    email: business.email,
    telephone: business.phone_tel,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.secondary_phone_display || business.phone_tel,
      email: siteConfig.business.direct_email,
      contactType: "sales",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Hindi"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address_street,
      addressLocality: business.address_city,
      addressRegion: business.address_state,
      postalCode: business.address_pin,
      addressCountry: "IN",
    },
    sameAs: [
      business.instagram_url,
      business.linkedin_url,
      business.indiamart_url,
    ].filter(Boolean),
  };

  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    image: `${baseUrl}/images/og-cover.jpg`,
    url: baseUrl,
    telephone: business.secondary_phone_display || business.phone_tel,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address_street,
      addressLocality: business.address_city,
      addressRegion: business.address_state,
      postalCode: business.address_pin,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 21.198573,
      longitude: 79.130621,
    },
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: business.name,
    url: baseUrl,
  };

  const catalogLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${business.name} Export Product Portfolio`,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        category: product.category,
        description: product.short_description,
        url: `${baseUrl}/products/${product.slug}`,
        image: `${baseUrl}${product.image_webp}`,
      },
    })),
  };

  const servicesLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${business.name} Export & Logistics Services`,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        serviceType: service.badge,
        description: service.short_desc,
        provider: {
          "@type": "Organization",
          name: business.name,
        },
      },
    })),
  };

  const schemas: Record<string, unknown>[] = [
    organizationLd,
    localBusinessLd,
    websiteLd,
    catalogLd,
    servicesLd,
  ];

  if (faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemas),
        }}
      />
      <TradePortalClient data={data} />
    </>
  );
}
