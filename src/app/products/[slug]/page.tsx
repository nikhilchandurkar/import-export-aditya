import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Package,
  Ship,
} from "lucide-react";
import { getBusinessProfile, getProductBySlug, getProducts } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { ProductAddQuoteButton } from "@/components/ProductAddQuoteButton";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${product.name} Export & Wholesale Supply`,
    description: `${product.short_description} Supplied from India by ${getBusinessProfile().name}.`,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Asha Infinity Global`,
      description: product.short_description,
      url: `https://www.ashainfinityglobal.com/products/${product.slug}`,
      images: [
        {
          url: product.image_webp,
          width: 960,
          height: 600,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const business = getBusinessProfile();
  const products = getProducts();
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const specs = product.specs;
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const baseUrl = business.domain || "https://www.ashainfinityglobal.com";

  const supplyServiceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${product.name} Export & Bulk Supply`,
    serviceType: product.category,
    description: product.short_description,
    image: `${baseUrl}${product.image_webp}`,
    areaServed: "Worldwide",
    provider: {
      "@type": "Organization",
      name: business.name,
      url: baseUrl,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${baseUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${baseUrl}/products/${product.slug}`,
      },
    ],
  };

  const faqLd =
    specs.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: specs.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const waHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    product.wa_text
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqLd
              ? [supplyServiceLd, breadcrumbLd, faqLd]
              : [supplyServiceLd, breadcrumbLd]
          ),
        }}
      />

      <Navbar business={business} />

      <main className="flex-1 bg-white">
        {/* Breadcrumb Header */}
        <div className="border-b border-[#E1E6EA] bg-[#F7F8F8] py-4">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[#586675]"
            >
              <Link href="/" prefetch={false} className="hover:text-[#081E32]">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/products"
                prefetch={false}
                className="hover:text-[#081E32]"
              >
                Products
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#081E32]">{product.name}</span>
            </nav>

            <Link
              href="/products"
              prefetch={false}
              className="inline-flex items-center gap-1.5 font-semibold text-[#081E32] hover:text-[#163B56]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Full Catalogue</span>
            </Link>
          </div>
        </div>

        {/* Product Architectural Split */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg border border-[#E1E6EA] bg-[#081E32]/5">
                  <Image
                    src={product.image_webp}
                    alt={`${product.name} — ${business.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                  {product.category}
                </p>
                <h1 className="heading-section mt-2 text-[#081E32]">
                  {product.name}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#586675]">
                  {product.short_description}
                </p>

                {/* Structured Trade Overview Table (Factual Fields Only) */}
                <div className="mt-7 overflow-hidden rounded-md border border-[#E1E6EA]">
                  <table className="w-full text-left text-sm">
                    <tbody className="divide-y divide-[#E1E6EA]">
                      <tr className="bg-[#F7F8F8]">
                        <th className="w-36 px-4 py-3 text-xs font-semibold text-[#081E32] sm:w-44">
                          Origin
                        </th>
                        <td className="px-4 py-3 text-xs text-[#17232D] sm:text-sm">
                          {specs.origin}
                        </td>
                      </tr>
                      <tr>
                        <th className="px-4 py-3 text-xs font-semibold text-[#081E32]">
                          Trade Terms Discussed
                        </th>
                        <td className="px-4 py-3 text-xs text-[#17232D] sm:text-sm">
                          {specs.incoterms}
                        </td>
                      </tr>
                      <tr className="bg-[#F7F8F8]">
                        <th className="px-4 py-3 text-xs font-semibold text-[#081E32]">
                          Handling &amp; Transit
                        </th>
                        <td className="px-4 py-3 text-xs text-[#586675] sm:text-sm">
                          {specs.handlingNote}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Available Formats & Highlights */}
                {specs.varieties.length > 0 && (
                  <div className="mt-6">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-[#081E32]">
                      Available Varieties &amp; Formats
                    </h2>
                    <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {specs.varieties.map((v) => (
                        <li
                          key={v}
                          className="flex items-start gap-2 text-xs text-[#17232D] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E1E6EA] pt-6 sm:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#081E32]">
                      <Package className="h-4 w-4 text-[#B8924A]" />
                      <span>Packaging Options</span>
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#586675] sm:text-sm">
                      {specs.packaging.map((pk) => (
                        <li key={pk}>• {pk}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#081E32]">
                      <Ship className="h-4 w-4 text-[#163B56]" />
                      <span>Dispatch Options</span>
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#586675] sm:text-sm">
                      {specs.shippingModes.map((cm) => (
                        <li key={cm}>• {cm}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E1E6EA] pt-6">
                  <ProductAddQuoteButton
                    productName={product.name}
                    productSlug={product.slug}
                  />

                  <Link
                    href={`/?product=${encodeURIComponent(product.name)}#contact`}
                    prefetch={false}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-[#081E32] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4 text-[#B8924A]" />
                  </Link>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded bg-[#15803d] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Buyer Questions */}
        {specs.faqs.length > 0 && (
          <section className="border-t border-[#E1E6EA] bg-[#F7F8F8] py-14">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-xl font-semibold text-[#081E32]">
                {product.name} — Common Enquiries
              </h2>
              <div className="mt-5 divide-y divide-[#E1E6EA] rounded-lg border border-[#E1E6EA] bg-white">
                {specs.faqs.map((faq) => (
                  <details key={faq.question} open className="p-5">
                    <summary className="cursor-pointer list-none font-heading text-sm font-semibold text-[#081E32]">
                      {faq.question}
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-[#586675]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section className="border-t border-[#E1E6EA] bg-white py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xl font-semibold text-[#081E32]">
                  Related Categories
                </h2>
                <Link
                  href="/products"
                  prefetch={false}
                  className="text-xs font-semibold text-[#081E32] hover:text-[#B8924A]"
                >
                  All Products →
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}`}
                    prefetch={false}
                    className="group overflow-hidden rounded-lg border border-[#E1E6EA] bg-white transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081E32]/5">
                      <Image
                        src={item.image_webp}
                        alt={item.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#586675]">
                        {item.category}
                      </p>
                      <p className="mt-1 font-heading text-base font-semibold text-[#081E32]">
                        {item.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-white/10 bg-[#081E32] py-8 text-xs text-slate-300">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#B8924A]" />
            <span>
              <strong className="text-white">{business.name}</strong> ·{" "}
              {business.address_full}
            </span>
          </div>
          <p className="font-mono text-[#B8924A]">
            GSTIN: {business.gst_number}
          </p>
        </div>
      </footer>
    </>
  );
}
