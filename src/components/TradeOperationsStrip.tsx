"use client";

import { useState } from "react";
import {
  Anchor,
  ArrowRight,
  BadgeDollarSign,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  FileCheck2,
  Handshake,
  Leaf,
  Package,
  Plane,
  SearchCheck,
  Ship,
  Truck,
} from "lucide-react";
import { LottieAnimation } from "@/components/LottieAnimation";

interface TradeOperationsStripProps {
  onSelectCorridor: (commodity: string, destinationPort: string) => void;
}

const DIVISIONS = [
  {
    id: "agri",
    label: "Agri & Food Exports",
    icon: Leaf,
    defaultCommodity: "Coconut",
    steps: [
      {
        num: "01",
        title: "Product Requirement",
        summary:
          "Share your product category, desired grade, quantity, and destination port.",
        detail:
          "Initial requirement review from Nagpur covering seasonal availability and packing specs.",
        icon: ClipboardCheck,
      },
      {
        num: "02",
        title: "Sourcing & Specification",
        summary:
          "Verified supplier, mill, or packhouse matching across Indian producing belts.",
        detail:
          "Moisture, sizing, sorting, and ventilated or multiwall export packaging alignment.",
        icon: SearchCheck,
      },
      {
        num: "03",
        title: "Commercial Quotation",
        summary:
          "Clear offer issued under requested Incoterms (EXW, FOB, or CIF).",
        detail:
          "Transparent breakdown of product packing and coordinated freight options.",
        icon: BadgeDollarSign,
      },
      {
        num: "04",
        title: "Confirmation & Docs",
        summary:
          "Export paperwork prepared cleanly before cargo gate-in.",
        detail:
          "Commercial Invoice, Packing List, Certificate of Origin, and phytosanitary clearance.",
        icon: FileCheck2,
      },
      {
        num: "05",
        title: "Shipment Coordination",
        summary:
          "Pre-dispatch loading photos and Sea (FCL/LCL), Air, or Road booking.",
        detail:
          "Handled through vetted customs brokers and licensed shipping forwarders.",
        icon: Ship,
      },
      {
        num: "06",
        title: "Delivery & Follow-Up",
        summary:
          "Direct Bill of Lading / Air Waybill handover and regular desk updates.",
        detail:
          "Single point of contact via WhatsApp and email through cargo arrival.",
        icon: Handshake,
      },
    ],
    documents: [
      "Commercial Invoice & Packing List",
      "Certificate of Origin (Chamber / Export)",
      "Phytosanitary & Fumigation Documentation",
      "Pre-Dispatch Loading Photos via WhatsApp",
    ],
  },
  {
    id: "infra",
    label: "Electronics & Infrastructure",
    icon: Cpu,
    defaultCommodity: "Utility Poles & Infrastructure Supplies",
    steps: [
      {
        num: "01",
        title: "Technical Enquiry",
        summary:
          "Submit technical specifications, voltage ratings, pole heights, or BOM lists.",
        detail:
          "Requirement review by Asha Infinity Global's technical sourcing desk in Nagpur.",
        icon: ClipboardCheck,
      },
      {
        num: "02",
        title: "OEM & Mill Sourcing",
        summary:
          "Direct alignment with Indian electrical and galvanized steel manufacturers.",
        detail:
          "Material finish, coating standards, and component traceability confirmation.",
        icon: SearchCheck,
      },
      {
        num: "03",
        title: "Commercial Quotation",
        summary:
          "Proforma quotation detailing batch pricing, Incoterms, and crating format.",
        detail:
          "Options for 20ft/40ft container consolidation or break-bulk project cargo.",
        icon: BadgeDollarSign,
      },
      {
        num: "04",
        title: "Compliance & Docs",
        summary:
          "HSN-classified commercial invoices, packing lists, and inspection readiness.",
        detail:
          "Complete export file reviewed before factory dispatch.",
        icon: FileCheck2,
      },
      {
        num: "05",
        title: "Dispatch & Freight",
        summary:
          "Sea-worthy palletized or container loading via road and port gateways.",
        detail:
          "Coordinated Sea FCL/LCL and urgent air spares routing.",
        icon: Ship,
      },
      {
        num: "06",
        title: "Handover & Support",
        summary:
          "Final transport documents shared promptly upon port sailing.",
        detail:
          "Direct updates from Aditya Jumde's trade desk until final clearance.",
        icon: Handshake,
      },
    ],
    documents: [
      "HSN-Classified Commercial Invoice & Packing List",
      "Manufacturer Spec & Pre-Dispatch Checklist",
      "Sea-Worthy Crating & Pallet Verification",
      "Direct Bill of Lading / Air Waybill Handover",
    ],
  },
] as const;

