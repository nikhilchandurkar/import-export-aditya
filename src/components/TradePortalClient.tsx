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
  Handshake,
  Leaf,
  MessageCircle,
  PackageOpen,
  Plus,
  ShieldCheck,
  Truck,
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
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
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

  return (
    <>
      {features.enableInitialLoader && <InitialLoader />}
      <Navbar
        business={business}
        basketCount={features.enableQuoteBasket ? selectedBasket.length : 0}
      />

      <main className="flex-1">
        <HeroCarousel business={business} />

        {/* Core Trade Specializations (Zero Duplication — GST & Nagpur Office live cleanly in Header / About / Contact) */}
        <section className="border-b border-slate-200 bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 border-l-4 border-l-[#c83226] bg-slate-50/70 p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0b2a4a] text-white">
                  <Leaf className="h-5 w-5 text-emerald-300" />
                </span>
                <div>
                  <span className="text-xs font-bold text-[#c83226]">
                    Division 01
                  </span>
                  <h2 className="mt-0.5 text-base font-extrabold text-[#0b2a4a]">
                    Agricultural Export &amp; Import
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Coconut, fresh fruits, vegetables, rice, pulses, grains,
                    spices &amp; packaged FMCG produce.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 border-l-4 border-l-[#0b2a4a] bg-slate-50/70 p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0b2a4a] text-white">
                  <Cpu className="h-5 w-5 text-sky-300" />
                </span>
                <div>
                  <span className="text-xs font-bold text-[#0b2a4a]">
                    Division 02
                  </span>
                  <h2 className="mt-0.5 text-base font-extrabold text-[#0b2a4a]">
                    Electronics &amp; Infrastructure Supplies
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Electronic products, electrical equipment, utility poles
                    &amp; commercial industrial supplies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vertical Product Grid with Multi-Product Quote Basket & SEO Page Links */}
        <CommodityCarousel
          products={products}
          phoneRaw={business.phone_raw}
          selectedBasket={selectedBasket}
          onToggleBasket={toggleBasketItem}
          onRequestQuote={(name) => handleRequestQuote(name)}
          enableSearch={features.enableProductSearch}
          enableQuoteBasket={features.enableQuoteBasket}
        />

        {/* Interactive 6-Step Export Process & Container Presets */}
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
          <section className="border-t border-slate-200 bg-slate-50/70 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
                  Why Buyers Source With Us
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Focused operational execution from Central India — connecting
                  verified suppliers, clear documentation, and responsive
                  coordination without middleman confusion.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Indian Sourcing Network",
                  desc: "Procurement across Nagpur and regional agricultural, food, electrical, and steel hubs.",
                  icon: Compass,
                },
                {
                  title: "Pre-Dispatch Quality Checks",
                  desc: "Physical sorting verification and packing photos shared prior to cargo loading.",
                  icon: ShieldCheck,
                },
                {
                  title: "Structured Export Paperwork",
                  desc: "Commercial invoices, packing lists, certificates of origin, and phytosanitary coordination.",
                  icon: FileCheck2,
                },
                {
                  title: "Direct Trade Desk",
                  desc: "Responsive communication directly with Aditya Jumde via WhatsApp, phone, and email.",
                  icon: Handshake,
                },
              ].map((reason, idx) => {
                const Icon = reason.icon;
                return (
                  <Reveal key={reason.title} delayMs={idx * 70}>
                    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b2a4a] text-amber-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-sm font-extrabold text-[#0b2a4a]">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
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

        {/* Core Trade & Logistics Services */}
        <section
          id="services"
          className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
                  Import-Export &amp; Logistics Services
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Practical trade coordination covering Indian supplier
                  verification, export paperwork, cargo packing, and
                  international freight.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                const inBasket = selectedBasket.includes(service.title);
                return (
                  <Reveal key={service.slug} delayMs={(idx % 3) * 80}>
                    <article
                      className={`flex h-full flex-col rounded-2xl border bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                        inBasket
                          ? "border-[#0b2a4a] ring-1 ring-[#0b2a4a]/20"
                          : "border-slate-200 hover:border-[#0b2a4a]/30"
                      }`}
                    >
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b2a4a]/10 text-[#0b2a4a]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#0b2a4a]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.short_desc}
                    </p>

                    <ul className="mt-4 flex-1 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                      {service.included.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          features.enableQuoteBasket
                            ? toggleBasketItem(service.title)
                            : handleRequestQuote(service.title)
                        }
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                          inBasket && features.enableQuoteBasket
                            ? "bg-[#0b2a4a] text-white"
                            : "border border-[#0b2a4a]/25 bg-slate-50 text-[#0b2a4a] hover:bg-[#0b2a4a] hover:text-white"
                        }`}
                      >
                        {inBasket && features.enableQuoteBasket ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-amber-300" />
                            <span>In Quote Basket</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>
                              {features.enableQuoteBasket ? "Add to Quote" : "Request Quote"}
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
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#15803d] transition hover:bg-emerald-100"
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

        {/* About & Verified Business Signboard */}
        <section
          id="about"
          className="border-t border-slate-200 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
                Corporate Profile
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
                Built for Transparent Cross-Border Trade
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Headquartered in {business.address_city}, {business.address_state},{" "}
                <strong className="text-[#0b2a4a]">{business.name}</strong> works
                with Indian growers, mills, manufacturers, and global importers
                on product sourcing, export compliance, and freight movement.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-xs">
                <p className="font-bold text-[#0b2a4a]">
                  Registered Business Credentials
                </p>
                <dl className="mt-3 grid grid-cols-1 gap-2.5 text-xs text-slate-600 sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-[#0b2a4a]">Trade Name</dt>
                    <dd className="mt-0.5">{business.name}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0b2a4a]">Proprietor</dt>
                    <dd className="mt-0.5">{business.founder}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0b2a4a]">GSTIN Printed</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#0b2a4a]">
                      {business.gst_number}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0b2a4a]">Direct Phone</dt>
                    <dd className="mt-0.5 font-semibold text-[#0b2a4a]">
                      {business.secondary_phone_display || business.phone_display}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0b2a4a]">Instagram</dt>
                    <dd className="mt-0.5">
                      <a
                        href={business.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#c83226] hover:underline"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                        <span>@{business.instagram_handle}</span>
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0b2a4a]">Location Pin</dt>
                    <dd className="mt-0.5">
                      <a
                        href="https://maps.app.goo.gl/tjWfhd5MBQtFQFLd6"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#0b2a4a] hover:text-[#c83226] hover:underline"
                      >
                        <span>Open Google Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0b2a4a]">Verified Domain</dt>
                    <dd className="mt-0.5 font-mono text-[11px] font-semibold text-[#0b2a4a]">
                      ashainfinityglobal.com · DNSSEC Signed
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0b2a4a]">Direct Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href="mailto:adityajumde1208@gmail.com"
                        className="font-medium text-slate-700 hover:text-[#c83226] hover:underline"
                      >
                        adityajumde1208@gmail.com
                      </a>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-semibold text-[#0b2a4a]">Registered Address</dt>
                    <dd className="mt-0.5">
                      {business.address_full} (Naka No. 2, Kamptee Road corridor)
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-0.5 hover:border-[#0b2a4a]/30 hover:shadow-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 ring-1 ring-inset ring-slate-950/20">
                  <Image
                    src="/images/office-signboard.webp"
                    alt={`${business.name} office signboard at ${business.address_city}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-slate-950/15 transition duration-300 group-hover:from-slate-950/40" />
                </div>
                <div className="border-t border-slate-100 p-4">
                  <p className="text-sm font-bold text-[#0b2a4a] transition group-hover:text-[#c83226]">
                    {business.name} — {business.address_city} Trade Office
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {business.address_full}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        {faqs.length > 0 && (
          <section className="border-t border-slate-200 bg-white py-16">
            <Reveal>
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#c83226]">
                    Trade Information
                  </p>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-[#0b2a4a]">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
                  {faqs.map((faq, idx) => (
                    <details key={faq.id} open={idx === 0} className="group p-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#0b2a4a]">
                        <span>{faq.question}</span>
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
                      </summary>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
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

      <footer className="bg-[#0b2a4a] py-12 text-xs text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="group flex items-center gap-3">
                <Image
                  src="/images/logo.webp"
                  alt={`${business.name} logo`}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border border-amber-400 object-cover transition duration-300 ease-out group-hover:scale-105 group-hover:ring-2 group-hover:ring-amber-300/60"
                />
                <div>
                  <p className="text-sm font-bold text-white">{business.name}</p>
                  <p className="text-[11px] text-amber-300">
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
                      className="hover:text-white"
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
                  <a href="#trade-routes" className="hover:text-white">
                    Export Process
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Trade Services
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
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
                    className="text-amber-300 hover:text-white"
                  >
                    Instagram
                  </a>
                  <a
                    href={business.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-white"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={business.indiamart_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-white"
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

      {/* Minimal, sleek floating utility actions (Single WhatsApp circle + scroll-triggered top button — no chunky pill bubble) */}
      {features.enableWhatsAppFab && (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2.5">
          {showScrollTop && (
            <a
              href="#"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#0b2a4a] shadow-md backdrop-blur-xs transition hover:-translate-y-0.5 hover:bg-slate-50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b2a4a]/40"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          )}
          <a
            href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
              "Hello Asha Infinity Global, I would like to discuss an import/export enquiry."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "floating_fab" })}
            title="Chat on WhatsApp"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#15803d] text-white shadow-lg ring-4 ring-white/80 transition hover:scale-105 hover:bg-[#166534] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>
      )}
    </>
  );
}
