"use client";

import { useMemo, useState } from "react";
import { Compass, Globe2, Ship } from "lucide-react";
import type { CompanyProfile, ExportMarket } from "@/types/trade";

interface GlobalCorridorSectionProps {
  company: CompanyProfile;
  markets: ExportMarket[];
}

export function GlobalCorridorSection({
  company,
  markets,
}: GlobalCorridorSectionProps) {
  const [filter, setFilter] = useState<"all" | "primary" | "global">("all");

  const visibleMarkets = useMemo(() => {
    if (filter === "all") return markets;
    return markets.filter((m) => m.status === filter);
  }, [markets, filter]);

  return (
    <section
      id="markets"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0f233a]/15 bg-[#0f233a]/5 px-3 py-1 text-xs font-semibold text-[#0f233a]">
              <Globe2 className="h-3.5 w-3.5 text-[#c85a17]" />
              <span>Export Shipping Destinations</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f233a] sm:text-4xl">
              GCC, Europe &amp; Global Shipping Lanes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {company.dubai_role} Container shipments depart from Indian West
              Coast ports toward Middle East, European, and North American
              destination hubs.
            </p>

            <div className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <Ship className="mt-0.5 h-4 w-4 shrink-0 text-[#c85a17]" />
                <span>
                  <strong className="text-[#0f233a]">GCC Maritime Ports:</strong>{" "}
                  UAE, Saudi Arabia, Qatar, Kuwait, and Oman container &amp; air
                  freight destinations.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#c85a17]" />
                <span>
                  <strong className="text-[#0f233a]">Long-Haul Routes:</strong>{" "}
                  European and North American gateway ports for spices, rice, and
                  pulses.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-[#faf9f6] p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Shipping Route Overview · Sea &amp; Air Corridors
                </span>
                <span className="font-mono text-xs font-semibold text-[#c85a17]">
                  Mundra / JNPT Gateway
                </span>
              </div>

              <svg
                viewBox="0 0 680 210"
                className="mt-4 w-full h-auto"
                role="img"
                aria-label="Maritime trade corridor from Indian inland hubs and Mundra port to GCC and European ports"
              >
                <defs>
                  <linearGradient id="routeGradLight" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#c85a17" />
                    <stop offset="55%" stopColor="#14532d" />
                    <stop offset="100%" stopColor="#0f233a" />
                  </linearGradient>
                </defs>

                <line x1="20" y1="105" x2="660" y2="105" stroke="#e2e8f0" strokeDasharray="4 4" />
                <line x1="170" y1="20" x2="170" y2="190" stroke="#e2e8f0" strokeDasharray="4 4" />
                <line x1="365" y1="20" x2="365" y2="190" stroke="#e2e8f0" strokeDasharray="4 4" />
                <line x1="540" y1="20" x2="540" y2="190" stroke="#e2e8f0" strokeDasharray="4 4" />

                <path
                  d="M 70 130 Q 120 130, 175 110 T 360 95 T 520 80 T 625 55"
                  fill="none"
                  stroke="url(#routeGradLight)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 360 95 Q 400 140, 460 155"
                  fill="none"
                  stroke="#c85a17"
                  strokeOpacity="0.6"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />

                <g>
                  <circle cx="70" cy="130" r="8" fill="#c85a17" />
                  <circle cx="70" cy="130" r="14" fill="#c85a17" fillOpacity="0.14" />
                  <text x="70" y="162" textAnchor="middle" fill="#0f233a" fontSize="11" fontWeight="700">
                    India ICD Hub
                  </text>
                  <text x="70" y="177" textAnchor="middle" fill="#475569" fontSize="9.5">
                    Commodity Sourcing
                  </text>
                </g>

                <g>
                  <circle cx="175" cy="110" r="7" fill="#14532d" />
                  <text x="175" y="142" textAnchor="middle" fill="#0f233a" fontSize="11" fontWeight="700">
                    Mundra / JNPT
                  </text>
                  <text x="175" y="157" textAnchor="middle" fill="#475569" fontSize="9.5">
                    Reefer &amp; FCL Gate
                  </text>
                </g>

                <g>
                  <circle cx="360" cy="95" r="9" fill="#0f233a" />
                  <circle cx="360" cy="95" r="16" fill="#0f233a" fillOpacity="0.12" />
                  <text x="360" y="64" textAnchor="middle" fill="#0f233a" fontSize="11.5" fontWeight="800">
                    Jebel Ali · GCC
                  </text>
                  <text x="360" y="78" textAnchor="middle" fill="#c85a17" fontSize="9.5" fontWeight="600">
                    Middle East Gateway
                  </text>
                </g>

                <g>
                  <circle cx="460" cy="155" r="6" fill="#c85a17" />
                  <text x="460" y="180" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
                    KSA · Qatar · Kuwait · Oman
                  </text>
                </g>

                <g>
                  <circle cx="520" cy="80" r="6" fill="#0f233a" />
                  <text x="520" y="106" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
                    Piraeus / Rotterdam
                  </text>
                </g>

                <g>
                  <circle cx="625" cy="55" r="7" fill="#0f233a" />
                  <text x="615" y="34" textAnchor="middle" fill="#0f233a" fontSize="11" fontWeight="700">
                    EU &amp; N. America
                  </text>
                  <text x="615" y="82" textAnchor="middle" fill="#475569" fontSize="9.5">
                    Spices &amp; Basmati
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#0f233a]">
              <Globe2 className="h-4 w-4 text-[#c85a17]" />
              <span>Supported Destination Ports</span>
            </h3>
            <div className="flex gap-2">
              {(
                [
                  { id: "all", label: "All Regions" },
                  { id: "primary", label: "Middle East (GCC)" },
                  { id: "global", label: "Europe & N. America" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    filter === tab.id
                      ? "bg-[#0f233a] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#faf9f6] text-xs uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Destination</th>
                  <th className="px-5 py-3.5 font-semibold">Region</th>
                  <th className="px-5 py-3.5 font-semibold">Gateway Port</th>
                  <th className="px-5 py-3.5 font-semibold">Freight Mode</th>
                  <th className="px-5 py-3.5 font-semibold">Compatible Products</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {visibleMarkets.map((market) => (
                  <tr
                    key={market.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-bold text-[#0f233a]">
                      {market.country}
                      <span className="ml-2 font-mono text-xs font-normal text-slate-500">
                        {market.code}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {market.region}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {market.corridor_port}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-medium text-[#14532d]">
                      {market.transit_days}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {market.top_commodities}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