const FREIGHT_MODES = [
  {
    id: "sea-20",
    label: "20ft Dry Container",
    loadSpec: "Standard ISO Payload: ~24–26 MT Grains / Packed Bags (~33 CBM)",
    note: "Best suited for dense cargo: Basmati & Non-Basmati Rice, Pulses, Cereals, and Bagged Spices.",
    icon: Ship,
  },
  {
    id: "sea-40",
    label: "40ft High-Cube",
    loadSpec: "Standard ISO Payload: ~26–28 MT Mixed Cargo (~76 CBM)",
    note: "Ideal for lighter volume cartons, FMCG shipments, mixed pallet loads, and Electrical Equipment.",
    icon: Package,
  },
  {
    id: "reefer",
    label: "Reefer (Chilled)",
    loadSpec: "Controlled Chilled Temps · Tender Coconut / Fruits / Onions",
    note: "Ventilated & temperature-controlled ocean containers preserving freshness for perishable produce.",
    icon: Truck,
  },
  {
    id: "air",
    label: "Air Cargo",
    loadSpec: "Fast Dispatch · Commercial Samples & High-Value Hardware",
    note: "Priority air freight for time-sensitive fresh produce, samples, and urgent electrical spares.",
    icon: Plane,
  },
] as const;

export function TradeOperationsStrip({
  onSelectCorridor,
}: TradeOperationsStripProps) {
  const [divisionId, setDivisionId] = useState<"agri" | "infra">("agri");
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [freightModeId, setFreightModeId] = useState<string>("sea-20");

  const division =
    DIVISIONS.find((d) => d.id === divisionId) ?? DIVISIONS[0];
  const currentStep = division.steps[activeStepIdx] ?? division.steps[0];
  const CurrentStepIcon = currentStep.icon;
  const activeFreight =
    FREIGHT_MODES.find((f) => f.id === freightModeId) ?? FREIGHT_MODES[0];

  const progressPercent = ((activeStepIdx + 1) / division.steps.length) * 100;

  return (
    <section
      id="trade-routes"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c83226]">
              Trade Workflow &amp; Dispatch
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#081F35] sm:text-4xl">
              6-Step Export &amp; Logistics Process
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Verified Central India dispatch from Nagpur across container ports
              and air cargo hubs — switch divisions or select any stage below.
            </p>
          </div>

          <div
            className="inline-flex rounded-xl border border-slate-200 bg-[#f5f7fa] p-1"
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
                  onClick={() => {
                    setDivisionId(div.id);
                    setActiveStepIdx(0);
                  }}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all duration-200 ${
                    active
                      ? "bg-[#081F35] text-white shadow-xs"
                      : "text-slate-600 hover:text-[#081F35]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{div.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SVG Animated India Sourcing -> Maritime/Air Gateway Map (Verified Geography Only) */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-[#081F35] p-5 text-white sm:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/40 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C6A15B]">
                <Anchor className="h-3.5 w-3.5" />
                <span>Verified Central India Dispatch Hub</span>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">
                Nagpur Sourcing Desk → Indian Port &amp; Air Gateways
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Strategically coordinated from Nagpur, Maharashtra across licensed
                inland haulage, Western Indian seaport FCL/LCL/Reefer terminals,
                and priority air cargo lanes worldwide under EXW, FOB, and CIF
                terms.
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-amber-200">
                  Origin: Nagpur (441001)
                </span>
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-sky-200">
                  Sea FCL · LCL · Reefer
                </span>
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-emerald-200">
                  Air &amp; Road Dispatch
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/10 bg-[#0b2a4a]/90 p-3 sm:p-4">
                <svg
                  viewBox="0 0 660 236"
                  role="img"
                  aria-label="Animated logistics flow from Nagpur sourcing hub to Indian seaport and air gateways for international export"
                  className="h-auto w-full"
                >
                  {/* Subtle lat/lon grid */}
                  <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                    <line x1="0" y1="59" x2="660" y2="59" />
                    <line x1="0" y1="118" x2="660" y2="118" />
                    <line x1="0" y1="177" x2="660" y2="177" />
                    <line x1="165" y1="0" x2="165" y2="236" />
                    <line x1="330" y1="0" x2="330" y2="236" />
                    <line x1="495" y1="0" x2="495" y2="236" />
                  </g>

                  {/* Base curves ending cleanly at pill left edge (x=476) */}
                  <path
                    d="M 110 124 Q 200 72 290 132"
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 110 124 Q 260 36 476 46"
                    fill="none"
                    stroke="rgba(56,189,248,0.22)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 290 132 Q 385 112 476 118"
                    fill="none"
                    stroke="rgba(198,161,91,0.22)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 290 132 Q 385 182 476 190"
                    fill="none"
                    stroke="rgba(52,211,153,0.22)"
                    strokeWidth="2"
                  />

                  {/* Animated freight lines */}
                  <path
                    d="M 110 124 Q 200 72 290 132"
                    fill="none"
                    stroke="#f87171"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    className="animate-route-dash"
                  />
                  <path
                    d="M 110 124 Q 260 36 476 46"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeDasharray="5 7"
                    className="animate-route-dash"
                  />
                  <path
                    d="M 290 132 Q 385 112 476 118"
                    fill="none"
                    stroke="#C6A15B"
                    strokeWidth="2.5"
                    strokeDasharray="7 7"
                    className="animate-route-dash"
                  />
                  <path
                    d="M 290 132 Q 385 182 476 190"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="2.2"
                    strokeDasharray="6 7"
                    className="animate-route-dash"
                  />

                  {/* Nagpur Node */}
                  <g transform="translate(110, 124)">
                    <circle
                      r="14"
                      fill="#c83226"
                      opacity="0.3"
                      className="animate-radar-pulse"
                    />
                    <circle r="7" fill="#c83226" stroke="#ffffff" strokeWidth="2" />
                    <text
                      x="0"
                      y="26"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      Nagpur Hub
                    </text>
                    <text
                      x="0"
                      y="41"
                      textAnchor="middle"
                      fill="#cbd5e1"
                      fontSize="9.5"
                    >
                      Sourcing &amp; QC Desk
                    </text>
                  </g>

                  {/* Indian Sea Gateway Node */}
                  <g transform="translate(290, 132)">
                    <circle r="6.5" fill="#C6A15B" stroke="#ffffff" strokeWidth="2" />
                    <text
                      x="0"
                      y="26"
                      textAnchor="middle"
                      fill="#fde68a"
                      fontSize="11"
                      fontWeight="700"
                    >
                      Indian Port Gateways
                    </text>
                    <text
                      x="0"
                      y="40"
                      textAnchor="middle"
                      fill="#cbd5e1"
                      fontSize="9.5"
                    >
                      Customs · FCL / Reefer
                    </text>
                  </g>

                  {/* Clean Pill Endpoints (Zero Overlap With Curves) */}
                  <g transform="translate(476, 30)">
                    <rect
                      x="0"
                      y="0"
                      width="164"
                      height="32"
                      rx="8"
                      fill="#081F35"
                      stroke="rgba(56,189,248,0.45)"
                      strokeWidth="1"
                    />
                    <circle cx="15" cy="16" r="4" fill="#38bdf8" />
                    <text
                      x="27"
                      y="20"
                      fill="#e0f2fe"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      Air Freight Lanes
                    </text>
                  </g>

                  <g transform="translate(476, 102)">
                    <rect
                      x="0"
                      y="0"
                      width="164"
                      height="32"
                      rx="8"
                      fill="#081F35"
                      stroke="rgba(198,161,91,0.5)"
                      strokeWidth="1"
                    />
                    <circle cx="15" cy="16" r="4" fill="#C6A15B" />
                    <text
                      x="27"
                      y="20"
                      fill="#fef3c7"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      Sea Export Corridors
                    </text>
                  </g>

                  <g transform="translate(476, 174)">
                    <rect
                      x="0"
                      y="0"
                      width="164"
                      height="32"
                      rx="8"
                      fill="#081F35"
                      stroke="rgba(52,211,153,0.45)"
                      strokeWidth="1"
                    />
                    <circle cx="15" cy="16" r="4" fill="#34d399" />
                    <text
                      x="27"
                      y="20"
                      fill="#d1fae5"
                      fontSize="10"
                      fontWeight="700"
                    >
                      Import Clearance Support
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Progressive 6-Step Timeline */}
        <div className="mt-10">
          <div className="hidden lg:block">
            <div className="relative mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#081F35] via-[#17466B] to-[#c83226] transition-[width] duration-400 ease-out"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {division.steps.map((step, idx) => {
              const Icon = step.icon;
              const active = idx === activeStepIdx;
              const passed = idx < activeStepIdx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`group flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081F35]/40 ${
                    active
                      ? "border-[#081F35] bg-[#081F35] text-white shadow-md -translate-y-0.5"
                      : passed
                      ? "border-[#17466B]/30 bg-white text-[#081F35] hover:border-[#081F35]"
                      : "border-slate-200 bg-[#f5f7fa] text-[#081F35] hover:border-[#17466B]/40 hover:bg-white"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        active ? "text-[#C6A15B]" : "text-[#c83226]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <Icon
                      className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${
                        active
                          ? "text-white"
                          : passed
                          ? "text-[#15803d]"
                          : "text-slate-400 group-hover:text-[#081F35]"
                      }`}
                    />
                  </div>
                  <span className="mt-2.5 text-xs font-bold leading-snug">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Selected Stage Details & ISO Container Presets */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f5f7fa] p-6 lg:col-span-7 sm:p-8">
            <div
              key={`${divisionId}-${currentStep.num}`}
              className="animate-hero-rise rounded-xl border border-slate-200 bg-white p-6 shadow-2xs"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#081F35] text-white">
                  <CurrentStepIcon className="h-5 w-5 text-[#C6A15B]" />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold text-[#c83226]">
                    Stage {currentStep.num} · {division.label}
                  </span>
                  <h3 className="mt-0.5 text-lg font-extrabold text-[#081F35]">
                    {currentStep.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-700">
                    {currentStep.summary}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {currentStep.detail}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#081F35]">
                  Container Load Reference &amp; Freight Options (EXW · FOB · CIF)
                </p>
                <span className="text-[11px] font-medium text-slate-500">
                  Standard ISO presets
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {FREIGHT_MODES.map((mode) => {
                  const ModeIcon = mode.icon;
                  const active = mode.id === freightModeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFreightModeId(mode.id)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all duration-200 ${
                        active
                          ? "border-[#081F35] bg-[#081F35] text-white shadow-xs"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#17466B]/40 hover:text-[#081F35]"
                      }`}
                    >
                      <ModeIcon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#C6A15B]" : "text-slate-400"
                        }`}
                      />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-xs">
                <p className="font-mono font-bold text-[#081F35]">
                  {activeFreight.loadSpec}
                </p>
                <p className="mt-1 leading-relaxed text-slate-600">
                  {activeFreight.note}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Export Paperwork & Direct CTA with Lottie Visual */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5 sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#081F35] text-white">
                  <ClipboardCheck className="h-5 w-5 text-[#C6A15B]" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[#081F35]">
                    Export Paperwork &amp; Checks Included
                  </h3>
                  <p className="text-xs text-slate-500">
                    {division.label} dispatch standards
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {division.documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#f5f7fa] p-3.5 text-xs font-semibold text-[#081F35]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-[#f5f7fa] p-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
                  <LottieAnimation
                    src="/animations/shipment.json"
                    className="h-18 w-18"
                    ariaLabel="Export shipment dispatch animation"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#081F35]">
                    Ready to discuss specs &amp; freight?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Share quantity and destination port for a quotation from our
                    Nagpur desk.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectCorridor(division.defaultCommodity, "")}
                className="group mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#081F35] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#17466B] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081F35]/40"
              >
                <span>Start Shipment Enquiry</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
