"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  FileText,
  MessageCircle,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { trackEvent } from "@/lib/analytics";
import type { TradeOverviewPayload } from "@/types/trade";
import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CommodityCarousel } from "@/components/CommodityCarousel";
import { TradeOperationsStrip } from "@/components/TradeOperationsStrip";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { QuoteSection } from "@/components/QuoteSection";
import { BrandVeil } from "@/components/BrandVeil";
import { Reveal } from "@/components/Reveal";

interface TradePortalClientProps {
  data: TradeOverviewPayload;
}

const BASKET_STORAGE_KEY = "aig_quote_basket";

export function TradePortalClient({ data }: TradePortalClientProps) {
  const { business, products, services, faqs } = data;
  const { features } = siteConfig;
  const [selectedCommodity, setSelectedCommodity] = useState<string>(
    products[0]?.name || services[0]?.title || "Coconut"
  );
  const [selectedBasket, setSelectedBasket] = useState<string[]>([]);
  const [selectedPort, setSelectedPort] = useState<string>("");
  const [scrollPct, setScrollPct] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [profileModalOpen, setProfileModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramProduct = params.get("product");
    let initialBasket: string[] = [];

    try {
      const saved = window.sessionStorage.getItem(BASKET_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          initialBasket = parsed.filter((x): x is string => typeof x === "string");
        }
      }
    } catch {
      // sessionStorage unavailable
    }

    if (paramProduct && !initialBasket.includes(paramProduct)) {
      initialBasket.push(paramProduct);
    }

    const rafId = window.requestAnimationFrame(() => {
      if (paramProduct) setSelectedCommodity(paramProduct);
      if (initialBasket.length > 0) setSelectedBasket(initialBasket);
    });

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight <= 0
          ? 0
          : Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollPct(pct);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileModalOpen(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const persistBasket = (next: string[]) => {
    setSelectedBasket(next);
    try {
      window.sessionStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // sessionStorage unavailable
    }
  };

  const toggleBasketItem = (name: string) => {
    const next = selectedBasket.includes(name)
      ? selectedBasket.filter((item) => item !== name)
      : [...selectedBasket, name];
    persistBasket(next);
    setSelectedCommodity(name);
  };

  const handleRequestQuote = (itemName: string, portName?: string) => {
    setSelectedCommodity(itemName);
    if (portName) setSelectedPort(portName);
    const target = document.getElementById("contact");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const waGeneralHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I would like to discuss product sourcing or export requirements."
  )}`;

  return (
    <>
      <BrandVeil />
      <Navbar
        business={business}
        basketCount={features.enableQuoteBasket ? selectedBasket.length : 0}
      />

      <main className="flex-1">
        {/* 1. Photographic Corporate Hero */}
        <HeroCarousel />

        {/* 2. Two Editorial Business Divisions */}
        <section id="divisions" className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                  Business Divisions
                </p>
                <h2 className="heading-section mt-2 text-[#081E32]">
                  Two Focused Trade Verticals
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#586675]">
                  Structured sourcing and export coordination from India across
                  essential agricultural commodities and commercial electrical
                  infrastructure lines.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <Reveal delayMs={60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E1E6EA] bg-white transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(8,30,50,0.08)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081E32]/5">
                    <Image
                      src="/images/farm-harvest.webp"
                      alt="Indian agricultural produce including coconuts, grains, spices, fresh fruits and vegetables"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                    <div>
                      <div className="h-[2px] w-10 bg-[#B8924A] transition-all duration-300 group-hover:w-16" />
                      <h3 className="heading-sub mt-4 text-[#081E32]">
                        Agriculture, Food &amp; FMCG
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#586675] sm:text-base">
                        Sourcing and export coordination for semi-husked and tender
                        coconuts, fresh vegetables, seasonal fruits, whole and
                        ground spices, Basmati and non-Basmati rice, pulses,
                        grains, and packaged FMCG goods.
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#E1E6EA] pt-5">
                      <Link
                        href="/products?division=agri"
                        prefetch={false}
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#081E32] hover:text-[#163B56]"
                      >
                        <span>Explore Agriculture &amp; Food</span>
                        <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform duration-200 group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>

              <Reveal delayMs={130}>
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E1E6EA] bg-white transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(8,30,50,0.08)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081E32]/5">
                    <Image
                      src="/images/electronics.webp"
                      alt="Electrical equipment, switchgear, cables and commercial hardware for infrastructure supply"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                    <div>
                      <div className="h-[2px] w-10 bg-[#B8924A] transition-all duration-300 group-hover:w-16" />
                      <h3 className="heading-sub mt-4 text-[#081E32]">
                        Electrical &amp; Infrastructure Supplies
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#586675] sm:text-base">
                        Requirement-based supply of commercial electrical
                        components, switchgear, cables, steel utility poles, and
                        associated structural hardware prepared for container or
                        project dispatch.
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#E1E6EA] pt-5">
                      <Link
                        href="/products?division=infra"
                        prefetch={false}
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#081E32] hover:text-[#163B56]"
                      >
                        <span>Explore Electrical &amp; Infrastructure</span>
                        <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform duration-200 group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. Featured Product Catalogue */}
        <CommodityCarousel
          products={products}
          phoneRaw={business.phone_raw}
          selectedBasket={selectedBasket}
          onToggleBasket={toggleBasketItem}
          onRequestQuote={(name) => handleRequestQuote(name)}
          enableSearch={features.enableProductSearch}
          enableQuoteBasket={features.enableQuoteBasket}
          featuredMode
        />

        {/* 4. Concise Editorial Company Introduction */}
        <section id="about" className="border-t border-[#E1E6EA] bg-white py-20 lg:py-28">
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <Reveal className="lg:col-span-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                  Company Profile
                </p>
                <h2 className="heading-section mt-2 text-[#081E32]">
                  {business.name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#586675]">
                  Based in Nagpur, Maharashtra, {business.name} operates as an
                  Indian import-export enterprise focused on direct supplier
                  coordination, clear export documentation, and dependable
                  communication across international trade requirements.
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-y-5 gap-x-8 border-y border-[#E1E6EA] py-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#586675]">
                      Proprietor
                    </dt>
                    <dd className="mt-1 font-medium text-[#081E32]">
                      {business.founder}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#586675]">
                      GSTIN
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#081E32]">
                      {business.gst_number}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#586675]">
                      Registered Office Address
                    </dt>
                    <dd className="mt-1 text-sm text-[#17232D]">
                      {business.address_full}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#586675]">
                      Direct Telephone
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#081E32]">
                      {business.phone_display} · {business.secondary_phone_display}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#586675]">
                      Corporate Email
                    </dt>
                    <dd className="mt-1 text-sm text-[#081E32]">
                      {business.email}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setProfileModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded bg-[#081E32] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                  >
                    <FileText className="h-4 w-4 text-[#B8924A]" />
                    <span>Company Profile Sheet</span>
                  </button>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#081E32] hover:text-[#163B56]"
                  >
                    <span>Speak With Our Office</span>
                    <ArrowRight className="h-4 w-4 text-[#B8924A]" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={90} className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-[#E1E6EA] bg-[#F7F8F8]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/about-trade.webp"
                    alt="Export-packed jute sacks, bulk FIBC bags, and commercial cartons coordinated for international trade"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-[#E1E6EA] bg-white px-6 py-4">
                  <p className="font-heading text-sm font-semibold text-[#081E32]">
                    {business.name} — {business.address_city}
                  </p>
                  <p className="mt-0.5 text-xs text-[#586675]">
                    {business.address_full}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Interactive Export Process */}
        {features.enableExportProcess && (
          <Reveal>
            <TradeOperationsStrip
              onSelectCorridor={(commodityName, portName) =>
                handleRequestQuote(commodityName, portName)
              }
            />
          </Reveal>
        )}

        {/* 6. Split-Screen Interactive Services Showcase */}
        <Reveal>
          <ServicesShowcase
            services={services}
            phoneRaw={business.phone_raw}
            selectedBasket={selectedBasket}
            enableQuoteBasket={features.enableQuoteBasket}
            onToggleBasket={toggleBasketItem}
            onRequestQuote={(name) => handleRequestQuote(name)}
          />
        </Reveal>

        {/* 6b. High-Contrast Editorial Navy Callout Band */}
        <section className="bg-[#081E32] py-16 text-white sm:py-20">
          <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                Direct Trade Coordination
              </p>
              <h2 className="heading-section mt-2 text-white">
                Planning an Import or Export Requirement?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Share your product selection, desired packaging format, and
                destination details directly with our Nagpur office for a clear
                commercial quotation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded bg-[#B8924A] px-6 py-3.5 text-sm font-semibold text-[#081E32] transition hover:bg-[#cca55c] active:scale-[0.98]"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={waGeneralHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-white/40 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#15803d] hover:border-[#15803d] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </section>

        {/* 7. Relevant Buyer Questions */}
        {faqs.length > 0 && (
          <section className="border-t border-[#E1E6EA] bg-[#F7F8F8] py-20 lg:py-24">
            <Reveal>
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                    Information
                  </p>
                  <h2 className="heading-section mt-2 text-[#081E32]">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="mt-10 divide-y divide-[#E1E6EA] border-y border-[#E1E6EA]">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.id} className="py-5">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenFaqIdx((curr) => (curr === idx ? -1 : idx))
                          }
                          className="flex w-full items-center justify-between gap-4 text-left font-heading text-base font-semibold text-[#081E32]"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#586675] transition-transform duration-250 ${
                              isOpen ? "rotate-180 text-[#081E32]" : ""
                            }`}
                          />
                        </button>
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="pt-3 text-sm leading-relaxed text-[#586675]">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </section>
        )}

        {/* 8. Two-Column Contact & Request a Quote */}
        {features.enableInquiryForm && (
          <QuoteSection
            business={business}
            products={products}
            services={services}
            commodity={selectedCommodity}
            onCommodityChange={setSelectedCommodity}
            destinationPort={selectedPort}
            onDestinationPortChange={setSelectedPort}
            basket={selectedBasket}
            onRemoveBasketItem={(item) =>
              persistBasket(selectedBasket.filter((x) => x !== item))
            }
            onClearBasket={() => persistBasket([])}
          />
        )}
      </main>

      {/* 9. Clean Corporate Footer */}
      <footer className="bg-[#081E32] py-14 text-xs text-slate-300">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo.webp"
                  alt={`${business.name} logo`}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full border border-[#B8924A]/60 object-cover"
                />
                <div>
                  <p className="font-heading text-sm font-semibold text-white">
                    {business.name}
                  </p>
                  <p className="text-[11px] text-[#B8924A]">
                    {business.address_city}, {business.address_state}, India
                  </p>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-slate-300">
                {business.tagline}
              </p>
              <p className="mt-3 font-mono text-xs font-semibold text-white">
                GSTIN: {business.gst_number}
              </p>
            </div>

            <div>
              <p className="font-heading text-sm font-semibold text-white">
                Product Lines
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/products"
                    prefetch={false}
                    className="font-semibold text-[#B8924A] hover:underline"
                  >
                    Full Catalogue
                  </Link>
                </li>
                {products.slice(0, 5).map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      prefetch={false}
                      className="transition-colors hover:text-white"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-heading text-sm font-semibold text-white">
                Company &amp; Trade
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/logistics"
                    prefetch={false}
                    className="transition-colors hover:text-white"
                  >
                    Logistics &amp; Freight Guide
                  </Link>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-white">
                    Import-Export Services
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-white">
                    Company Profile
                  </a>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    prefetch={false}
                    className="transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    prefetch={false}
                    className="transition-colors hover:text-white"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-heading text-sm font-semibold text-white">
                Nagpur Office
              </p>
              <ul className="mt-3 space-y-2">
                <li className="leading-relaxed">{business.address_full}</li>
                <li>
                  <a href={`tel:${business.phone_tel}`} className="hover:text-white">
                    {business.phone_display}
                  </a>
                  {business.secondary_phone_display && (
                    <>
                      {" · "}
                      <a
                        href={`tel:${business.secondary_phone_display.replace(/\s+/g, "")}`}
                        className="hover:text-white"
                      >
                        {business.secondary_phone_display}
                      </a>
                    </>
                  )}
                </li>
                <li>
                  <a href={`mailto:${business.email}`} className="hover:text-white">
                    {business.email}
                  </a>
                </li>
                <li className="flex flex-wrap gap-4 pt-2">
                  <a
                    href={business.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B8924A] hover:text-white"
                  >
                    Instagram
                  </a>
                  <a
                    href={business.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B8924A] hover:text-white"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={business.indiamart_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B8924A] hover:text-white"
                  >
                    IndiaMART
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {business.name}. All rights reserved.
            </p>
            <p>Proprietor: {business.founder}</p>
          </div>
        </div>
      </footer>

      {/* Printable Company Profile Modal */}
      {profileModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-sheet-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081E32]/70 p-4 backdrop-blur-xs"
          onClick={() => setProfileModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-reveal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E1E6EA] bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close company profile sheet"
              onClick={() => setProfileModalOpen(false)}
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded border border-[#E1E6EA] text-[#081E32] hover:bg-[#F7F8F8]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="border-b border-[#E1E6EA] pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B8924A]">
                Corporate Profile
              </p>
              <h3
                id="profile-sheet-heading"
                className="mt-1 font-heading text-2xl font-semibold text-[#081E32]"
              >
                {business.name}
              </h3>
              <p className="mt-1.5 text-sm text-[#586675]">{business.tagline}</p>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 rounded-md border border-[#E1E6EA] bg-[#F7F8F8] p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-[#586675]">Proprietor</dt>
                <dd className="mt-0.5 font-medium text-[#081E32]">
                  {business.founder}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#586675]">GSTIN</dt>
                <dd className="mt-0.5 font-mono font-semibold text-[#081E32]">
                  {business.gst_number}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#586675]">Telephone</dt>
                <dd className="mt-0.5 text-[#081E32]">
                  {business.phone_display} / {business.secondary_phone_display}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#586675]">Email</dt>
                <dd className="mt-0.5 text-[#081E32]">{business.email}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-semibold text-[#586675]">Office Address</dt>
                <dd className="mt-0.5 text-[#081E32]">{business.address_full}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#081E32]">
                Supplied Categories ({products.length})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {products.map((p) => (
                  <span
                    key={p.slug}
                    className="rounded border border-[#E1E6EA] bg-white px-2.5 py-1 text-xs font-medium text-[#17232D]"
                  >
                    {p.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#E1E6EA] pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded bg-[#081E32] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#163B56]"
              >
                Print / Save as PDF
              </button>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="rounded border border-[#E1E6EA] bg-white px-4 py-2.5 text-xs font-semibold text-[#17232D] hover:border-[#081E32]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Single Unobtrusive Floating Action Group with Scroll Progress Ring */}
      {features.enableWhatsAppFab && (
        <div className="fixed bottom-5 right-5 z-30 flex flex-col items-center gap-2.5">
          {scrollPct > 12 && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#081E32] shadow-md transition hover:-translate-y-0.5 hover:bg-[#F7F8F8] active:scale-95"
            >
              <svg
                viewBox="0 0 36 36"
                className="pointer-events-none absolute inset-0 h-10 w-10 -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="#E1E6EA"
                  strokeWidth="2"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="#B8924A"
                  strokeWidth="2"
                  strokeDasharray={100.53}
                  strokeDashoffset={100.53 - (100.53 * scrollPct) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="relative h-4 w-4" />
            </button>
          )}
          <a
            href={waGeneralHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "floating_button" })
            }
            aria-label="Contact Asha Infinity Global on WhatsApp"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#15803d] text-white shadow-lg transition hover:scale-105 hover:bg-[#166534] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803d]/50"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>
      )}
    </>
  );
}
