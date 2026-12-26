import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { getBusinessProfile } from "@/lib/db";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Commercial quotation and international trade terms for Asha Infinity Global.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  const business = getBusinessProfile();

  return (
    <>
      <Navbar business={business} />
      <main className="flex-1 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b2a4a] hover:text-[#c83226]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-4 flex items-center gap-2.5">
              <FileText className="h-5 w-5 text-[#c83226]" />
              <span className="font-mono text-xs font-semibold text-slate-500">
                GSTIN: {business.gst_number}
              </span>
            </div>

            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {business.name} · Nagpur, {business.address_state}, India
            </p>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600">
              <section>
                <h2 className="text-base font-bold text-[#0b2a4a]">
                  1. Quotations &amp; Commercial Offers
                </h2>
                <p className="mt-2">
                  Website product listings and container capacity notes are for
                  general B2B reference. Final pricing, grade specifications,
                  minimum order quantities, and dispatch schedules are governed
                  exclusively by formal Proforma Invoices and signed sales
                  contracts issued by {business.name}.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-[#0b2a4a]">
                  2. Incoterms &amp; Destination Compliance
                </h2>
                <p className="mt-2">
                  Shipments may be quoted under EXW, FOB, CIF, or mutually
                  agreed terms. Buyers are responsible for confirming local
                  import permits and regulatory clearances in their destination
                  country prior to shipment booking.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-[#0b2a4a]">
                  3. Jurisdiction &amp; Contact
                </h2>
                <p className="mt-2">
                  All commercial matters are administered from our registered
                  office at {business.address_full}. Queries may be addressed to{" "}
                  <a
                    href={`mailto:${business.email}`}
                    className="font-semibold text-[#0b2a4a] underline"
                  >
                    {business.email}
                  </a>{" "}
                  or{" "}
                  <a
                    href={`mailto:${business.direct_email}`}
                    className="font-semibold text-[#0b2a4a] underline"
                  >
                    {business.direct_email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t border-slate-800 bg-[#0b2a4a] py-6 text-center text-xs text-slate-300">
        {business.name} · {business.address_city}, {business.address_state}, India
      </footer>
    </>
  );
}
