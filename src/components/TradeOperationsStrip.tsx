"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  Handshake,
  SearchCheck,
  Ship,
  Tag,
} from "lucide-react";

interface TradeOperationsStripProps {
  onSelectCorridor?: (commodity: string, destinationPort: string) => void;
}

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Product Requirement",
    summary:
      "Share your commodity category, quantity, preferred packing, and destination market.",
    detail:
      "Our Nagpur desk reviews product specifications, grade expectations, and delivery timelines prior to supplier alignment.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Sourcing & Specifications",
    summary:
      "Identification and alignment with suitable growers, mills, or manufacturers in India.",
    detail:
      "We coordinate sorting, grading formats, and moisture or technical checks aligned to buyer requirements.",
    icon: SearchCheck,
  },
  {
    step: "03",
    title: "Commercial Quotation",
    summary:
      "Formal quotation prepared outlining pricing basis, packing, and shipping mode options.",
    detail:
      "Indicative or formal offers under EXW, FOB, or CIF terms tailored to container or air freight selection.",
    icon: Tag,
  },
  {
    step: "04",
    title: "Confirmation & Documentation",
    summary:
      "Preparation and coordination of commercial invoices, packing lists, and trade paperwork.",
    detail:
      "Includes Certificate of Origin coordination and applicable phytosanitary or inspection documentation.",
    icon: FileCheck2,
  },
  {
    step: "05",
    title: "Shipment Coordination",
    summary:
      "Container, air cargo, or domestic transport coordination alongside customs clearance.",
    detail:
      "Pre-dispatch loading updates and coordination with licensed freight forwarders and customs brokers.",
    icon: Ship,
  },
  {
    step: "06",
    title: "Delivery & Follow-Up",
    summary:
      "Handover of transport documents and consistent buyer communication through arrival.",
    detail:
      "Direct desk follow-up on Bill of Lading or Air Waybill documentation and post-delivery support.",
    icon: Handshake,
  },
] as const;

const INDICATIVE_REFERENCES = [
  {
    title: "Shipping Modes & Container Formats",
    body: "Sea Freight (FCL and LCL), Air Freight for time-sensitive cargo, and domestic road movement. Dry containers, high-cube units, reefer units for perishables, and open-top/flat-rack configurations are arranged based on cargo type and booking confirmation.",
  },
  {
    title: "Incoterms Discussed",
    body: "Commercial offers can be structured under EXW (Ex Works), FOB (Free On Board), or CIF (Cost, Insurance & Freight) subject to mutual agreement and destination port coverage.",
  },
  {
    title: "Standard Export Documentation",
    body: "Commercial Invoice, Packing List, Shipping Bill coordination, Certificate of Origin, and applicable agricultural phytosanitary or inspection documents.",
  },
] as const;

export function TradeOperationsStrip({
  onSelectCorridor,
}: TradeOperationsStripProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showIndicativeRef, setShowIndicativeRef] = useState(false);

  const activeStage = PROCESS_STAGES[activeIdx] ?? PROCESS_STAGES[0];
  const ActiveIcon = activeStage.icon;
  const progressPct = ((activeIdx + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section
      id="process"
      className="border-t border-[#E1E6EA] bg-[#F7F8F8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-[#E1E6EA] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
              How We Work
            </p>
            <h2 className="heading-section mt-2 text-[#081E32]">
              Structured Export Execution
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#586675]">
              A disciplined six-stage workflow from initial commodity enquiry to
              export paperwork and coordinated dispatch.
            </p>
          </div>

          <Link
            href="/logistics"
            prefetch={false}
            className="group inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-[#081E32] transition-colors hover:text-[#163B56] lg:self-auto"
          >
            <span>Freight &amp; Documentation Guide</span>
            <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Desktop Progressive Line & 6-Stage Interactive Stepper / Mobile Vertical */}
        <div className="mt-10">
          <div className="hidden lg:block">
            <div className="mb-4 h-[2px] w-full bg-[#E1E6EA]">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-[#B8924A] transition-[width] duration-350 ease-out"
              />
            </div>
          </div>

          <div className="relative border-l-2 border-[#E1E6EA] pl-4 space-y-3 lg:space-y-0 lg:border-l-0 lg:pl-0 lg:grid lg:grid-cols-6 lg:gap-3">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const active = idx === activeIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-current={active ? "step" : undefined}
                  className={`relative flex w-full flex-col items-start rounded-md border p-4 text-left transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081E32]/40 ${
                    active
                      ? "border-[#081E32] bg-[#081E32] text-white shadow-sm"
                      : "border-[#E1E6EA] bg-white text-[#17232D] hover:border-[#163B56]/40"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-5 h-2.5 w-2.5 rounded-full border-2 lg:hidden ${
                      active
                        ? "border-[#081E32] bg-[#B8924A]"
                        : "border-[#E1E6EA] bg-white"
                    }`}
                  />
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        active ? "text-[#B8924A]" : "text-[#586675]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        active ? "text-[#B8924A]" : "text-[#586675]"
                      }`}
                    />
                  </div>
                  <span className="mt-3 font-heading text-sm font-semibold leading-snug">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Panel */}
        <div
          key={activeStage.step}
          className="animate-rise-fade mt-6 rounded-lg border border-[#E1E6EA] bg-white p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="flex items-start gap-4 lg:col-span-8">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#081E32] text-[#B8924A]">
                <ActiveIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs font-semibold text-[#B8924A]">
                  Stage {activeStage.step}
                </p>
                <h3 className="mt-1 font-heading text-xl font-semibold text-[#081E32]">
                  {activeStage.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#17232D]">
                  {activeStage.summary}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#586675]">
                  {activeStage.detail}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {onSelectCorridor ? (
                <button
                  type="button"
                  onClick={() => onSelectCorridor("Coconut", "")}
                  className="inline-flex items-center gap-2 rounded bg-[#081E32] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                >
                  <span>Start an Enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                </button>
              ) : (
                <Link
                  href="/#contact"
                  prefetch={false}
                  className="inline-flex items-center gap-2 rounded bg-[#081E32] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                >
                  <span>Start an Enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Clean Expandable Indicative Freight & Documentation Accordion */}
        <div className="mt-4 rounded-lg border border-[#E1E6EA] bg-white">
          <button
            type="button"
            aria-expanded={showIndicativeRef}
            onClick={() => setShowIndicativeRef((prev) => !prev)}
            className="flex w-full items-center justify-between px-6 py-4 text-left"
          >
            <div>
              <span className="font-heading text-sm font-semibold text-[#081E32]">
                Indicative Freight Formats, Incoterms &amp; Documentation
              </span>
              <span className="mt-0.5 block text-xs text-[#586675]">
                General trade reference only — confirmed details are issued per
                quotation
              </span>
            </div>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#586675] transition-transform duration-300 ${
                showIndicativeRef ? "rotate-180 text-[#081E32]" : ""
              }`}
            />
          </button>

          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              showIndicativeRef
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="grid grid-cols-1 gap-6 border-t border-[#E1E6EA] px-6 py-6 md:grid-cols-3">
                {INDICATIVE_REFERENCES.map((ref) => (
                  <div key={ref.title}>
                    <h4 className="font-heading text-sm font-semibold text-[#081E32]">
                      {ref.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#586675]">
                      {ref.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
