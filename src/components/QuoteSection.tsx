"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import type { BusinessProfile, Product, ServiceItem } from "@/types/trade";

interface QuoteSectionProps {
  business: BusinessProfile;
  products: Product[];
  services: ServiceItem[];
  commodity: string;
  onCommodityChange: (value: string) => void;
  destinationPort: string;
  onDestinationPortChange: (value: string) => void;
}

interface InquiryReceipt {
  referenceId: string;
  summary: {
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    destinationPort: string;
    commodity: string;
    quantityMt: string;
    incoterm: string;
  };
}

export function QuoteSection({
  business,
  products,
  services,
  commodity,
  onCommodityChange,
  destinationPort,
  onDestinationPortChange,
}: QuoteSectionProps) {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantityMt, setQuantityMt] = useState("");
  const [incoterm, setIncoterm] = useState("CIF");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);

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
          phone,
          destinationPort,
          commodity,
          quantityMt,
          incoterm,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error || "Please check your name, email, and product/service."
        );
      } else {
        setReceipt(data as InquiryReceipt);
        setCompanyName("");
        setContactName("");
        setEmail("");
        setPhone("");
        onDestinationPortChange("");
        setQuantityMt("");
        setNotes("");
      }
    } catch {
      setErrorMsg(
        "Unable to send enquiry right now. Please message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Verified Nagpur Office Details & Google Map */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Trade Desk &amp; Office
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              Nagpur Office &amp; Direct Channels
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Connect with our trade desk directly for export quotes, product
              specifications, or documentation guidance.
            </p>

            <div className="mt-6 space-y-3.5 text-sm">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="font-bold text-[#0b2a4a]">Phone &amp; WhatsApp</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={`tel:${business.phone_tel}`}
                      className="font-semibold text-slate-700 hover:text-[#0b2a4a]"
                    >
                      {business.phone_display}
                    </a>
                    {business.secondary_phone_display && (
                      <a
                        href={`tel:${business.secondary_phone_display.replace(/\s+/g, "")}`}
                        className="font-semibold text-slate-700 hover:text-[#0b2a4a]"
                      >
                        {business.secondary_phone_display}
                      </a>
                    )}
                  </div>
                  <a
                    href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
                      "Hello Asha Infinity Global, I have an enquiry about shipping."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#15803d] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="font-bold text-[#0b2a4a]">Email</p>
                  <a
                    href={`mailto:${business.email}`}
                    className="mt-0.5 block font-medium text-slate-700 hover:text-[#0b2a4a]"
                  >
                    {business.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="font-bold text-[#0b2a4a]">Office Address</p>
                  <p className="mt-0.5 text-slate-600">{business.address_full}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    GSTIN: {business.gst_number}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <iframe
                src={business.map_embed_url}
                width="100%"
                height="220"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Asha Infinity Global Nagpur Office Map"
              />
            </div>
          </div>

          {/* Right: Structured B2B Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h3 className="text-xl font-bold text-[#0b2a4a]">
                Request a Business Quote
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                All enquiries are logged directly to our desk for prompt follow-up.
              </p>

              {receipt ? (
                <div className="mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Enquiry Saved · Ref {receipt.referenceId}</span>
                  </div>
                  <p className="text-sm text-emerald-900">
                    Thank you, {receipt.summary.contactName}. Your request for{" "}
                    <strong>{receipt.summary.commodity}</strong> has been logged.
                    You can also send this reference on WhatsApp for priority handling.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
                        `Hello ${business.name}, Ref ${receipt.referenceId}\nName: ${receipt.summary.contactName}\nCompany: ${receipt.summary.companyName}\nTopic: ${receipt.summary.commodity}\nVolume: ${receipt.summary.quantityMt}\nPort: ${receipt.summary.destinationPort}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Reference on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-name"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your full name"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-company"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Company name"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-email"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-phone"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 or country code"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-commodity"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Product / Service *
                      </label>
                      <select
                        id="rfq-commodity"
                        value={commodity}
                        onChange={(e) => onCommodityChange(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      >
                        {products.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        {services.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-port"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Destination Country / Port
                      </label>
                      <input
                        id="rfq-port"
                        type="text"
                        value={destinationPort}
                        onChange={(e) => onDestinationPortChange(e.target.value)}
                        placeholder="e.g. Jebel Ali UAE, UK, USA"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-qty"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Quantity / Container Load
                      </label>
                      <input
                        id="rfq-qty"
                        type="text"
                        value={quantityMt}
                        onChange={(e) => setQuantityMt(e.target.value)}
                        placeholder="e.g. 1 x 20ft FCL or 10 MT"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-incoterm"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Preferred Incoterm
                      </label>
                      <select
                        id="rfq-incoterm"
                        value={incoterm}
                        onChange={(e) => setIncoterm(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      >
                        <option value="CIF">CIF (Cost, Insurance &amp; Freight)</option>
                        <option value="FOB">FOB (Free On Board)</option>
                        <option value="EXW">EXW (Ex Works)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="rfq-notes"
                      className="text-xs font-semibold text-[#0b2a4a]"
                    >
                      Specifications &amp; Notes
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Packaging size, grade preference, shipment timeline, or questions."
                      className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-rose-600">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0b2a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#133b66] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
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
