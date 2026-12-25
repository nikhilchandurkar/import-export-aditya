"use client";

import Image from "next/image";
import { useState } from "react";
import { Award, PackageCheck, ShieldCheck, Sprout, Truck } from "lucide-react";
import type { TradeOverviewPayload } from "@/types/trade";
import { TradeLoader } from "@/components/TradeLoader";
import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CommodityCarousel } from "@/components/CommodityCarousel";
import { GlobalCorridorSection } from "@/components/GlobalCorridorSection";
import { QuoteSection } from "@/components/QuoteSection";

interface TradePortalClientProps {
  data: TradeOverviewPayload;
}

const PILLAR_IMAGES = [
  "/images/farm-harvest.webp",
  "/images/spices.webp",
  "/images/dubai-hub.webp",
];

export function TradePortalClient({ data }: TradePortalClientProps) {
  const [selectedCommodity, setSelectedCommodity] = useState<string>(
    data.products[0]?.name ?? "Basmati & Non-Basmati Rice"
  );

  const handleSelectForQuote = (productName: string) => {
    setSelectedCommodity(productName);
    const quoteEl = document.getElementById("quote");
    quoteEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <TradeLoader />
      <Navbar />

      <main className="flex-1">
        <HeroCarousel productCount={data.products.length} />

        <CommodityCarousel
          initialProducts={data.products}
          onSelectForQuote={handleSelectForQuote}
        />

        {/* Visual Export Workflow */}
        <section
          id="supply-chain"
          className="border-t border-slate-200 bg-[#faf9f6] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
                  Export Workflow
                </span>
                <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#0f233a] sm:text-4xl">
                  From Sourcing to Port Dispatch
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 font-mono text-xs font-semibold text-[#0f233a] shadow-xs">
                Mundra &amp; JNPT Corridors
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {data.pillars.map((pillar, idx) => {
                const Icon = idx === 0 ? Sprout : idx === 1 ? ShieldCheck : Truck;
                const span =
                  idx === 0 ? "lg:col-span-5" : idx === 1 ? "lg:col-span-3" : "lg:col-span-4";
                return (
                  <div
                    key={pillar.id}
                    className={`group relative min-h-[290px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-sm ${span}`}
                  >
                    <Image
                      src={PILLAR_IMAGES[idx] ?? "/images/hero-port.webp"}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                    <div className="relative flex h-full flex-col justify-between p-6 text-white">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0f233a] shadow-sm">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-lg bg-white/90 px-2.5 py-1 font-mono text-xs font-bold text-[#c85a17]">
                          {pillar.step_number}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{pillar.title}</h3>
                        <p className="mt-1.5 text-sm text-slate-200">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <GlobalCorridorSection company={data.company} markets={data.markets} />

        {/* Operational Capabilities */}
        <section
          id="initiatives"
          className="border-t border-slate-200 bg-[#f1f4f2] py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
                Export Specifications
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0f233a]">
                Container Logistics, Packaging &amp; Documentation
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {data.initiatives.map((item, idx) => {
                const Icon =
                  idx === 0 ? Truck : idx === 1 ? PackageCheck : Award;
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0f233a]/8 text-[#0f233a]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#c85a17]">
                        {item.mode}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold text-[#0f233a]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {item.impact_metric}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <QuoteSection
          company={data.company}
          products={data.products}
          selectedCommodity={selectedCommodity}
          onCommodityChange={setSelectedCommodity}
        />
      </main>

      <footer className="border-t border-slate-200 bg-[#0f233a] py-8 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <span className="font-bold text-white">{data.company.name}</span>{" "}
            · Indian Agricultural Export Catalog
          </div>
          <div className="flex items-center gap-6">
            <a href="#commodities" className="hover:text-white">
              Products
            </a>
            <a href="#markets" className="hover:text-white">
              Destinations
            </a>
            <a href="#quote" className="hover:text-white">
              Request Quote
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
