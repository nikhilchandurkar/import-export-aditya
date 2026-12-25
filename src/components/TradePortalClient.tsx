"use client";

import Image from "next/image";
import { useState } from "react";
import { Award, GraduationCap, ShieldCheck, Sprout, Truck } from "lucide-react";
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
  const [replaySignal, setReplaySignal] = useState(0);
  const [selectedCommodity, setSelectedCommodity] = useState<string>(
    data.products[0]?.name ?? "Basmati & Non-Basmati Rice"
  );

  const handleSelectForQuote = (productName: string) => {
    setSelectedCommodity(productName);
    const quoteEl = document.getElementById("quote");
    quoteEl?.scrollIntoView({ behavior: "smooth" });
  };

  const activeMarketCount = data.markets.filter(
    (m) => m.status === "active"
  ).length;

  return (
    <>
      <TradeLoader key={replaySignal} />
      <Navbar onReplayLoader={() => setReplaySignal((s) => s + 1)} />

      <main className="flex-1">
        {/* 3-Slide Visual Hero Carousel */}
        <HeroCarousel
          company={data.company}
          productCount={data.products.length}
          activeMarketCount={activeMarketCount}
        />

        {/* Spotlight Product Carousel + WebP Photo Grid */}
        <CommodityCarousel
          initialProducts={data.products}
          onSelectForQuote={handleSelectForQuote}
        />

        {/* Visual-First 3-Stage Supply Chain Showcase */}
        <section
          id="supply-chain"
          className="border-t border-white/10 bg-[#f6f3ec] py-16 text-[#11171f] sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#c24f08]">
                  Farm-to-Port Execution
                </span>
                <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#11171f] sm:text-4xl">
                  10,000+ Farmer Supply Chain
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 font-mono text-xs font-semibold text-[#11171f]">
                Nagpur HQ · Est. {data.company.founded_year}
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
                    className={`group relative min-h-[290px] overflow-hidden rounded-2xl border border-black/10 bg-[#0b0f14] ${span}`}
                  >
                    <Image
                      src={PILLAR_IMAGES[idx] ?? "/images/hero-port.webp"}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition duration-500 group-hover:scale-105 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-[#0b0f14]/45 to-transparent" />
                    <div className="relative flex h-full flex-col justify-between p-6 text-white">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e86a17] text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-md bg-black/50 px-2.5 py-1 font-mono text-xs font-bold text-[#f5883b] backdrop-blur-sm">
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

        {/* Global Markets & Dubai Hub */}
        <GlobalCorridorSection company={data.company} markets={data.markets} />

        {/* Compact Visual Initiatives Strip */}
        <section
          id="initiatives"
          className="border-t border-white/10 bg-[#10161e] py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#f5883b]">
                  Since 2022 · Maharashtra &amp; Dubai
                </p>
                <h2 className="mt-1 text-2xl font-bold text-white">
                  Exporter Training &amp; Port Immersion
                </h2>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {data.initiatives.map((item, idx) => {
                const Icon =
                  idx === 0 ? GraduationCap : idx === 1 ? Truck : Award;
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#0b0f14] p-5"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e86a17]/15 text-[#f5883b]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] text-[#f5883b]">
                        {item.mode}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.impact_metric}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Export RFQ Form & Nagpur HQ Contact */}
        <QuoteSection
          company={data.company}
          products={data.products}
          selectedCommodity={selectedCommodity}
          onCommodityChange={setSelectedCommodity}
        />
      </main>

      <footer className="border-t border-white/10 bg-[#090d12] py-8 text-xs text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <span className="font-semibold text-white">
              {data.company.name}
            </span>{" "}
            · {data.company.website} · Instagram {data.company.instagram_handle}
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono">SQLite Read Engine · WebP Assets</span>
            <button
              type="button"
              onClick={() => setReplaySignal((s) => s + 1)}
              className="underline decoration-white/20 underline-offset-4 hover:text-white"
            >
              Replay 2s Ship/Truck Loader
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
