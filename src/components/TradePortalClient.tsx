"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  ExternalLink,
  FileCheck2,
  FileText,
  Handshake,
  Leaf,
  MessageCircle,
  PackageOpen,
  Phone,
  Plus,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { trackEvent } from "@/lib/analytics";
import type { TradeOverviewPayload } from "@/types/trade";
import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CommodityCarousel } from "@/components/CommodityCarousel";
import { TradeOperationsStrip } from "@/components/TradeOperationsStrip";
import { QuoteSection } from "@/components/QuoteSection";
import { InitialLoader } from "@/components/InitialLoader";
import { Reveal } from "@/components/Reveal";

interface TradePortalClientProps {
  data: TradeOverviewPayload;
}

const SERVICE_ICONS = [Compass, FileCheck2, PackageOpen, Truck, CheckCircle2];

export function TradePortalClient({ data }: TradePortalClientProps) {
  const { business, products, services, faqs } = data;
  const { features } = siteConfig;
  const [selectedCommodity, setSelectedCommodity] = useState<string>(
    products[0]?.name || services[0]?.title || "Coconut"
  );
  const [selectedBasket, setSelectedBasket] = useState<string[]>([]);
  const [selectedPort, setSelectedPort] = useState<string>("");
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [waWidgetOpen, setWaWidgetOpen] = useState<boolean>(false);
  const [profileModalOpen, setProfileModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramProduct = params.get("product");
    const rafId = window.requestAnimationFrame(() => {
      if (paramProduct) {
        setSelectedCommodity(paramProduct);
        setSelectedBasket((prev) =>
          prev.includes(paramProduct) ? prev : [...prev, paramProduct]
        );
      }
    });

    const onScroll = () => {
      setShowScrollTop(window.scrollY > 480);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProfileModalOpen(false);
        setWaWidgetOpen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const toggleBasketItem = (name: string) => {
    setSelectedBasket((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
    setSelectedCommodity(name);
  };

  const handleRequestQuote = (itemName: string, portName?: string) => {
    setSelectedCommodity(itemName);
    if (portName) setSelectedPort(portName);
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const waGeneralHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I would like to discuss an import/export enquiry."
  )}`;

  return (
    <>
      {features.enableInitialLoader && <InitialLoader />}
      <Navbar
        business={business}
        basketCount={features.enableQuoteBasket ? selectedBasket.length : 0}
      />

      <main className="flex-1">
        <HeroCarousel business={business} />

        {/* Core Trade Divisions & Verified Capabilities */}
        <section className="border-b border-slate-200 bg-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="group flex items-start gap-4 rounded-xl border border-slate-200 border-l-4 border-l-[#c83226] bg-[#f5f7fa] p-6 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#081F35] text-white transition group-hover:scale-105">
                  <Leaf className="h-5 w-5 text-emerald-300" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#c83226]">
                    Division 01
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-[#081F35]">
                    Agricultural Export &amp; Import
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Coconut, fresh fruits, vegetables, rice, pulses, grains,
                    spices &amp; packaged FMCG produce sourced directly from Indian
                    farming belts.
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 rounded-xl border border-slate-200 border-l-4 border-l-[#17466B] bg-[#f5f7fa] p-6 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#081F35] text-white transition group-hover:scale-105">
                  <Cpu className="h-5 w-5 text-[#C6A15B]" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#17466B]">
                    Division 02
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-[#081F35]">
                    Electronics &amp; Infrastructure Supplies
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Electronic products, electrical equipment, galvanized utility
                    poles &amp; commercial industrial hardware with HS-classified
                    dispatch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Discovery Grid with Quick View & Multi-Product Quote Basket */}
        <CommodityCarousel
          products={products}
          phoneRaw={business.phone_raw}
          selectedBasket={selectedBasket}
          onToggleBasket={toggleBasketItem}
          onRequestQuote={(name) => handleRequestQuote(name)}
          enableSearch={features.enableProductSearch}
          enableQuoteBasket={features.enableQuoteBasket}
        />

        {/* SVG Animated India Network + 6-Step Export Process + Container Selector */}
        {features.enableExportProcess && (
          <Reveal>
            <TradeOperationsStrip
              onSelectCorridor={(commodityName, portName) =>
                handleRequestQuote(commodityName, portName)
              }
            />
          </Reveal>
        )}

        {/* Why Importers Work With Asha Infinity Global */}
        {features.enableWhyChooseUs && (
          <section className="border-t border-slate-200 bg-[#f5f7fa] py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c83226]">
                    Operational Standards
                  </p>
                  <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#081F35] sm:text-4xl">
                    Why Buyers Source With Us
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Transparent execution from Central India — direct supplier
                    coordination, verified paperwork, and responsive desk support.
                  </p>
                </div>
              </Reveal>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    title: "Indian Sourcing Network",
                    desc: "Procurement across Nagpur and regional agricultural, food, electrical, and steel hubs.",
                    icon: Compass,
                  },
                  {
                    title: "Pre-Dispatch Quality Checks",
                    desc: "Physical sorting verification and packing photos shared prior to container loading.",
                    icon: ShieldCheck,
                  },
                  {
                    title: "Structured Export Paperwork",
                    desc: "Commercial invoices, packing lists, certificates of origin, and phytosanitary coordination.",
                    icon: FileCheck2,
                  },
                  {
                    title: "Direct Trade Desk",
                    desc: "Consistent communication directly with Aditya Jumde via WhatsApp, phone, and email.",
                    icon: Handshake,
                  },
                ].map((reason, idx) => {
                  const Icon = reason.icon;
                  return (
                    <Reveal key={reason.title} delayMs={idx * 70}>
                      <div className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-[#17466B]/40 hover:shadow-md">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#081F35] text-[#C6A15B] transition duration-300 group-hover:bg-[#17466B]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="mt-4 text-base font-extrabold text-[#081F35]">
                          {reason.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {reason.desc}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Core Import-Export & Logistics Services */}
        <section
          id="services"
          className="border-t border-slate-200 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c83226]">
                  Trade Support
                </p>
                <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#081F35] sm:text-4xl">
                  Import-Export &amp; Logistics Services
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Practical trade coordination covering Indian supplier
                  verification, export paperwork, cargo packing, and
                  international freight.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                const inBasket = selectedBasket.includes(service.title);
                return (
                  <Reveal key={service.slug} delayMs={(idx % 3) * 75}>
                    <article
                      className={`group flex h-full flex-col rounded-xl border bg-[#f5f7fa] p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg ${
                        inBasket
                          ? "border-[#081F35] bg-white ring-2 ring-[#C6A15B]/50"
                          : "border-slate-200 hover:border-[#17466B]/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#081F35] text-[#C6A15B] transition duration-300 group-hover:scale-105 group-hover:bg-[#17466B]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#081F35]">
                          {service.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-extrabold text-[#081F35]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {service.short_desc}
                      </p>

                      <ul className="mt-4 flex-1 space-y-2 border-t border-slate-200/80 pt-4 text-xs text-slate-700">
                        {service.included.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            features.enableQuoteBasket
                              ? toggleBasketItem(service.title)
                              : handleRequestQuote(service.title)
                          }
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 text-xs font-bold transition active:scale-[0.98] ${
                            inBasket && features.enableQuoteBasket
                              ? "bg-[#081F35] text-white"
                              : "border border-slate-300 bg-white text-[#081F35] hover:border-[#081F35] hover:bg-[#081F35] hover:text-white"
                          }`}
                        >
                          {inBasket && features.enableQuoteBasket ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#C6A15B]" />
                              <span>In Quote Basket</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>
                                {features.enableQuoteBasket
                                  ? "Add to Quote"
                                  : "Request Quote"}
                              </span>
                            </>
                          )}
                        </button>

                        <a
                          href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
                            service.wa_text
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-[#15803d] transition hover:bg-[#15803d] hover:text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Editorial About & Verified Business Credentials */}
        <section
          id="about"
          className="border-t border-slate-200 bg-[#f5f7fa] py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c83226]">
                Corporate Profile
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#081F35] sm:text-4xl">
                Built for Transparent Cross-Border Trade
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Headquartered in {business.address_city}, {business.address_state},{" "}
                <strong className="text-[#081F35]">{business.name}</strong> works
                with Indian growers, mills, manufacturers, and global importers
                on product sourcing, export compliance, and freight movement.
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
                  <p className="font-extrabold text-[#081F35]">
                    Registered Business Credentials
                  </p>
                  <button
                    type="button"
                    onClick={() => setProfileModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#f5f7fa] px-3 py-1.5 text-xs font-bold text-[#081F35] transition hover:bg-[#081F35] hover:text-white"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#c83226]" />
                    <span>Company Profile Sheet</span>
                  </button>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-[#081F35]">Trade Name</dt>
                    <dd className="mt-0.5">{business.name}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#081F35]">Proprietor</dt>
                    <dd className="mt-0.5">{business.founder}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#081F35]">GSTIN Printed</dt>
                    <dd className="mt-0.5 font-mono font-bold text-[#081F35]">
                      {business.gst_number}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#081F35]">Direct Phone</dt>
                    <dd className="mt-0.5 font-bold text-[#081F35]">
                      {business.secondary_phone_display || business.phone_display}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#081F35]">Instagram</dt>
                    <dd className="mt-0.5">
                      <a
                        href={business.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#c83226] hover:underline"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        >
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                        <span>@{business.instagram_handle}</span>
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#081F35]">Location Pin</dt>
                    <dd className="mt-0.5">
                      <a
                        href={siteConfig.business.google_maps_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#17466B] hover:text-[#c83226] hover:underline"
                      >
                        <span>Open Google Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#081F35]">Verified Domain</dt>
                    <dd className="mt-0.5 font-mono text-[11px] font-semibold text-[#081F35]">
                      ashainfinityglobal.com · DNSSEC Signed
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#081F35]">Direct Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${siteConfig.business.direct_email}`}
                        className="font-medium text-slate-700 hover:text-[#c83226] hover:underline"
                      >
                        {siteConfig.business.direct_email}
                      </a>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-bold text-[#081F35]">
                      Registered Address
                    </dt>
                    <dd className="mt-0.5">
                      {business.address_full} (Naka No. 2, Kamptee Road corridor)
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-[#17466B]/40 hover:shadow-xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <Image
                    src="/images/office-signboard.webp"
                    alt={`${business.name} office signboard at ${business.address_city}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081F35]/55 via-transparent to-transparent transition duration-300 group-hover:from-[#081F35]/35" />
                </div>
                <div className="border-t border-slate-100 p-5">
                  <p className="text-sm font-extrabold text-[#081F35] transition group-hover:text-[#c83226]">
                    {business.name} — {business.address_city} Trade Office
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {business.address_full}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Smooth Animated FAQ Accordion */}
        {faqs.length > 0 && (
          <section className="border-t border-slate-200 bg-white py-20 lg:py-24">
            <Reveal>
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c83226]">
                    Buyer Questions
                  </p>
                  <h2 className="mt-1.5 text-3xl font-extrabold text-[#081F35] sm:text-4xl">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-2xs">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.id} className="p-5 sm:px-6">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenFaqIdx((curr) => (curr === idx ? -1 : idx))
                          }
                          className="flex w-full items-center justify-between gap-4 text-left text-sm font-extrabold text-[#081F35] sm:text-base"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#17466B] transition-transform duration-300 ${
                              isOpen ? "rotate-180 text-[#c83226]" : ""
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
                            <p className="pt-3 text-sm leading-relaxed text-slate-600">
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
              setSelectedBasket((prev) => prev.filter((x) => x !== item))
            }
            onClearBasket={() => setSelectedBasket([])}
          />
        )}
      </main>

      <footer className="bg-[#081F35] pb-20 pt-14 text-xs text-slate-300 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="group flex items-center gap-3">
                <Image
                  src="/images/logo.webp"
                  alt={`${business.name} logo`}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border border-[#C6A15B] object-cover transition duration-300 ease-out group-hover:scale-105"
                />
                <div>
                  <p className="text-sm font-bold text-white">{business.name}</p>
                  <p className="text-[11px] text-[#C6A15B]">
                    {business.address_city}, {business.address_state}, India
                  </p>
                </div>
              </div>
              <p className="mt-3 leading-relaxed">{business.tagline}</p>
              <p className="mt-2 font-mono font-semibold text-white">
                GSTIN: {business.gst_number}
              </p>
            </div>

            <div>
              <p className="text-sm font-bold text-white">Export Products</p>
              <ul className="mt-3 space-y-2">
                {products.slice(0, 6).map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      prefetch={false}
                      className="transition hover:text-white"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold text-white">Company &amp; Legal</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href="#trade-routes" className="transition hover:text-white">
                    Export Process
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition hover:text-white">
                    Trade Services
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    prefetch={false}
                    className="transition hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" prefetch={false} className="transition hover:text-white">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold text-white">Contact &amp; Profiles</p>
              <ul className="mt-3 space-y-2">
                <li>{business.address_full}</li>
                <li>
                  <a href={`tel:${business.phone_tel}`} className="hover:text-white">
                    {business.phone_display}
                  </a>
                  {business.secondary_phone_display && (
                    <>
                      {" "}
                      |{" "}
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
                <li className="flex flex-wrap gap-4 pt-1">
                  <a
                    href={business.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C6A15B] hover:text-white"
                  >
                    Instagram
                  </a>
                  <a
                    href={business.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C6A15B] hover:text-white"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={business.indiamart_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C6A15B] hover:text-white"
                  >
                    IndiaMART
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {business.name}. All rights reserved.
            </p>
            <p>Proprietor: {business.founder} · Registered Indian Exporter</p>
          </div>
        </div>
      </footer>

      {/* Company Profile Printable Sheet Modal */}
      {profileModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081F35]/70 p-4 backdrop-blur-xs"
          onClick={() => setProfileModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close company profile"
              onClick={() => setProfileModalOpen(false)}
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-[#081F35] hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="border-b border-slate-200 pb-4">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#c83226]">
                Official Trade Dossier
              </p>
              <h3
                id="profile-modal-title"
                className="mt-1 text-2xl font-extrabold text-[#081F35]"
              >
                {business.name}
              </h3>
              <p className="mt-1 text-xs text-slate-600">{business.tagline}</p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#f5f7fa] p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="font-bold text-[#081F35]">Proprietor: </span>
                <span>{business.founder}</span>
              </div>
              <div>
                <span className="font-bold text-[#081F35]">GSTIN: </span>
                <span className="font-mono">{business.gst_number}</span>
              </div>
              <div>
                <span className="font-bold text-[#081F35]">Phone: </span>
                <span>
                  {business.phone_display} /{" "}
                  {business.secondary_phone_display}
                </span>
              </div>
              <div>
                <span className="font-bold text-[#081F35]">Email: </span>
                <span>{business.email}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-bold text-[#081F35]">Office: </span>
                <span>{business.address_full}</span>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#081F35]">
                Export Lines ({products.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {products.map((p) => (
                  <span
                    key={p.slug}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#081F35]"
                  >
                    {p.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-xl bg-[#081F35] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#17466B]"
              >
                Print / Save as PDF
              </button>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Expandable Calm WhatsApp Desk + Back-to-Top */}
      {features.enableWhatsAppFab && (
        <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2.5 md:flex">
          {waWidgetOpen && (
            <div className="animate-modal-in w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl ring-1 ring-slate-900/5">
              <div className="flex items-start justify-between border-b border-slate-100 pb-2.5">
                <div>
                  <p className="text-xs font-extrabold text-[#081F35]">
                    {business.name}
                  </p>
                  <p className="text-[11px] text-[#15803d]">
                    Nagpur Trade Desk
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close WhatsApp widget"
                  onClick={() => setWaWidgetOpen(false)}
                  className="rounded p-0.5 text-slate-400 hover:text-[#081F35]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                Discuss commodity specs, export packing, or request a quotation
                directly with {business.founder}.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={waGeneralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { source: "floating_widget" })
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803d] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#166534]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Open WhatsApp Chat</span>
                </a>
                <a
                  href={`tel:${business.phone_tel}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#f5f7fa] px-3.5 py-2 text-xs font-bold text-[#081F35] transition hover:bg-slate-100"
                >
                  <Phone className="h-3.5 w-3.5 text-[#c83226]" />
                  <span>{business.phone_display}</span>
                </a>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2.5">
            {showScrollTop && (
              <a
                href="#"
                aria-label="Back to top"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#081F35] shadow-md backdrop-blur-xs transition hover:-translate-y-0.5 hover:bg-slate-50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081F35]/40"
              >
                <ArrowUp className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setWaWidgetOpen((p) => !p)}
              aria-expanded={waWidgetOpen}
              aria-label="Toggle WhatsApp trade desk"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#15803d] text-white shadow-lg ring-4 ring-white/90 transition hover:scale-105 hover:bg-[#166534] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <MessageCircle className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sticky Quick-Access Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2.5 border-t border-slate-200 bg-white/95 px-4 py-2.5 shadow-[0_-4px_16px_rgba(8,31,53,0.08)] backdrop-blur-md md:hidden">
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-xl bg-[#081F35] px-4 py-2.5 text-xs font-bold text-white"
        >
          Request Quote{selectedBasket.length > 0 ? ` (${selectedBasket.length})` : ""}
        </a>
        <a
          href={waGeneralHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803d] px-4 py-2.5 text-xs font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
