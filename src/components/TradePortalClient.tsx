"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Compass,
  FileCheck2,
  MapPin,
  MessageCircle,
  PackageOpen,
  ShieldCheck,
  Truck,
  UserCheck,
} from "lucide-react";
import type { TradeOverviewPayload } from "@/types/trade";
import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CommodityCarousel } from "@/components/CommodityCarousel";
import { QuoteSection } from "@/components/QuoteSection";

interface TradePortalClientProps {
  data: TradeOverviewPayload;
}

const SERVICE_ICONS = [Compass, FileCheck2, PackageOpen, Truck, CheckCircle2];

export function TradePortalClient({ data }: TradePortalClientProps) {
  const { business, products, services, faqs } = data;

  return (
    <>
      <Navbar business={business} />

      <main className="flex-1">
        <HeroCarousel business={business} />

        {/* Trust Strip */}
        <section className="border-y border-slate-200 bg-slate-50 py-6">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b2a4a]/10 text-[#0b2a4a]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0b2a4a]">
                  GST Registered Business
                </p>
                <p className="text-xs text-slate-600">
                  GSTIN: {business.gst_number}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b2a4a]/10 text-[#0b2a4a]">
                <UserCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0b2a4a]">
                  Single Point of Contact
                </p>
                <p className="text-xs text-slate-600">
                  Direct updates via phone &amp; WhatsApp
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b2a4a]/10 text-[#0b2a4a]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0b2a4a]">
                  Central India Base
                </p>
                <p className="text-xs text-slate-600">
                  New Khasala, {business.address_city}, {business.address_state}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WebP Products Carousel */}
        <CommodityCarousel products={products} phoneRaw={business.phone_raw} />

        {/* Core Trade & Logistics Services */}
        <section id="services" className="border-t border-slate-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                What We Do
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
                Import-Export &amp; Logistics Services
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <article
                    key={service.slug}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0b2a4a]/10 text-[#0b2a4a]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#0b2a4a]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.short_desc}
                    </p>

                    <ul className="mt-4 flex-1 space-y-1.5 text-xs text-slate-600">
                      {service.included.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 border-t border-slate-100 pt-3">
                      <a
                        href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
                          service.wa_text
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:underline"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* About & Verified Business Signboard */}
        <section
          id="about"
          className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                About {business.name}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
                Making Global Trade Clear &amp; Practical
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Based in {business.address_city}, {business.address_state},{" "}
                <strong className="text-[#0b2a4a]">{business.name}</strong> works
                with Indian manufacturers, traders, and overseas buyers on
                documentation checklists, product sourcing, and freight
                coordination.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-sm">
                <p className="font-bold text-[#0b2a4a]">
                  Business &amp; GST Registration
                </p>
                <dl className="mt-3 space-y-2 text-xs text-slate-600">
                  <div className="flex flex-wrap gap-1">
                    <dt className="font-semibold text-[#0b2a4a]">Trade Name:</dt>
                    <dd>{business.name}</dd>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <dt className="font-semibold text-[#0b2a4a]">Proprietor:</dt>
                    <dd>{business.founder}</dd>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <dt className="font-semibold text-[#0b2a4a]">GSTIN:</dt>
                    <dd className="font-mono font-semibold text-[#0b2a4a]">
                      {business.gst_number}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <dt className="font-semibold text-[#0b2a4a]">Office:</dt>
                    <dd>{business.address_full}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/office-signboard.webp"
                    alt={`${business.name} office signboard at ${business.address_city}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-bold text-[#0b2a4a]">
                    {business.name} — {business.address_city} Office
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {business.address_full}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simple FAQs */}
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-extrabold text-[#0b2a4a]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {faqs.map((faq) => (
                <div key={faq.id} className="p-5">
                  <h3 className="text-sm font-bold text-[#0b2a4a]">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuoteSection
          business={business}
          products={products}
          services={services}
        />
      </main>

      <footer className="bg-[#0b2a4a] py-10 text-xs text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.webp"
                alt={`${business.name} logo`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-amber-400 object-cover"
              />
              <div>
                <p className="text-sm font-bold text-white">{business.name}</p>
                <p className="text-[11px] text-amber-300">
                  {business.address_city}, {business.address_state}, India
                </p>
              </div>
            </div>
            <p className="mt-3 leading-relaxed">{business.tagline}</p>
            <p className="mt-2 font-semibold text-white">
              GSTIN: {business.gst_number}
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Quick Links</p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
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
                </a>{" "}
                ·{" "}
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
      </footer>
    </>
  );
}
