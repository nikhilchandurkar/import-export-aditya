"use client";

import { useState } from "react";
import { LottieAnimation } from "@/components/LottieAnimation";
import {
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
        title: "Product Requirement",
        summary:
          "Share technical BOQ, ratings, dimensions, quantities, and delivery country.",
        detail:
          "Structured review of commercial, electrical, or structural utility requirements.",
        icon: ClipboardCheck,
      },
      {
        num: "02",
        title: "Sourcing & Specification",
        summary:
          "Vendor matching for switchgear, cables, hardware, or galvanized utility poles.",
        detail:
          "Dimensional checks, coating review, and sea-worthy protective wooden crating specs.",
        icon: SearchCheck,
      },
      {
        num: "03",
        title: "Commercial Quotation",
        summary:
          "Formal EXW, FOB, or CIF export quotation aligned to your schedule.",
        detail:
          "Covers unit pricing, palletization/bundling, and heavy container transport options.",
        icon: BadgeDollarSign,
      },
      {
        num: "04",
        title: "Confirmation & Docs",
        summary:
          "HSN-classified invoices, technical spec checklists, and packing lists.",
        detail:
          "Organized export clearance paperwork prior to factory dispatch.",
        icon: FileCheck2,
      },
      {
        num: "05",
        title: "Shipment Coordination",
        summary:
          "Container stuffing, open-top/flat-rack loading, or air freight dispatch.",
        detail:
          "Coordinated bracing and pre-dispatch verification photos from our desk.",
        icon: Ship,
      },
      {
        num: "06",
        title: "Delivery & Follow-Up",
        summary:
          "Complete document handover and responsive post-dispatch communication.",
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

  return (
    <section
      id="trade-routes"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              6-Step Export &amp; Logistics Process
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Clear end-to-end execution from requirement review to dispatch —
              switch divisions or click any stage below to inspect how orders
              are coordinated.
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
                  onClick={() => {
                    setDivisionId(div.id);
                    setActiveStepIdx(0);
                  }}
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

        {/* Horizontal 6-Step Timeline (Responsive 2/3/6 columns) */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {division.steps.map((step, idx) => {
            const Icon = step.icon;
            const active = idx === activeStepIdx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                className={`group flex flex-col items-start rounded-xl border p-3.5 text-left transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b2a4a]/40 ${
                  active
                    ? "border-[#0b2a4a] bg-[#0b2a4a] text-white shadow-sm"
                    : "border-slate-200 bg-slate-50/70 text-[#0b2a4a] hover:border-[#0b2a4a]/40 hover:bg-white"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold ${
                      active ? "text-amber-300" : "text-[#c83226]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <Icon
                    className={`h-4 w-4 ${
                      active ? "text-white" : "text-slate-400 group-hover:text-[#0b2a4a]"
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

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Selected Stage Details & ISO Container Presets */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-7 sm:p-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0b2a4a] text-white">
                  <CurrentStepIcon className="h-5 w-5 text-amber-300" />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold text-[#c83226]">
                    Stage {currentStep.num} · {division.label}
                  </span>
                  <h3 className="mt-0.5 text-lg font-extrabold text-[#0b2a4a]">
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
                <p className="text-xs font-bold text-[#0b2a4a]">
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
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                        active
                          ? "border-[#0b2a4a] bg-white text-[#0b2a4a] shadow-2xs ring-1 ring-[#0b2a4a]/20"
                          : "border-slate-200 bg-white/60 text-slate-600 hover:bg-white hover:text-[#0b2a4a]"
                      }`}
                    >
                      <ModeIcon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#c83226]" : "text-slate-400"
                        }`}
                      />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3.5 text-xs">
                <p className="font-mono font-bold text-[#0b2a4a]">
                  {activeFreight.loadSpec}
                </p>
                <p className="mt-1 text-slate-600">{activeFreight.note}</p>
              </div>
            </div>
          </div>

          {/* Right: Export Paperwork & Direct CTA */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5 sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b2a4a] text-white">
                  <ClipboardCheck className="h-5 w-5 text-amber-300" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[#0b2a4a]">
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
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs font-semibold text-[#0b2a4a]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
                  <LottieAnimation
                    src="/animations/shipment.json"
                    className="h-18 w-18"
                    ariaLabel="Export shipment dispatch animation"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0b2a4a]">
                    Looking for a reliable sourcing partner in India?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Share your product quantity and destination port to receive a
                    formal quotation from Nagpur.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectCorridor(division.defaultCommodity, "")}
                className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b2a4a] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#133b66] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b2a4a]/40"
              >
                <span>Start Shipment Enquiry</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
