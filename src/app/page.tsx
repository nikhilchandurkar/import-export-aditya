import { getTradeOverview } from "@/lib/db";
import { TradePortalClient } from "@/components/TradePortalClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getTradeOverview();
  const { business, products, faqs } = data;
  const baseUrl = business.domain || "https://www.ashainfinityglobal.com";

  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    url: baseUrl,
    logo: `${baseUrl}/images/logo.webp`,
    description: business.tagline,
    founder: {
      "@type": "Person",
      name: business.founder,
    },
    taxID: business.gst_number,
    email: business.email,
    telephone: business.phone_tel,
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
        image: `${baseUrl}${product.image_webp}`,
      },
    })),
  };

  const faqLd =
    faqs.length > 0
      ? {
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
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqLd ? [organizationLd, catalogLd, faqLd] : [organizationLd, catalogLd]
          ),
        }}
      />
      <TradePortalClient data={data} />
    </>
  );
}
