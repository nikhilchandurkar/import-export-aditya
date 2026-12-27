"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  FileCheck2,
  Handshake,
  MessageCircle,
  PackageCheck,
  Plus,
  Ship,
} from "lucide-react";
import type { ServiceItem } from "@/types/trade";
import { trackEvent } from "@/lib/analytics";

interface ServicesShowcaseProps {
  services: ServiceItem[];
  phoneRaw: string;
  selectedBasket: string[];
  enableQuoteBasket: boolean;
  onToggleBasket: (title: string) => void;
  onRequestQuote: (title: string) => void;
}

const SERVICE_ICONS = [Compass, FileCheck2, PackageCheck, Ship, Handshake];

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "import-export-consultancy": {
    src: "/images/consultancy.webp",
    alt: "Executive international trade advisory desk with maritime shipping route map overlooking container port",
  },
  "export-documentation": {
    src: "/images/rice.webp",
    alt: "Export-packed bags prepared alongside trade compliance paperwork",
  },
  "import-support": {
    src: "/images/electronics.webp",
    alt: "Commercial electrical equipment and import-ready industrial supplies",
  },
  "freight-logistics": {
    src: "/images/hero-port.webp",
    alt: "Container port operations for international ocean and multimodal freight",
  },
  "sourcing-supplier-connection": {
    src: "/images/spices.webp",
    alt: "Indian agricultural spices and commodities prepared during supplier sourcing",
  },
};

export function ServicesShowcase({
  services,
  phoneRaw,
  selectedBasket,
  enableQuoteBasket,
  onToggleBasket,
  onRequestQuote,
}: ServicesShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = services[activeIdx] ?? services[0];

  if (!activeService) return null;

  const media = SERVICE_IMAGES[activeService.slug] ?? {
    src: "/images/hero-port.webp",
    alt: activeService.title,
  };
  const inBasket = selectedBasket.includes(activeService.title);

  return (
    <section
      id="services"
      className="border-t border-[#E1E6EA] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
            Trade Services
          </p>
          <h2 className="heading-section mt-2 text-[#081E32]">
            End-to-End Import &amp; Export Support
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#586675]">
            Select a service below to inspect how we assist buyers and suppliers
            across sourcing, paperwork, customs coordination, and freight.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Selectable Service Navigation */}
          <div
            className="divide-y divide-[#E1E6EA] border-y border-[#E1E6EA] lg:col-span-5"
            role="tablist"
            aria-label="Import-export services"
          >
            {services.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const active = idx === activeIdx;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex w-full items-center justify-between gap-4 border-l-2 px-4 py-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#081E32]/40 ${
                    active
                      ? "border-l-[#B8924A] bg-[#F7F8F8]"
                      : "border-l-transparent bg-white hover:bg-[#F7F8F8]/60"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border transition-colors ${
                        active
                          ? "border-[#081E32] bg-[#081E32] text-[#B8924A]"
                          : "border-[#E1E6EA] bg-white text-[#586675] group-hover:text-[#081E32]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B8924A]">
                        {service.badge}
                      </span>
                      <p
                        className={`mt-0.5 font-heading text-base font-semibold ${
                          active ? "text-[#081E32]" : "text-[#17232D]"
                        }`}
                      >
                        {service.title}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      active
                        ? "translate-x-0.5 text-[#081E32]"
                        : "text-[#586675]/50 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Service Photograph & Deliverables Detail Panel */}
          <div
            key={activeService.slug}
            className="animate-rise-fade overflow-hidden rounded-lg border border-[#E1E6EA] bg-[#F7F8F8] lg:col-span-7"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#081E32]">
              <Image
                src={media.src}
                alt={media.alt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-opacity duration-500"
              />
              {/* Consistent corporate scrim and subtle edge vignette to unify varied service lighting */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081E32]/85 via-[#081E32]/20 to-[#081E32]/15 ring-1 ring-inset ring-black/10" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-6 py-4 text-white">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8924A]">
                    {activeService.badge}
                  </span>
                  <p className="font-heading text-sm font-semibold text-white sm:text-base">
                    {activeService.title}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8924A]">
                {activeService.badge}
              </p>
              <h3 className="mt-1.5 font-heading text-2xl font-semibold text-[#081E32]">
                {activeService.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#586675] sm:text-base">
                {activeService.short_desc}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E1E6EA] pt-6 sm:grid-cols-2">
                {activeService.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#17232D] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163B56]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E1E6EA] pt-6">
                {enableQuoteBasket ? (
                  <button
                    type="button"
                    onClick={() => onToggleBasket(activeService.title)}
                    className={`inline-flex items-center gap-2 rounded px-5 py-3 text-xs font-semibold transition-colors ${
                      inBasket
                        ? "bg-[#15803d] text-white"
                        : "bg-[#081E32] text-white hover:bg-[#163B56]"
                    }`}
                  >
                    {inBasket ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added to Quote Basket</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        <span>Add Service to Quote</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRequestQuote(activeService.title)}
                    className="inline-flex items-center gap-2 rounded bg-[#081E32] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                  >
                    <span>Request Service Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                  </button>
                )}

                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    activeService.wa_text
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      source: activeService.slug,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded border border-[#15803d]/30 bg-emerald-50/70 px-4 py-3 text-xs font-semibold text-[#15803d] transition hover:bg-[#15803d] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
