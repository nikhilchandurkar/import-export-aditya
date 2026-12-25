"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, Globe2, MessageCircle } from "lucide-react";
import type { BusinessProfile } from "@/types/trade";

interface HeroCarouselProps {
  business: BusinessProfile;
}

export function HeroCarousel({ business }: HeroCarouselProps) {
  const waHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I would like to discuss import-export and product sourcing."
  )}`;

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b2a4a] shadow-2xs">
            <Globe2 className="h-3.5 w-3.5 text-[#c83226]" />
            <span>Global Trading · Export &amp; Import</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-5xl sm:leading-[1.1]">
            Reliable Sourcing &amp; Global Trade From Central India
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {business.tagline} Exporting Indian agricultural produce, packaged
            FMCG, electrical equipment, and utility infrastructure hardware from
            Nagpur.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>Agricultural &amp; Food Export</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>Electronics &amp; Utility Infrastructure</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>Sea (FCL / LCL), Air &amp; Road Freight</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>Export Paperwork &amp; Quality Checks</span>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0b2a4a] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#133b66] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b2a4a]/40"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#15803d] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#166534] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/40"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="#products"
              className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0b2a4a] transition hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b2a4a]/30"
            >
              Explore Products
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-3.5">
            <div className="group col-span-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#0b2a4a]/30 hover:shadow-md">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                <Image
                  src="/images/hero-port.webp"
                  alt="Cargo container ship at deep-water export port terminal"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0b2a4a]/20 via-transparent to-white/10 opacity-0 transition duration-500 group-hover:opacity-100" />
              </div>
              <div className="flex items-center justify-between border-t-2 border-[#c83226] bg-white px-4 py-3">
                <span className="text-xs font-bold text-[#0b2a4a] sm:text-sm">
                  Global Sourcing · Quality Assurance · Reliable Logistics
                </span>
                <span className="rounded bg-[#0b2a4a] px-2.5 py-0.5 text-[11px] font-bold text-white">
                  FOB · CIF · EXW
                </span>
              </div>
            </div>

            <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#0b2a4a]/30 hover:shadow-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <Image
                  src="/images/farm-harvest.webp"
                  alt="Direct Indian farm harvest and agricultural produce"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 ease-out motion-safe:group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              </div>
              <p className="px-3 py-2 text-xs font-semibold text-[#0b2a4a] transition group-hover:text-[#c83226]">
                Agri &amp; Food Export Lines
              </p>
            </div>

            <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#0b2a4a]/30 hover:shadow-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <Image
                  src="/images/dubai-hub.webp"
                  alt="International port terminal and cargo handling"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 ease-out motion-safe:group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              </div>
              <p className="px-3 py-2 text-xs font-semibold text-[#0b2a4a] transition group-hover:text-[#c83226]">
                Customs &amp; Global Freight
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
