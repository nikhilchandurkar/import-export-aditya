import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  Ship,
} from "lucide-react";
import { getBusinessProfile, getProducts } from "@/lib/db";
import { getProductTradeSpec } from "@/lib/productSpecs";
import { Navbar } from "@/components/Navbar";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${product.name} Export & Wholesale Supply`,
    description: `${product.short_description} Exported from Nagpur, India by Asha Infinity Global (GSTIN: 27CJFPJ8491N1ZE).`,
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
  const [business, products] = await Promise.all([
    getBusinessProfile(),
    getProducts(),
  ]);

  const product = products.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  const specs = getProductTradeSpec(product.slug);
  const siblings = products.filter((p) => p.slug !== product.slug).slice(0, 4);
  const baseUrl = business.domain || "https://www.ashainfinityglobal.com";

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: product.category,
    description: product.short_description,
    image: `${baseUrl}${product.image_webp}`,
    brand: {
      "@type": "Brand",
      name: business.name,
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      seller: {
        "@type": "Organization",
        name: business.name,
      },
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
        item: `${baseUrl}/#products`,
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
            faqLd ? [productLd, breadcrumbLd, faqLd] : [productLd, breadcrumbLd]
          ),
        }}
      />

      <Navbar business={business} />

      <main className="flex-1 bg-slate-50">
        {/* Breadcrumb Header */}
        <div className="border-b border-slate-200 bg-white py-4">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-slate-500">
              <Link href="/" className="font-semibold hover:text-[#0b2a4a]">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/#products"
                className="font-semibold hover:text-[#0b2a4a]"
              >
                Products
              </Link>
              <span>/</span>
              <span className="font-bold text-[#0b2a4a]">{product.name}</span>
            </nav>

            <Link
              href="/#products"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0b2a4a] hover:text-[#c83226]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All {products.length} Export Lines</span>
            </Link>
          </div>
        </div>

        {/* Main Hero Spec Split */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Standardized dark-slate gallery container */}
                <div className="relative aspect-[16/11] bg-slate-900 ring-1 ring-inset ring-slate-950/20 lg:col-span-6 lg:aspect-auto lg:min-h-[460px]">
                  <Image
                    src={product.image_webp}
                    alt={`${product.name} — Indian Export Specification`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-md bg-white/95 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0b2a4a] shadow-xs">
                    {product.category}
                  </span>
                  <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-2 text-xs text-white/90">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950/75 px-3 py-1.5 font-mono font-semibold backdrop-blur-xs">
                      {specs.hsChapter}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-3 py-1.5 font-semibold backdrop-blur-xs">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      GSTIN: {business.gst_number}
                    </span>
                  </div>
                </div>

                {/* Spec Table & Buyer CTAs */}
                <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
                  <div>
                    <p className="text-xs font-bold text-[#c83226]">
                      {business.name} · Export Trade Catalog
                    </p>
                    <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-4xl">
                      {product.name}
                    </h1>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {product.short_description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-xs sm:grid-cols-2">
                      <div>
                        <p className="font-semibold text-slate-500">HS Reference</p>
                        <p className="mt-0.5 font-mono font-bold text-[#0b2a4a]">
                          {specs.hsChapter}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-500">Incoterms</p>
                        <p className="mt-0.5 font-bold text-[#0b2a4a]">
                          {specs.incoterms}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-500">Typical Order Lot</p>
                        <p className="mt-0.5 font-semibold text-[#0b2a4a]">
                          {specs.moqReference}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-500">Sourcing Origin</p>
                        <p className="mt-0.5 font-semibold text-[#0b2a4a]">
                          {specs.origin}
                        </p>
                      </div>
                    </div>

                    {specs.varieties.length > 0 && (
                      <div className="mt-5">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#0b2a4a]">
                          Available Formats &amp; Varieties
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {specs.varieties.map((v) => (
                            <span
                              key={v}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0b2a4a]"
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-6 space-y-4">
                      <div>
                        <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0b2a4a]">
                          <CheckCircle2 className="h-4 w-4 text-[#15803d]" />
                          <span>Quality &amp; Export Highlights</span>
                        </h2>
                        <ul className="mt-2 space-y-1.5 text-xs text-slate-700 sm:text-sm">
                          {product.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
                        <div>
                          <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-[#0b2a4a]">
                            <Package className="h-3.5 w-3.5 text-[#c83226]" />
                            <span>Standard Packing</span>
                          </h3>
                          <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                            {specs.packaging.map((pk) => (
                              <li key={pk}>• {pk}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-[#0b2a4a]">
                            <Ship className="h-3.5 w-3.5 text-[#0b2a4a]" />
                            <span>Dispatch Modes</span>
                          </h3>
                          <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                            {specs.containerModes.map((cm) => (
                              <li key={cm}>• {cm}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#0b2a4a]">
                          <FileText className="h-3.5 w-3.5 text-[#c83226]" />
                          Handling &amp; Documentation:
                        </span>{" "}
                        {specs.shelfHandling}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                    <Link
                      href={`/?product=${encodeURIComponent(product.name)}#contact`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0b2a4a] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#133b66] active:scale-[0.98]"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#15803d] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#166534] active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>

                    <a
                      href="/api/company-profile"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-[#0b2a4a] transition hover:bg-slate-50 active:scale-[0.98]"
                    >
                      <Download className="h-4 w-4 text-[#c83226]" />
                      <span>Profile PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product-Specific Buyer FAQs */}
        {specs.faqs.length > 0 && (
          <section className="border-t border-slate-200 bg-slate-50 py-12">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-lg font-extrabold text-[#0b2a4a] sm:text-xl">
                {product.name} — Buyer Questions
              </h2>
              <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
                {specs.faqs.map((faq) => (
                  <details key={faq.question} open className="group p-5">
                    <summary className="cursor-pointer list-none text-sm font-bold text-[#0b2a4a]">
                      {faq.question}
                    </summary>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Other Export Categories */}
        {siblings.length > 0 && (
          <section className="border-t border-slate-200 bg-white py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#0b2a4a] sm:text-xl">
                  Explore More Export Products
                </h2>
                <Link
                  href="/#products"
                  className="text-xs font-bold text-[#c83226] hover:underline"
                >
                  View Full Catalog →
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {siblings.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition hover:-translate-y-0.5 hover:border-[#0b2a4a]/40 hover:bg-white hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                      <Image
                        src={item.image_webp}
                        alt={item.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#c83226]">
                        {item.category}
                      </span>
                      <p className="mt-0.5 text-sm font-extrabold text-[#0b2a4a]">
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

      <footer className="border-t border-slate-800 bg-[#0b2a4a] py-8 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            <span>
              <strong className="text-white">{business.name}</strong> ·{" "}
              {business.address_full}
            </span>
          </div>
          <p className="font-mono text-amber-300">
            GSTIN: {business.gst_number}
          </p>
        </div>
      </footer>
    </>
  );
}
