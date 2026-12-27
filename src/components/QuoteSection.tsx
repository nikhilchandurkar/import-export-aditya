"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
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
  submittedRemotely: boolean;
  buyerReceiptSent: boolean;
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
    notes: string;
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
    touched.email &&
      (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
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
  const effectiveCommodity = basket.length > 0 ? basket.join(", ") : commodity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setErrorMsg(null);
    setTouched({ name: true, email: true, phone: true });

    const cleanName = contactName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (
      !cleanName ||
      !cleanEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      setErrorMsg("Please enter your full name and a valid business email.");
      return;
    }

    if (cleanPhone && cleanPhone.replace(/[^0-9]/g, "").length < 7) {
      setErrorMsg(
        "Please enter a valid telephone or WhatsApp number including country code."
      );
      return;
    }

    if (websiteTrap.trim().length > 0) {
      return;
    }

    setSubmitting(true);
    const referenceId = `AIG-${Date.now().toString(36).toUpperCase()}`;
    const summary = {
      companyName: companyName.trim() || "Direct Enquiry",
      contactName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      destinationPort: destinationPort.trim() || "Not specified",
      commodity: effectiveCommodity,
      quantityMt: quantityMt.trim() || "Not specified",
      incoterm,
      notes: notes.trim(),
    };

    try {
      const endpoint = siteConfig.features.formEndpoint.trim();
      let submittedRemotely = false;
      let buyerReceiptSent = false;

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
          }),
        });

        let payload: {
          sent?: boolean;
          buyerReceiptSent?: boolean;
          configured?: boolean;
          error?: string;
        } | null = null;
        try {
          payload = (await res.json()) as {
            sent?: boolean;
            buyerReceiptSent?: boolean;
            configured?: boolean;
            error?: string;
          };
        } catch {
          payload = null;
        }

        // In static local dev (404) or before SMTP credentials are added (503),
        // prepare the structured RFQ brief cleanly without faking email delivery.
        if (
          endpoint.startsWith("/api/") &&
          (res.status === 404 ||
            (res.status === 503 && payload?.configured === false))
        ) {
          submittedRemotely = false;
        } else if (!res.ok) {
          setErrorMsg(
            payload?.error ||
              "The form submission could not be completed. Please try again or contact us directly via WhatsApp or Email."
          );
          return;
        } else {
          submittedRemotely = Boolean(payload?.sent ?? true);
          buyerReceiptSent = Boolean(payload?.buyerReceiptSent);
        }
      }

      trackEvent("quote_form_submit", {
        incoterm,
        basket_count: basket.length || 1,
        remote: submittedRemotely,
      });

      setReceipt({ submittedRemotely, buyerReceiptSent, referenceId, summary });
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
        "Unable to reach the submission server. Please send your enquiry via WhatsApp or direct email."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E1E6EA] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Information & Map Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
              Contact Desk
            </p>
            <h2 className="heading-section mt-2 text-[#081E32]">
              Request a Quotation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#586675]">
              Speak directly with our Nagpur office regarding commodity
              availability, packaging formats, and freight options.
            </p>

            <div className="mt-8 space-y-4 rounded-lg border border-[#E1E6EA] bg-[#F7F8F8] p-6 text-sm">
              <div className="flex items-start justify-between gap-3 border-b border-[#E1E6EA] pb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-[#081E32] text-[#B8924A]">
                    <UserCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#586675]">
                      Proprietor
                    </p>
                    <p className="font-heading text-sm font-semibold text-[#081E32]">
                      {business.founder}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#586675]">
                  {business.name}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#081E32]">
                    Telephone &amp; WhatsApp
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <a
                      href={`tel:${business.phone_tel}`}
                      className="font-semibold text-[#17232D] hover:text-[#163B56]"
                    >
                      {business.phone_display}
                    </a>
                    {business.secondary_phone_display && (
                      <a
                        href={`tel:${business.secondary_phone_display.replace(/\s+/g, "")}`}
                        className="font-semibold text-[#17232D] hover:text-[#163B56]"
                      >
                        {business.secondary_phone_display}
                      </a>
                    )}
                  </div>
                  <a
                    href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
                      "Hello Asha Infinity Global, I would like to discuss a product enquiry."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803d] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#E1E6EA] pt-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                <div>
                  <p className="text-xs font-semibold text-[#081E32]">Email</p>
                  <a
                    href={`mailto:${business.email}`}
                    className="mt-0.5 block text-sm text-[#17232D] hover:text-[#163B56] hover:underline"
                  >
                    {business.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#E1E6EA] pt-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#081E32]">
                      GSTIN
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(business.gst_number, "gst")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#586675] hover:text-[#081E32]"
                    >
                      {copiedField === "gst" ? (
                        <span className="text-[#15803d]">Copied</span>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-[#17232D]">
                    {business.gst_number}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#E1E6EA] pt-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#081E32]">
                      Office Address
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(business.address_full, "address")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#586675] hover:text-[#081E32]"
                    >
                      {copiedField === "address" ? (
                        <span className="text-[#15803d]">Copied</span>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#586675]">
                    {business.address_full}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-lg border border-[#E1E6EA] bg-white">
              <div className="flex items-center justify-between border-b border-[#E1E6EA] px-4 py-2.5 text-xs">
                <span className="font-semibold text-[#081E32]">
                  New Khasala, Nagpur
                </span>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#163B56] hover:text-[#081E32]"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                src={business.map_embed_url}
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Asha Infinity Global Nagpur Office Location"
              />
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E1E6EA] bg-[#F7F8F8] p-6 sm:p-10">
              <h3 className="font-heading text-xl font-semibold text-[#081E32]">
                Enquiry Details
              </h3>
              <p className="mt-1.5 text-sm text-[#586675]">
                Complete the fields below to prepare a structured quotation
                enquiry. Required fields are marked with *.
              </p>

              {basket.length > 0 && !receipt && (
                <div className="mt-6 rounded-md border border-[#B8924A]/45 bg-[#F7F8F8] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#081E32]">
                      <ShoppingBag className="h-3.5 w-3.5 text-[#B8924A]" />
                      <span>Selected Products ({basket.length})</span>
                    </span>
                    <button
                      type="button"
                      onClick={onClearBasket}
                      className="text-xs font-medium text-[#586675] hover:text-[#081E32] hover:underline"
                    >
                      Clear selection
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {basket.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded border border-[#E1E6EA] bg-white px-3 py-1 text-xs font-medium text-[#17232D]"
                      >
                        <span>{item}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${item} from quote basket`}
                          onClick={() => onRemoveBasketItem(item)}
                          className="rounded p-0.5 text-[#586675] hover:text-[#081E32]"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {receipt ? (
                <div className="animate-modal-reveal mt-6 space-y-5 rounded-md border border-[#E1E6EA] bg-[#F7F8F8] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                    <div>
                      <p className="font-heading text-base font-semibold text-[#081E32]">
                        {receipt.submittedRemotely
                          ? `Enquiry Submitted (${receipt.referenceId})`
                          : `Enquiry Brief Prepared (${receipt.referenceId})`}
                      </p>
                      <p className="mt-1 text-sm text-[#586675]">
                        {receipt.submittedRemotely
                          ? `Your enquiry for ${receipt.summary.commodity} has been sent to our desk${
                              receipt.buyerReceiptSent
                                ? `, and a confirmation copy has been sent to ${receipt.summary.email}`
                                : ""
                            }. You can also message us directly via WhatsApp or Email below.`
                          : `Your structured request for ${receipt.summary.commodity} is ready. Dispatch it directly to our Nagpur desk using WhatsApp or Email below to complete your enquiry.`}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
                        `Hello ${business.name}, Ref ${receipt.referenceId}\nName: ${receipt.summary.contactName}\nCompany: ${receipt.summary.companyName}\nEmail: ${receipt.summary.email}\nPhone: ${receipt.summary.phone || "N/A"}\nItems: ${receipt.summary.commodity}\nQuantity: ${receipt.summary.quantityMt}\nIncoterm: ${receipt.summary.incoterm}\nDestination: ${receipt.summary.destinationPort}${receipt.summary.notes ? `\nNotes: ${receipt.summary.notes}` : ""}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded bg-[#15803d] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={`mailto:${business.email}?subject=${encodeURIComponent(
                        `[${receipt.referenceId}] Trade Enquiry - ${receipt.summary.commodity}`
                      )}&body=${encodeURIComponent(
                        `Hello ${business.name},\n\nReference: ${receipt.referenceId}\nName: ${receipt.summary.contactName}\nCompany: ${receipt.summary.companyName}\nEmail: ${receipt.summary.email}\nPhone: ${receipt.summary.phone || "N/A"}\nItems: ${receipt.summary.commodity}\nQuantity: ${receipt.summary.quantityMt}\nIncoterm: ${receipt.summary.incoterm}\nDestination: ${receipt.summary.destinationPort}\nNotes: ${receipt.summary.notes || "N/A"}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded bg-[#081E32] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded border border-[#E1E6EA] bg-white px-4 py-2.5 text-xs font-semibold text-[#17232D] transition hover:border-[#081E32]"
                    >
                      Start Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-name"
                        className="text-xs font-semibold text-[#17232D]"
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
                        className={`rounded-md border px-3.5 py-2.5 text-sm text-[#17232D] transition focus:outline-none ${
                          nameInvalid
                            ? "border-rose-500 bg-rose-50/30 focus:border-rose-600"
                            : "border-[#E1E6EA] focus:border-[#163B56]"
                        }`}
                      />
                      {nameInvalid && (
                        <span className="text-xs text-rose-600">
                          Please enter your full name.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-company"
                        className="text-xs font-semibold text-[#17232D]"
                      >
                        Company Name (Optional)
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Your company or organization"
                        className="rounded-md border border-[#E1E6EA] px-3.5 py-2.5 text-sm text-[#17232D] transition focus:border-[#163B56] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-email"
                        className="text-xs font-semibold text-[#17232D]"
                      >
                        Business Email *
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
                        className={`rounded-md border px-3.5 py-2.5 text-sm text-[#17232D] transition focus:outline-none ${
                          emailInvalid
                            ? "border-rose-500 bg-rose-50/30 focus:border-rose-600"
                            : "border-[#E1E6EA] focus:border-[#163B56]"
                        }`}
                      />
                      {emailInvalid && (
                        <span className="text-xs text-rose-600">
                          Enter a valid email address.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-phone"
                        className="text-xs font-semibold text-[#17232D]"
                      >
                        Phone / WhatsApp with Country Code (Optional)
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        value={phone}
                        onBlur={() =>
                          setTouched((prev) => ({ ...prev, phone: true }))
                        }
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 7769960473"
                        aria-invalid={phoneInvalid}
                        className={`rounded-md border px-3.5 py-2.5 text-sm text-[#17232D] transition focus:outline-none ${
                          phoneInvalid
                            ? "border-rose-500 bg-rose-50/30 focus:border-rose-600"
                            : "border-[#E1E6EA] focus:border-[#163B56]"
                        }`}
                      />
                      {phoneInvalid && (
                        <span className="text-xs text-rose-600">
                          Include country code and at least 7 digits.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-commodity"
                        className="text-xs font-semibold text-[#17232D]"
                      >
                        Product or Service *
                      </label>
                      <select
                        id="rfq-commodity"
                        value={commodity}
                        onChange={(e) => onCommodityChange(e.target.value)}
                        className="rounded-md border border-[#E1E6EA] bg-white px-3 py-2.5 text-sm text-[#17232D] transition focus:border-[#163B56] focus:outline-none"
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
                        className="text-xs font-semibold text-[#17232D]"
                      >
                        Destination Country or Port (Optional)
                      </label>
                      <input
                        id="rfq-port"
                        type="text"
                        value={destinationPort}
                        onChange={(e) => onDestinationPortChange(e.target.value)}
                        placeholder="City, Country, or Destination Port"
                        className="rounded-md border border-[#E1E6EA] px-3.5 py-2.5 text-sm text-[#17232D] transition focus:border-[#163B56] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-qty"
                        className="text-xs font-semibold text-[#17232D]"
                      >
                        Estimated Quantity (Optional)
                      </label>
                      <input
                        id="rfq-qty"
                        type="text"
                        value={quantityMt}
                        onChange={(e) => setQuantityMt(e.target.value)}
                        placeholder="Desired quantity or container format"
                        className="rounded-md border border-[#E1E6EA] px-3.5 py-2.5 text-sm text-[#17232D] transition focus:border-[#163B56] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="rfq-incoterm"
                        className="text-xs font-semibold text-[#17232D]"
                      >
                        Preferred Incoterm (Optional)
                      </label>
                      <select
                        id="rfq-incoterm"
                        value={incoterm}
                        onChange={(e) => setIncoterm(e.target.value)}
                        className="rounded-md border border-[#E1E6EA] bg-white px-3 py-2.5 text-sm text-[#17232D] transition focus:border-[#163B56] focus:outline-none"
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
                      className="text-xs font-semibold text-[#17232D]"
                    >
                      Packaging or Requirement Notes (Optional)
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify packaging preferences, shipment schedule, or questions."
                      className="rounded-md border border-[#E1E6EA] px-3.5 py-2.5 text-sm text-[#17232D] transition focus:border-[#163B56] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  {/* Honeypot field hidden from human visitors */}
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

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E1E6EA] pt-5">
                    <p className="text-xs text-[#586675]">
                      By submitting, you agree to our{" "}
                      <Link
                        href="/privacy-policy"
                        prefetch={false}
                        className="font-semibold text-[#081E32] underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded bg-[#081E32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#163B56] disabled:opacity-60"
                    >
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4 text-[#B8924A]" />
                      )}
                      <span>
                        {submitting ? "Processing..." : "Submit Enquiry"}
                      </span>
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
