"use client";

import { useMemo, useState } from "react";
import { Building2, Compass, Globe2, Ship } from "lucide-react";
import type { CompanyProfile, ExportMarket } from "@/types/trade";

interface GlobalCorridorSectionProps {
  company: CompanyProfile;
  markets: ExportMarket[];
}

export function GlobalCorridorSection({
  company,
  markets,
}: GlobalCorridorSectionProps) {
  const [filter, setFilter] = useState<"all" | "active" | "expanding">("all");

  const visibleMarkets = useMemo(() => {
    if (filter === "all") return markets;
    return markets.filter((m) => m.status === filter);
  }, [markets, filter]);

  return (
    <section
      id="markets"
      className="border-t border-white/10 bg-[#0d131a] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Dubai Hub & IMEC Corridor Narrative */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
              <Building2 className="h-3.5 w-3.5 text-[#e86a17]" />
              <span>Dubai Operations · {company.dubai_entity}</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Middle East Anchor &amp; IMEC Corridor Reach
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {company.dubai_role} From Mundra and JNPT ports in India to Jebel
              Ali in Dubai, we manage both exports from India and imports into
              regional wholesale markets.
            </p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <Ship className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                <span>
                  <strong className="text-white">GCC Primary Corridors:</strong>{" "}
                  UAE, Saudi Arabia, Qatar, Kuwait, and Oman with 3–10 day sea
                  transit.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                <span>
                  <strong className="text-white">
                    Europe &amp; North America Expansion:
                  </strong>{" "}
                  Diversifying into high-margin spices and aged 1121 Basmati
                  along the India–Middle East–Europe corridor.
                </span>
              </div>
            </div>
          </div>

          {/* Right: Clean Vector Corridor Diagram */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#121821] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Trade Route Telemetry · IMEC &amp; GCC Sea Lanes
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Mundra / JNPT Active
                </span>
              </div>

              <svg
                viewBox="0 0 680 210"
                className="mt-4 w-full h-auto"
                role="img"
                aria-label="Maritime trade corridor from Nagpur and Mundra in India to Jebel Ali Dubai and onwards to Europe"
              >
                <defs>
                  <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#e86a17" />
                    <stop offset="55%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>

                {/* Subtle grid lines */}
                <line x1="20" y1="105" x2="660" y2="105" stroke="#1e293b" strokeDasharray="4 4" />
                <line x1="170" y1="20" x2="170" y2="190" stroke="#1e293b" strokeDasharray="4 4" />
                <line x1="365" y1="20" x2="365" y2="190" stroke="#1e293b" strokeDasharray="4 4" />
                <line x1="540" y1="20" x2="540" y2="190" stroke="#1e293b" strokeDasharray="4 4" />

                {/* Connecting Trade Paths */}
                <path
                  d="M 70 130 Q 120 130, 175 110 T 360 95 T 520 80 T 625 55"
                  fill="none"
                  stroke="url(#routeGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 360 95 Q 400 140, 460 155"
                  fill="none"
                  stroke="#e86a17"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />

                {/* Hub Nodes */}
                <g>
                  <circle cx="70" cy="130" r="8" fill="#e86a17" />
                  <circle cx="70" cy="130" r="14" fill="#e86a17" fillOpacity="0.18" />
                  <text x="70" y="162" textAnchor="middle" fill="#f4f1ea" fontSize="11" fontWeight="600">
                    Nagpur HQ
                  </text>
                  <text x="70" y="177" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                    10,000+ Farms
                  </text>
                </g>

                <g>
                  <circle cx="175" cy="110" r="7" fill="#f59e0b" />
                  <text x="175" y="142" textAnchor="middle" fill="#f4f1ea" fontSize="11" fontWeight="600">
                    Mundra / JNPT
                  </text>
                  <text x="175" y="157" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                    Reefer &amp; FCL Gate
                  </text>
                </g>

                <g>
                  <circle cx="360" cy="95" r="9" fill="#f59e0b" />
                  <circle cx="360" cy="95" r="16" fill="#f59e0b" fillOpacity="0.18" />
                  <text x="360" y="64" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">
                    Jebel Ali · Dubai
                  </text>
                  <text x="360" y="78" textAnchor="middle" fill="#f5883b" fontSize="9.5">
                    Valor Associates LLC
                  </text>
                </g>

                <g>
                  <circle cx="460" cy="155" r="6" fill="#e86a17" />
                  <text x="460" y="180" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                    KSA · Qatar · Kuwait · Oman
                  </text>
                </g>

                <g>
                  <circle cx="520" cy="80" r="6" fill="#38bdf8" />
                  <text x="520" y="106" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                    Haifa / Piraeus
                  </text>
                </g>

                <g>
                  <circle cx="625" cy="55" r="7" fill="#38bdf8" />
                  <text x="615" y="34" textAnchor="middle" fill="#f4f1ea" fontSize="11" fontWeight="600">
                    EU &amp; N. America
                  </text>
                  <text x="615" y="82" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                    Spices &amp; Basmati
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Markets Table / Control */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Globe2 className="h-4 w-4 text-[#e86a17]" />
              <span>Export Lanes &amp; Port Transit Matrix</span>
            </h3>
            <div className="flex gap-2">
              {(
                [
                  { id: "all", label: "All Markets" },
                  { id: "active", label: "Active GCC" },
                  { id: "expanding", label: "Expanding Global" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    filter === tab.id
                      ? "bg-[#e86a17] text-white"
                      : "border border-white/10 bg-[#121821] text-slate-300 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-[#121821]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.02] text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Destination</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Gateway Port</th>
                  <th className="px-5 py-3.5 font-semibold">Transit Window</th>
                  <th className="px-5 py-3.5 font-semibold">Key Commodities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {visibleMarkets.map((market) => (
                  <tr
                    key={market.id}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4 font-semibold text-white">
                      {market.country}
                      <span className="ml-2 font-mono text-xs font-normal text-slate-500">
                        {market.code}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          market.status === "active"
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                            : "bg-sky-500/15 text-sky-300 border border-sky-500/30"
                        }`}
                      >
                        {market.status === "active" ? "Active" : "Expanding"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      {market.corridor_port}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-300">
                      {market.transit_days}
                    </td>
                    <td className="px-5 py-4 text-slate-400">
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
