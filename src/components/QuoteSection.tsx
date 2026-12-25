"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import type { CompanyProfile, Product } from "@/types/trade";

interface QuoteSectionProps {
  company: CompanyProfile;
  products: Product[];
  selectedCommodity: string;
  onCommodityChange: (commodity: string) => void;
}

interface InquiryReceipt {
  referenceId: string;
  summary: {
    companyName: string;
    contactName: string;
    email: string;
    destinationPort: string;
    commodity: string;
    quantityMt: string;
    incoterm: string;
  };
}

export function QuoteSection({
  company,
  products,
  selectedCommodity,
  onCommodityChange,
}: QuoteSectionProps) {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [destinationPort, setDestinationPort] = useState("Jebel Ali, Dubai (UAE)");
  const [quantityMt, setQuantityMt] = useState("1 x 20ft FCL (~25 MT)");
  const [incoterm, setIncoterm] = useState("CIF");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);

  const commodity =
    selectedCommodity || products[0]?.name || "Basmati & Non-Basmati Rice";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          destinationPort,
          commodity,
          quantityMt,
          incoterm,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit request.");
      } else {
        setReceipt(data as InquiryReceipt);
      }
    } catch {
      setErrorMsg("Network error submitting quote request. Please email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quote"
      className="border-t border-white/10 bg-[#0b0f14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details from AD OVERSEAS PDF */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#f5883b]">
              Trade Desk · Direct Export RFQ
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Partner With AD Overseas
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Request FOB Mundra/JNPT or CIF destination pricing, private-label
              bag specs, or reefer container schedules. Coordinated from Nagpur
              and our Dubai hub, {company.dubai_entity}.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/10 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                <div>
                  <p className="font-semibold text-white">Nagpur Headquarters</p>
                  <p className="mt-0.5 text-slate-400">{company.hq_address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                <div>
                  <p className="font-semibold text-white">Direct Trade Lines</p>
                  <p className="mt-0.5 font-mono text-slate-300">
                    {company.phone_primary} / {company.phone_secondary}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                <div>
                  <p className="font-semibold text-white">Export Desk Email</p>
                  <p className="mt-0.5 text-slate-300">
                    <a
                      href={`mailto:${company.primary_email}`}
                      className="underline decoration-white/20 underline-offset-4 hover:text-white"
                    >
                      {company.primary_email}
                    </a>{" "}
                    ·{" "}
                    <a
                      href={`mailto:${company.secondary_email}`}
                      className="underline decoration-white/20 underline-offset-4 hover:text-white"
                    >
                      {company.secondary_email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#121821] p-6 sm:p-8">
              {receipt ? (
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>RFQ Prepared · Ref {receipt.referenceId}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Export Inquiry Ready for {receipt.summary.commodity}
                  </h3>
                  <p className="text-sm text-slate-300">
                    Your inquiry specification has been validated. Click below to
                    dispatch directly to{" "}
                    <span className="font-mono text-white">
                      {company.primary_email}
                    </span>{" "}
                    or submit another shipment request.
                  </p>
                  <div className="rounded-xl border border-white/10 bg-[#0b0f14] p-4 font-mono text-xs text-slate-300 space-y-1">
                    <p>Buyer: {receipt.summary.contactName} ({receipt.summary.companyName})</p>
                    <p>Destination: {receipt.summary.destinationPort} ({receipt.summary.incoterm})</p>
                    <p>Volume: {receipt.summary.quantityMt}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`mailto:${company.primary_email}?subject=${encodeURIComponent(
                        `[${receipt.referenceId}] Export RFQ - ${receipt.summary.commodity}`
                      )}&body=${encodeURIComponent(
                        `Reference: ${receipt.referenceId}\nCompany: ${receipt.summary.companyName}\nContact: ${receipt.summary.contactName}\nCommodity: ${receipt.summary.commodity}\nVolume: ${receipt.summary.quantityMt}\nIncoterm: ${receipt.summary.incoterm}\nDestination Port: ${receipt.summary.destinationPort}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#e86a17] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#d55d0e]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-name"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Contact Name *
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Tariq Al-Mansoor"
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e86a17] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-company"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Company / Importer
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Gulf Fresh Trading LLC"
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e86a17] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-email"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Business Email *
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e86a17] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-port"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Destination Port
                      </label>
                      <input
                        id="rfq-port"
                        type="text"
                        value={destinationPort}
                        onChange={(e) => setDestinationPort(e.target.value)}
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white focus:border-[#e86a17] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="flex flex-col gap-2 sm:col-span-1">
                      <label
                        htmlFor="rfq-commodity"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Commodity *
                      </label>
                      <select
                        id="rfq-commodity"
                        value={commodity}
                        onChange={(e) => {
                          onCommodityChange(e.target.value);
                          setReceipt(null);
                        }}
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3 py-2.5 text-sm text-white focus:border-[#e86a17] focus:outline-none"
                      >
                        {products.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-qty"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Container / Volume
                      </label>
                      <input
                        id="rfq-qty"
                        type="text"
                        value={quantityMt}
                        onChange={(e) => setQuantityMt(e.target.value)}
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white focus:border-[#e86a17] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-incoterm"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Incoterm
                      </label>
                      <select
                        id="rfq-incoterm"
                        value={incoterm}
                        onChange={(e) => setIncoterm(e.target.value)}
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3 py-2.5 text-sm text-white focus:border-[#e86a17] focus:outline-none"
                      >
                        <option value="CIF">CIF (Cost, Insurance, Freight)</option>
                        <option value="FOB">FOB (Mundra / JNPT)</option>
                        <option value="CFR">CFR</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="rfq-notes"
                      className="text-xs font-semibold text-slate-300"
                    >
                      Grade, Packaging &amp; Certification Requirements
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify bag weight (e.g. 25 kg PP, private label), inspection (SGS/Phytosanitary), or target delivery schedule."
                      className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#e86a17] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-slate-400">
                      Responds within 1 business day from Nagpur / Dubai desk
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#e86a17] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d55d0e] active:scale-[0.98] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? "Generating RFQ..." : "Submit Export RFQ"}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
