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
    <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-[#0b2a4a]">
            <Globe2 className="h-3.5 w-3.5 text-amber-600" />
            <span>
              {business.address_city}, {business.address_state} · GSTIN:{" "}
              {business.gst_number}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-5xl sm:leading-[1.1]">
            Reliable Indian Export Sourcing &amp; Freight Coordination
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {business.tagline} Working directly with Indian manufacturers, farms,
            and international buyers from our registered Nagpur office.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>Sea (FCL / LCL), Air &amp; Road Freight</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>Complete Export Documentation</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>Pre-Dispatch Packaging &amp; Checks</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
              <span>Direct Trade Desk Support</span>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#15803d] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0b2a4a] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#133b66]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0b2a4a] transition hover:bg-slate-50"
            >
              View Products
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-3.5">
            <div className="col-span-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[16/9] w-full bg-slate-100">
                <Image
                  src="/images/hero-port.webp"
                  alt="Cargo container ship at deep-water export port terminal"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 bg-white px-4 py-3">
                <span className="text-xs font-bold text-[#0b2a4a] sm:text-sm">
                  Containerized Sea &amp; Global Port Coordination
                </span>
                <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                  FOB · CIF · EXW
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <Image
                  src="/images/farm-harvest.webp"
                  alt="Direct Indian farm harvest and agricultural produce"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="px-3 py-2 text-xs font-semibold text-[#0b2a4a]">
                Direct Mill &amp; Farm Sourcing
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <Image
                  src="/images/dubai-hub.webp"
                  alt="International port terminal and cargo handling"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="px-3 py-2 text-xs font-semibold text-[#0b2a4a]">
                Customs &amp; Export Paperwork
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
