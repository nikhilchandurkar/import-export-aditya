import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck2, Info, Plane, Ship, Truck } from "lucide-react";
import { getBusinessProfile } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { TradeOperationsStrip } from "@/components/TradeOperationsStrip";

export const metadata: Metadata = {
  title: "Export Process, Logistics & Freight Reference",
  description:
    "Overview of Asha Infinity Global's export execution workflow, indicative sea/air/road shipping modes, Incoterms (EXW, FOB, CIF), and trade documentation coordination.",
  alternates: {
    canonical: "/logistics",
  },
};

export default function LogisticsPage() {
  const business = getBusinessProfile();

  return (
    <>
      <Navbar business={business} />

      <main className="flex-1 bg-white">
        <div className="border-b border-[#E1E6EA] bg-[#F7F8F8] py-4">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[#586675]">
              <Link href="/" prefetch={false} className="hover:text-[#081E32]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#081E32]">
                Logistics &amp; Freight
              </span>
            </nav>
          </div>
        </div>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                Logistics Coordination
              </p>
              <h1 className="heading-section mt-2 text-[#081E32]">
                Freight Modes, Packing &amp; Documentation
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#586675]">
                {business.name} coordinates transport and paperwork from India
                across ocean, air, and road channels tailored to product type
                and destination rules.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-md border border-[#E1E6EA] bg-[#F7F8F8] p-4 text-xs leading-relaxed text-[#586675]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                <p>
                  <strong className="text-[#081E32]">Indicative Guidance:</strong>{" "}
                  Container configurations, transit schedules, and shipping terms
                  depend on commodity density, seasonal availability, and
                  confirmed carrier bookings issued at the time of quotation.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-lg border border-[#E1E6EA] bg-white p-7">
                <Ship className="h-6 w-6 text-[#B8924A]" />
                <h2 className="mt-4 font-heading text-lg font-semibold text-[#081E32]">
                  Sea Freight (FCL &amp; LCL)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#586675]">
                  Full Container Load (dry, high-cube, reefer, open-top, or
                  flat-rack) and Less-than-Container Load consolidation
                  coordinated through licensed forwarders.
                </p>
              </div>

              <div className="rounded-lg border border-[#E1E6EA] bg-white p-7">
                <Plane className="h-6 w-6 text-[#B8924A]" />
                <h2 className="mt-4 font-heading text-lg font-semibold text-[#081E32]">
                  Air Freight
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#586675]">
                  Arranged for perishable fresh produce, commercial evaluation
                  samples, and priority industrial or electrical components.
                </p>
              </div>

              <div className="rounded-lg border border-[#E1E6EA] bg-white p-7">
                <Truck className="h-6 w-6 text-[#B8924A]" />
                <h2 className="mt-4 font-heading text-lg font-semibold text-[#081E32]">
                  Road &amp; Inland Movement
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#586675]">
                  Inland haulage coordination from Nagpur and Indian sourcing
                  belts to departure port terminals and domestic sites.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-lg border border-[#E1E6EA] bg-[#F7F8F8] p-7 sm:p-9">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8924A]">
                    <FileCheck2 className="h-4 w-4" />
                    <span>Trade Paperwork &amp; Incoterms</span>
                  </div>
                  <h2 className="mt-2 font-heading text-2xl font-semibold text-[#081E32]">
                    Documentation Support Included in Coordination
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#586675]">
                    Commercial Invoices, Packing Lists, Shipping Bill
                    coordination, Certificate of Origin, and applicable
                    phytosanitary or inspection documents aligned with EXW, FOB,
                    or CIF quotation terms.
                  </p>
                </div>

                <Link
                  href="/#contact"
                  prefetch={false}
                  className="inline-flex shrink-0 items-center gap-2 rounded bg-[#081E32] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                >
                  <span>Discuss a Shipment</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <TradeOperationsStrip />
      </main>

      <footer className="border-t border-white/10 bg-[#081E32] py-8 text-xs text-slate-300">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            <strong className="text-white">{business.name}</strong> ·{" "}
            {business.address_full}
          </p>
          <p className="font-mono text-[#B8924A]">
            GSTIN: {business.gst_number}
          </p>
        </div>
      </footer>
    </>
  );
}
