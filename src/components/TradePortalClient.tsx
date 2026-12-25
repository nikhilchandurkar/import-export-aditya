"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  Award,
  Check,
  GraduationCap,
  ShieldCheck,
  Sprout,
  Truck,
} from "lucide-react";
import type { TradeOverviewPayload } from "@/types/trade";
import { TradeLoader } from "@/components/TradeLoader";
import { Navbar } from "@/components/Navbar";
import { CommodityCatalog } from "@/components/CommodityCatalog";
import { GlobalCorridorSection } from "@/components/GlobalCorridorSection";
import { QuoteSection } from "@/components/QuoteSection";

interface TradePortalClientProps {
  data: TradeOverviewPayload;
}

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

  return (
    <>
      <TradeLoader key={replaySignal} />
      <Navbar onReplayLoader={() => setReplaySignal((s) => s + 1)} />

      <main className="flex-1">
        {/* Asymmetric Split Hero */}
        <section className="relative overflow-hidden bg-[#0b0f14] min-h-[82svh] flex items-center">
          {/* Background WebP Hero Image with Directional Editorial Fade */}
          <div className="absolute inset-0">
            <Image
              src="/images/hero-port.webp"
              alt="Container cargo ship departing Indian export terminal at golden hour"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f14] via-[#0b0f14]/90 to-[#0b0f14]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-transparent to-[#0b0f14]/40" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#e86a17]" />
                <span>
                  Est. {data.company.founded_year} · Nagpur, India &amp;{" "}
                  {data.company.dubai_entity}, Dubai
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.06]">
                {data.company.tagline}
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-300 sm:text-lg">
                {data.company.name} bridges Indian agricultural producers with
                global buyers—sourcing directly from{" "}
                <strong className="text-white">
                  {data.company.farmer_network_count.toLocaleString()}+ PAN
                  India farmers
                </strong>{" "}
                to deliver traceably graded rice, spices, pulses, cereals,
                coconuts, and fresh produce worldwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#commodities"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#e86a17] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d55d0e] active:scale-[0.98]"
                >
                  <span>Explore Export Catalog</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#quote"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10 active:scale-[0.98]"
                >
                  <span>Request CIF / FOB Quote</span>
                </a>
              </div>
            </div>

            {/* Right Telemetry Summary Panel (Single Source of Truth) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#10161e]/85 p-6 backdrop-blur-md shadow-2xl">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#f5883b]">
                  Verified Company Profile · Director {data.company.founder_director}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-white">
                      {data.company.farmer_network_count.toLocaleString()}+
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Connected Farmers PAN India
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-white">
                      {data.products.length}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Agricultural Product Lines
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-white">
                      {data.markets.filter((m) => m.status === "active").length} GCC
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Active Middle East Markets
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-white">
                      2022
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Established in Nagpur
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Commodity Catalog from SQLite */}
        <CommodityCatalog
          initialProducts={data.products}
          onSelectForQuote={handleSelectForQuote}
        />

        {/* Supply Chain & Farmer Network + Vision/Mission (Warm Contrast Band) */}
        <section
          id="supply-chain"
          className="border-t border-white/10 bg-[#f6f3ec] py-20 text-[#11171f] sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#c24f08]">
                  Farm-to-Port Execution
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#11171f] sm:text-4xl">
                  Supply Chain &amp; 10,000+ Farmer Network
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  Our vision is to make Indian agricultural produce synonymous
                  with quality and reliability worldwide—empowering rural
                  growers while maintaining cold-chain integrity to every
                  destination port.
                </p>

                <div className="mt-6 rounded-2xl border border-black/10 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#c24f08]">
                    Core Mission Commitments
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                      <span>
                        Direct farm sourcing for freshness &amp; end-to-end
                        traceability
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                      <span>
                        Long-term importer partnerships across Middle East,
                        Europe &amp; North America
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                      <span>
                        Ethical, sustainable farming practices across 10,000+
                        growers
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7">
                {data.pillars.map((pillar, idx) => {
                  const Icon =
                    idx === 0 ? Sprout : idx === 1 ? ShieldCheck : Truck;
                  return (
                    <div
                      key={pillar.id}
                      className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-6 sm:flex-row sm:items-start"
                    >
                      <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e86a17]/10 text-[#c24f08]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-bold text-slate-400">
                          STEP {pillar.step_number}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#11171f]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-700">
                          {pillar.summary}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {pillar.details}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Global Markets & Dubai Hub */}
        <GlobalCorridorSection company={data.company} markets={data.markets} />

        {/* Export Awareness & Training Initiatives */}
        <section
          id="initiatives"
          className="border-t border-white/10 bg-[#10161e] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#f5883b]">
                  Community &amp; Capacity Building
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                  Awareness Sessions &amp; Exporter Mentorship
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-400">
                Empowering emerging agricultural entrepreneurs across
                Maharashtra since {data.company.founded_year} with practical
                trade education and port immersion.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0b0f14]">
              {data.initiatives.map((item, idx) => {
                const Icon =
                  idx === 0 ? GraduationCap : idx === 1 ? Truck : Award;
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="flex items-center gap-3 lg:col-span-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e86a17]/15 text-[#f5883b]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="font-mono text-xs text-slate-400">
                          {item.mode}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300 lg:col-span-5">
                      {item.summary}
                    </p>
                    <div className="lg:col-span-3 lg:text-right">
                      <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                        {item.impact_metric}
                      </span>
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
