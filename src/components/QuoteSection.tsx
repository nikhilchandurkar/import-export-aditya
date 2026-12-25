"use client";

import { useState } from "react";
import { CheckCircle2, Copy, FileText, MapPin, Send } from "lucide-react";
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
  const [copied, setCopied] = useState(false);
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
      setErrorMsg("Network error submitting quote request.");
    } finally {
      setSubmitting(false);
    }
  };

  const copySummary = async () => {
    if (!receipt) return;
    const text = `RFQ ${receipt.referenceId}\nBuyer: ${receipt.summary.contactName} (${receipt.summary.companyName})\nEmail: ${receipt.summary.email}\nCommodity: ${receipt.summary.commodity}\nVolume: ${receipt.summary.quantityMt}\nIncoterm: ${receipt.summary.incoterm}\nDestination: ${receipt.summary.destinationPort}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="quote"
      className="border-t border-white/10 bg-[#0b0f14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#f5883b]">
              Export RFQ Builder
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Request an Export Quote
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Select a commodity, container volume, Incoterm (FOB / CIF / CFR),
              and destination port to generate a structured export RFQ for{" "}
              {company.name}.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/10 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                <div>
                  <p className="font-semibold text-white">Origin Hub</p>
                  <p className="mt-0.5 text-slate-300">{company.hq_address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#e86a17]" />
                <div>
                  <p className="font-semibold text-white">Supported Trade Terms</p>
                  <p className="mt-0.5 text-slate-300">
                    FOB (Mundra / JNPT), CIF, and CFR container pricing with
                    custom bag or carton specs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#121821] p-6 sm:p-8">
              {receipt ? (
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>RFQ Generated · Ref {receipt.referenceId}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Export Inquiry Ready for {receipt.summary.commodity}
                  </h3>
                  <div className="rounded-xl border border-white/10 bg-[#0b0f14] p-4 font-mono text-xs text-slate-200 space-y-1">
                    <p>Buyer: {receipt.summary.contactName} ({receipt.summary.companyName})</p>
                    <p>Email: {receipt.summary.email}</p>
                    <p>Destination: {receipt.summary.destinationPort} ({receipt.summary.incoterm})</p>
                    <p>Volume: {receipt.summary.quantityMt}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={copySummary}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#c24f08] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#a84306]"
                    >
                      <Copy className="h-4 w-4" />
                      <span>{copied ? "Copied RFQ" : "Copy RFQ Summary"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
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
                        className="text-xs font-semibold text-slate-200"
                      >
                        Contact Name *
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#e86a17] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-company"
                        className="text-xs font-semibold text-slate-200"
                      >
                        Company / Importer
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Company name"
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#e86a17] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-email"
                        className="text-xs font-semibold text-slate-200"
                      >
                        Business Email *
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#e86a17] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="rfq-port"
                        className="text-xs font-semibold text-slate-200"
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
                        className="text-xs font-semibold text-slate-200"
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
                        className="text-xs font-semibold text-slate-200"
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
                        className="text-xs font-semibold text-slate-200"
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
                      className="text-xs font-semibold text-slate-200"
                    >
                      Grade &amp; Packaging Notes
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify bag weight, grade, or packaging requirements."
                      className="rounded-xl border border-white/10 bg-[#0b0f14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#e86a17] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex items-center justify-end pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#c24f08] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a84306] active:scale-[0.98] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? "Generating RFQ..." : "Generate Export RFQ"}</span>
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
