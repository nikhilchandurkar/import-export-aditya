"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import type { BusinessProfile, Product, ServiceItem } from "@/types/trade";

interface QuoteSectionProps {
  business: BusinessProfile;
  products: Product[];
  services: ServiceItem[];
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
  business,
  products,
  services,
}: QuoteSectionProps) {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [destinationPort, setDestinationPort] = useState("");
  const [commodity, setCommodity] = useState(
    products[0]?.name || services[0]?.title || "Coconut"
  );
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
          destinationPort,
          commodity,
          quantityMt,
          incoterm,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Please check your name, email, and product/service.");
      } else {
        setReceipt(data as InquiryReceipt);
      }
    } catch {
      setErrorMsg("Unable to send enquiry right now. Please message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Real Nagpur Office Details & Google Map */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Get in Touch
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b2a4a] sm:text-3xl">
              Nagpur Office &amp; Direct Channels
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="font-bold text-[#0b2a4a]">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:${business.phone_tel}`}
                    className="mt-0.5 block font-semibold text-slate-700 hover:text-[#0b2a4a]"
                  >
                    {business.phone_display}
                  </a>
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

          {/* Right: Simple Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <h3 className="text-xl font-bold text-[#0b2a4a]">
                Send an Enquiry
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Share your product, shipment, or documentation requirement below.
              </p>

              {receipt ? (
                <div className="mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Enquiry Ready · Ref {receipt.referenceId}</span>
                  </div>
                  <p className="text-sm text-emerald-900">
                    Send your details directly on WhatsApp or email for a quick
                    response from our team.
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
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      New Enquiry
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
                        placeholder="Your name"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-company"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Company Name
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Your company"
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
                        htmlFor="rfq-port"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Target Country / Port
                      </label>
                      <input
                        id="rfq-port"
                        type="text"
                        value={destinationPort}
                        onChange={(e) => setDestinationPort(e.target.value)}
                        placeholder="e.g. UAE, UK, USA"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
                        onChange={(e) => setCommodity(e.target.value)}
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
                        htmlFor="rfq-qty"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Quantity / Load
                      </label>
                      <input
                        id="rfq-qty"
                        type="text"
                        value={quantityMt}
                        onChange={(e) => setQuantityMt(e.target.value)}
                        placeholder="e.g. 1 x 20ft FCL"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-incoterm"
                        className="text-xs font-semibold text-[#0b2a4a]"
                      >
                        Incoterm
                      </label>
                      <select
                        id="rfq-incoterm"
                        value={incoterm}
                        onChange={(e) => setIncoterm(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      >
                        <option value="CIF">CIF</option>
                        <option value="FOB">FOB</option>
                        <option value="EXW">EXW</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="rfq-notes"
                      className="text-xs font-semibold text-[#0b2a4a]"
                    >
                      Message
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Packaging preference, shipment schedule, or questions."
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
