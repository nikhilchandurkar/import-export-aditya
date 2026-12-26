"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
  X,
} from "lucide-react";
import type { BusinessProfile, Product, ServiceItem } from "@/types/trade";
import { siteConfig } from "@/config/site.config";
import { trackEvent } from "@/lib/analytics";

interface QuoteSectionProps {
  business: BusinessProfile;
  products: Product[];
  services: ServiceItem[];
  commodity: string;
  onCommodityChange: (value: string) => void;
  destinationPort: string;
  onDestinationPortChange: (value: string) => void;
  basket: string[];
  onRemoveBasketItem: (name: string) => void;
  onClearBasket: () => void;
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
  basket,
  onRemoveBasketItem,
  onClearBasket,
}: QuoteSectionProps) {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantityMt, setQuantityMt] = useState("");
  const [incoterm, setIncoterm] = useState("CIF");
  const [notes, setNotes] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);
  const [copiedField, setCopiedField] = useState<"gst" | "address" | null>(null);
  const [touched, setTouched] = useState<{
    name?: boolean;
    email?: boolean;
    phone?: boolean;
  }>({});

  const nameInvalid = Boolean(touched.name && !contactName.trim());
  const emailInvalid = Boolean(
    touched.email && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
  );
  const phoneInvalid = Boolean(
    touched.phone &&
      phone.trim().length > 0 &&
      phone.replace(/[^0-9]/g, "").length < 7
  );

  const handleCopy = async (text: string, field: "gst" | "address") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const mapsLink = siteConfig.business.google_maps_link;

  const effectiveCommodity =
    basket.length > 0 ? basket.join(", ") : commodity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setTouched({ name: true, email: true, phone: true });

    const cleanName = contactName.trim();
    const cleanEmail = email.trim();

    if (
      !cleanName ||
      !cleanEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      setErrorMsg("Please enter your full name and a valid business email.");
      return;
    }

    if (websiteTrap.trim().length > 0) {
      setReceipt({
        referenceId: "AIG-FILTERED",
        summary: {
          companyName: companyName.trim() || "Direct Enquiry",
          contactName: cleanName,
          email: cleanEmail,
          phone: phone.trim(),
          destinationPort: destinationPort.trim() || "Not specified",
          commodity: effectiveCommodity,
          quantityMt: quantityMt.trim() || "Not specified",
          incoterm,
        },
      });
      return;
    }

    setSubmitting(true);
    const referenceId = `AIG-${Date.now().toString(36).toUpperCase()}`;
    const summary = {
      companyName: companyName.trim() || "Direct Enquiry",
      contactName: cleanName,
      email: cleanEmail,
      phone: phone.trim(),
      destinationPort: destinationPort.trim() || "Not specified",
      commodity: effectiveCommodity,
      quantityMt: quantityMt.trim() || "Not specified",
      incoterm,
    };

    try {
      const endpoint = siteConfig.features.formEndpoint.trim();
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            referenceId,
            ...summary,
            notes: notes.trim(),
          }),
        });
        if (!res.ok) {
          setErrorMsg(
            "Unable to submit to external endpoint right now. Please send on WhatsApp."
          );
          return;
        }
      }

      trackEvent("quote_form_submit", {
        incoterm,
        basket_count: basket.length || 1,
      });
      setReceipt({ referenceId, summary });
      setCompanyName("");
      setContactName("");
      setEmail("");
      setPhone("");
      onDestinationPortChange("");
      setQuantityMt("");
      setNotes("");
      onClearBasket();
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
      className="border-t border-slate-200 bg-[#f5f7fa] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Verified Nagpur Office Details & Exact Google Map */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c83226]">
              Direct Trade Desk
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#081F35] sm:text-4xl">
              Nagpur Office &amp; Direct Channels
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Reach our trade desk directly for export quotes, product specs,
              or office visits in Nagpur.
            </p>

            {/* Verified Office Credentials Card */}
            <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0b2a4a] text-white">
                    <UserCheck className="h-4 w-4 text-amber-300" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Contact Person
                    </p>
                    <p className="text-sm font-extrabold text-[#0b2a4a]">
                      {business.founder}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#15803d]">
                  {business.name}
                </span>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#c83226]" />
                <div className="flex-1">
                  <p className="text-xs font-bold text-[#0b2a4a]">
                    Phone &amp; WhatsApp Desk
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    {business.secondary_phone_display && (
                      <a
                        href={`tel:${business.secondary_phone_display.replace(/\s+/g, "")}`}
                        className="font-bold text-[#0b2a4a] hover:text-[#c83226]"
                      >
                        {business.secondary_phone_display}
                      </a>
                    )}
                    <a
                      href={`tel:${business.phone_tel}`}
                      className="font-semibold text-slate-700 hover:text-[#c83226]"
                    >
                      {business.phone_display}
                    </a>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
                        "Hello Asha Infinity Global, I have an enquiry about export/import."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803d] hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Chat</span>
                    </a>
                    <a
                      href={business.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b2a4a] hover:text-[#c83226] hover:underline"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 text-[#c83226]" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                      <span>@{business.instagram_handle}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#c83226]" />
                <div>
                  <p className="text-xs font-bold text-[#0b2a4a]">Email Desk</p>
                  <a
                    href={`mailto:${business.email}`}
                    className="mt-0.5 block text-xs font-medium text-slate-700 hover:text-[#0b2a4a] sm:text-sm"
                  >
                    {business.email}
                  </a>
                  <a
                    href="mailto:adityajumde1208@gmail.com"
                    className="mt-0.5 block text-xs font-medium text-slate-600 hover:text-[#0b2a4a]"
                  >
                    adityajumde1208@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                <div className="flex flex-1 items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#0b2a4a]">GSTIN Printed</p>
                    <p className="font-mono text-xs font-bold text-slate-700">
                      {business.gst_number}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(business.gst_number, "gst")}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-[#0b2a4a] transition hover:bg-slate-100"
                  >
                    {copiedField === "gst" ? (
                      <>
                        <Check className="h-3 w-3 text-[#15803d]" />
                        <span className="text-[#15803d]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy GST</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c83226]" />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#0b2a4a]">Office Address</p>
                    <button
                      type="button"
                      onClick={() => handleCopy(business.address_full, "address")}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#0b2a4a]"
                    >
                      {copiedField === "address" ? (
                        <span className="text-[#15803d]">Copied ✓</span>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {business.address_full}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Embedded Google Map Panel with Direct Pin Link */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0b2a4a]">
                  <MapPin className="h-3.5 w-3.5 text-[#c83226]" />
                  <span>New Khasala, Nagpur · 21°11&apos;54.9&quot;N 79°07&apos;59.5&quot;E</span>
                </span>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-[#0b2a4a] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-[#c83226]"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                src={business.map_embed_url}
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Asha Infinity Global Verified Nagpur Office Map"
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

              {basket.length > 0 && !receipt && (
                <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0b2a4a]">
                      <ShoppingBag className="h-3.5 w-3.5 text-[#c83226]" />
                      <span>Mixed Container Quote Basket ({basket.length})</span>
                    </span>
                    <button
                      type="button"
                      onClick={onClearBasket}
                      className="text-[11px] font-semibold text-[#c83226] hover:underline"
                    >
                      Clear all
                    </button>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {basket.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2a4a]/20 bg-white px-3 py-1 text-xs font-semibold text-[#0b2a4a]"
                      >
                        <span>{item}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${item} from basket`}
                          onClick={() => onRemoveBasketItem(item)}
                          className="rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-[#c83226]"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {receipt ? (
                <div className="animate-modal-in mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Enquiry Brief Ready · Ref {receipt.referenceId}</span>
                  </div>
                  <p className="text-sm text-emerald-900">
                    Your request for <strong>{receipt.summary.commodity}</strong>{" "}
                    is formatted cleanly. Send it straight to our Nagpur trade
                    desk on WhatsApp or Email below:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
                        `Hello ${business.name}, Ref ${receipt.referenceId}\nName: ${receipt.summary.contactName}\nCompany: ${receipt.summary.companyName}\nPhone: ${receipt.summary.phone || "N/A"}\nItems: ${receipt.summary.commodity}\nVolume: ${receipt.summary.quantityMt}\nIncoterm: ${receipt.summary.incoterm}\nPort: ${receipt.summary.destinationPort}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${business.email}?cc=${encodeURIComponent(
                        siteConfig.business.direct_email
                      )}&subject=${encodeURIComponent(
                        `[${receipt.referenceId}] Export Enquiry - ${receipt.summary.commodity}`
                      )}&body=${encodeURIComponent(
                        `Hello ${business.name},\n\nReference: ${receipt.referenceId}\nName: ${receipt.summary.contactName}\nCompany: ${receipt.summary.companyName}\nEmail: ${receipt.summary.email}\nPhone: ${receipt.summary.phone || "N/A"}\nProducts/Services: ${receipt.summary.commodity}\nQuantity/Load: ${receipt.summary.quantityMt}\nIncoterm: ${receipt.summary.incoterm}\nDestination Port: ${receipt.summary.destinationPort}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0b2a4a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#133b66]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email</span>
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
                        onBlur={() =>
                          setTouched((prev) => ({ ...prev, name: true }))
                        }
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={nameInvalid}
                        className={`rounded-lg border px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:outline-none ${
                          nameInvalid
                            ? "border-rose-400 bg-rose-50/40 focus:border-rose-600"
                            : "border-slate-300 focus:border-[#0b2a4a]"
                        }`}
                      />
                      {nameInvalid && (
                        <span className="text-[11px] font-medium text-rose-600">
                          Please enter your full name.
                        </span>
                      )}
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
                        onBlur={() =>
                          setTouched((prev) => ({ ...prev, email: true }))
                        }
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        aria-invalid={emailInvalid}
                        className={`rounded-lg border px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:outline-none ${
                          emailInvalid
                            ? "border-rose-400 bg-rose-50/40 focus:border-rose-600"
                            : "border-slate-300 focus:border-[#0b2a4a]"
                        }`}
                      />
                      {emailInvalid && (
                        <span className="text-[11px] font-medium text-rose-600">
                          Enter a valid business email address.
                        </span>
                      )}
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
                        onBlur={() =>
                          setTouched((prev) => ({ ...prev, phone: true }))
                        }
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 or country code"
                        aria-invalid={phoneInvalid}
                        className={`rounded-lg border px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:outline-none ${
                          phoneInvalid
                            ? "border-rose-400 bg-rose-50/40 focus:border-rose-600"
                            : "border-slate-300 focus:border-[#0b2a4a]"
                        }`}
                      />
                      {phoneInvalid && (
                        <span className="text-[11px] font-medium text-rose-600">
                          Include country code and at least 7 digits.
                        </span>
                      )}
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
                        list="port-suggestions"
                        value={destinationPort}
                        onChange={(e) => onDestinationPortChange(e.target.value)}
                        placeholder="e.g. Jebel Ali Dubai, Sohar, Rotterdam"
                        className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:outline-none"
                      />
                      <datalist id="port-suggestions">
                        <option value="Jebel Ali, Dubai (UAE)" />
                        <option value="Sohar / Muscat (Oman)" />
                        <option value="Dammam / Jeddah (KSA)" />
                        <option value="Hamad Port (Qatar)" />
                        <option value="Rotterdam (Netherlands)" />
                        <option value="Felixstowe / London Gateway (UK)" />
                        <option value="Port Klang (Malaysia)" />
                        <option value="Singapore" />
                        <option value="Newark / Savannah (USA)" />
                      </datalist>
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

                  {/* Honeypot field hidden from human users */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="rfq-website">Website</label>
                    <input
                      id="rfq-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteTrap}
                      onChange={(e) => setWebsiteTrap(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-slate-500">
                      By submitting, you agree to our{" "}
                      <Link
                        href="/privacy-policy"
                        prefetch={false}
                        className="font-semibold text-[#0b2a4a] underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#081F35] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#17466B] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081F35]/40 disabled:opacity-60"
                    >
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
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
