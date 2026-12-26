import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getBusinessProfile } from "@/lib/db";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Asha Infinity Global handles business enquiry and contact requests.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="h-5 w-5 text-[#15803d]" />
              <span className="font-mono text-xs font-semibold text-slate-500">
                GSTIN: {business.gst_number}
              </span>
            </div>

            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Effective for {business.name} ({business.domain})
            </p>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600">
              <section>
                <h2 className="text-base font-bold text-[#0b2a4a]">
                  1. Information Shared in Enquiries
                </h2>
                <p className="mt-2">
                  When you prepare a quotation request or message our trade
                  desk, only the business contact and product details you enter
                  (name, company, email, phone, destination port, quantity, and
                  notes) are formatted for communication via WhatsApp, email, or
                  our designated enquiry handler.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-[#0b2a4a]">
                  2. How Enquiries Are Used
                </h2>
                <p className="mt-2">
                  Submitted enquiry details are used strictly to prepare
                  commercial quotations, coordinate export specifications, and
                  respond regarding import-export orders or freight
                  coordination. We do not sell or rent contact details to third
                  parties.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-[#0b2a4a]">
                  3. Contact &amp; Corrections
                </h2>
                <p className="mt-2">
                  For any privacy request or enquiry follow-up, email{" "}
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
                  , or call {business.phone_display} /{" "}
                  {business.secondary_phone_display}.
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
