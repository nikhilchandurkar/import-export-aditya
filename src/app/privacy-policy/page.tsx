import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getBusinessProfile } from "@/lib/db";
import { Navbar } from "@/components/Navbar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Asha Infinity Global collects, uses, and protects business enquiry and contact data.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default async function PrivacyPolicyPage() {
  const business = await getBusinessProfile();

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
                  1. Information We Collect
                </h2>
                <p className="mt-2">
                  When you submit a quotation request or contact our trade desk,
                  we collect only the business information you voluntarily
                  provide: full name, company name, business email address,
                  phone or WhatsApp number, destination port, product
                  interests, quantity, Incoterms, and shipment notes.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-[#0b2a4a]">
                  2. How We Use Business Enquiries
                </h2>
                <p className="mt-2">
                  Submitted enquiry details are used strictly to prepare
                  commercial quotations, coordinate export specifications, and
                  communicate regarding import-export orders or freight
                  coordination. We do not sell or rent contact details to third
                  parties.
                </p>
              </section>

              <section>
                <h2 className="text-base font-bold text-[#0b2a4a]">
                  3. Data Storage &amp; Contact Rights
                </h2>
                <p className="mt-2">
                  Enquiry records are stored securely on managed PostgreSQL
                  infrastructure. To update or request deletion of an enquiry
                  you previously submitted, email{" "}
                  <a
                    href={`mailto:${business.email}`}
                    className="font-semibold text-[#0b2a4a] underline"
                  >
                    {business.email}
                  </a>{" "}
                  or call {business.phone_display} /{" "}
                  {business.secondary_phone_display || "+91 7666121956"}.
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
