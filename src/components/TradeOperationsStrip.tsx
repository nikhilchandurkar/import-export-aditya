"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileCheck2,
  Globe2,
  Leaf,
  Package,
  Plane,
  Ship,
  Truck,
} from "lucide-react";

interface TradeOperationsStripProps {
  onSelectCorridor: (commodity: string, destinationPort: string) => void;
}

const DIVISIONS = [
  {
    id: "agri",
    label: "Agri & Food Cargo",
    icon: Leaf,
    defaultCommodity: "Coconut",
    dispatchHub: "Nagpur MIHAN ICD → Nhava Sheva / Mundra",
    cargoModes: ["20ft / 40ft Reefer FCL", "Dry Container FCL", "Air Cargo"],
    incoterms: "FOB · CIF · CNF",
    documents: [
      "APEDA / Phytosanitary Certificate",
      "Certificate of Origin (Chamber / DGFT)",
      "FSSAI & Fumigation Clearance",
      "Pre-Dispatch Moisture & Grade Report",
    ],
  },
  {
    id: "infra",
    label: "Electronics & Infra",
    icon: Cpu,
    defaultCommodity: "Utility Poles & Infrastructure Supplies",
    dispatchHub: "Nagpur Factory Yard → Nhava Sheva / Breakbulk",
    cargoModes: ["40ft High-Cube FCL", "Open-Top / Flat Rack", "Breakbulk"],
    incoterms: "EXW · FOB · CIF",
    documents: [
      "Factory Test & Galvanization Report",
      "IEC-Compliant Export Packing List",
      "HSN Harmonized Commercial Invoice",
      "Heavy-Duty Lashing & Sea-worthy Crating",
    ],
  },
] as const;

const CORRIDORS = [
  {
    id: "jebel-ali",
    port: "Jebel Ali, Dubai (UAE)",
    region: "GCC Hub",
    mode: "Sea FCL / LCL & Air",
    transit: "5–9 Days (Sea) · 1–2 Days (Air)",
    frequency: "Weekly Direct Sailings",
  },
  {
    id: "sohar",
    port: "Sohar / Muscat (Oman)",
    region: "Middle East",
    mode: "Sea FCL / Breakbulk",
    transit: "4–8 Days (Sea)",
    frequency: "Regular Feeder & Direct",
  },
  {
    id: "jeddah",
    port: "Dammam / Jeddah (KSA)",
    region: "Saudi Corridor",
    mode: "Reefer FCL & Project Cargo",
    transit: "9–14 Days (Sea)",
    frequency: "Weekly Containers",
  },
  {
    id: "rotterdam",
    port: "Rotterdam / Felixstowe (EU/UK)",
    region: "Europe",
    mode: "FCL & EU Compliant Air",
    transit: "20–26 Days (Sea)",
    frequency: "Scheduled Mainline",
  },
  {
    id: "port-klang",
    port: "Port Klang / Singapore (ASEAN)",
    region: "Southeast Asia",
    mode: "Sea FCL / LCL",
    transit: "7–11 Days (Sea)",
    frequency: "High-Frequency Liners",
  },
] as const;

export function TradeOperationsStrip({
  onSelectCorridor,
}: TradeOperationsStripProps) {
  const [divisionId, setDivisionId] = useState<"agri" | "infra">("agri");
  const [corridorId, setCorridorId] = useState<string>(CORRIDORS[0].id);

  const division =
    DIVISIONS.find((d) => d.id === divisionId) ?? DIVISIONS[0];
  const corridor =
    CORRIDORS.find((c) => c.id === corridorId) ?? CORRIDORS[0];

  return (
    <section
      id="trade-routes"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#c83226]">
              Interactive Export Dispatch Desk
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              How We Move Cargo From Nagpur to Your Port
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Select a trade division and destination corridor below to preview
              freight modes, transit flow, and export compliance checklists.
            </p>
          </div>

          <div
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
            role="tablist"
            aria-label="Select business division"
          >
            {DIVISIONS.map((div) => {
              const Icon = div.icon;
              const active = div.id === divisionId;
              return (
                <button
                  key={div.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDivisionId(div.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-[#0b2a4a] text-white shadow-xs"
                      : "text-slate-600 hover:text-[#0b2a4a]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{div.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Route Radar & Port Selector */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#0b2a4a] p-6 text-white shadow-sm lg:col-span-7 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
                  <Globe2 className="h-3.5 w-3.5" />
                  <span>Live Trade Corridor Preview</span>
                </span>
                <span className="font-mono text-xs text-slate-300">
                  {division.incoterms}
                </span>
              </div>

              {/* Animated Dispatch Flow Diagram */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#08203a] p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Origin Hub
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      Nagpur, Central India
                    </p>
                    <p className="text-[11px] text-slate-300">
                      {division.dispatchHub}
                    </p>
                  </div>

                  <div className="hidden flex-1 items-center px-3 sm:flex">
                    <svg
                      viewBox="0 0 180 28"
                      className="h-7 w-full"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <line
                        x1="4"
                        y1="14"
                        x2="176"
                        y2="14"
                        stroke="#475569"
                        strokeWidth="2"
                        strokeDasharray="6 4"
                        className="animate-route-dash"
                      />
                      <circle cx="8" cy="14" r="4" fill="#c83226" />
                      <circle cx="172" cy="14" r="4" fill="#22c55e" />
                    </svg>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      Target Destination
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      {corridor.port}
                    </p>
                    <p className="text-[11px] text-amber-300">
                      {corridor.transit}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-[11px] text-slate-200">
                  <div className="flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5 shrink-0 text-[#f87171]" />
                    <span className="truncate">Inland Haulage</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Ship className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                    <span className="truncate">{corridor.mode}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Plane className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    <span className="truncate">{corridor.frequency}</span>
                  </div>
                </div>
              </div>

              {/* Port Corridor Selector Buttons */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-slate-300">
                  Select Destination Port Corridor:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CORRIDORS.map((item) => {
                    const active = item.id === corridor.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCorridorId(item.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "bg-[#c83226] text-white shadow-xs"
                            : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
                        }`}
                      >
                        {item.port}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {division.cargoModes.map((m) => (
                  <span
                    key={m}
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200"
                  >
                    <Package className="h-3 w-3 text-amber-300" />
                    {m}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectCorridor(division.defaultCommodity, corridor.port)
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#0b2a4a] shadow-xs transition hover:bg-amber-300"
              >
                <span>Quote This Corridor</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Export Documentation & Compliance Checklist */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-5 sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b2a4a] text-white">
                  <FileCheck2 className="h-5 w-5 text-amber-300" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#c83226]">
                    Export Readiness
                  </p>
                  <h3 className="text-base font-extrabold text-[#0b2a4a]">
                    Documentation &amp; Compliance Handled
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Every {division.label} shipment dispatched from Nagpur includes
                coordinated verification before vessel loading:
              </p>

              <ul className="mt-5 space-y-3">
                {division.documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs font-semibold text-[#0b2a4a] shadow-2xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-[#0b2a4a]">
              <p className="font-bold">Direct Single-Desk Coordination</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                Pre-shipment inspection photos, packing specs, and Bill of
                Lading tracking shared directly via WhatsApp &amp; Email.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
