"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Cpu,
  FileCheck2,
  Leaf,
  MessageCircle,
  Package,
  Search,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Navbar } from "@/components/Navbar";
import { LottieAnimation } from "@/components/LottieAnimation";

const DIRECTORY_ROUTES = [
  {
    id: "agri",
    href: "/products?division=agri",
    title: "Agriculture, Food & FMCG",
    keywords:
      "coconut vegetables fruits rice spices pulses cereals grains fmcg food agri",
    desc: "Coconuts, fresh produce, spices, rice, pulses, cereals, and packaged consumer goods.",
    icon: Leaf,
  },
  {
    id: "infra",
    href: "/products?division=infra",
    title: "Electrical & Infrastructure Supplies",
    keywords:
      "electronics electrical equipment switchgear utility poles infrastructure steel",
    desc: "Electrical switchgear, hardware, cables, and steel utility poles.",
    icon: Cpu,
  },
  {
    id: "logistics",
    href: "/logistics",
    title: "Export Process & Freight Reference",
    keywords: "shipping freight container reefer fcl lcl sea air road logistics",
    desc: "Six-stage export execution, packaging options, and freight modes.",
    icon: Package,
  },
  {
    id: "services",
    href: "/#services",
    title: "Import-Export Services",
    keywords: "services consultancy documentation import export sourcing customs",
    desc: "Consultancy, documentation, import support, sourcing, and freight coordination.",
    icon: Compass,
  },
  {
    id: "about",
    href: "/#about",
    title: "Company Profile & Registration",
    keywords: "about gst aditya jumde nagpur office address profile",
    desc: "Nagpur office credentials, proprietor details, and GSTIN 27CJFPJ8491N1ZE.",
    icon: FileCheck2,
  },
  {
    id: "contact",
    href: "/#contact",
    title: "Request a Quotation",
    keywords: "quote inquiry contact phone whatsapp email nagpur",
    desc: "Submit your commodity and destination details directly to our office.",
    icon: Send,
  },
];

const QUICK_CHIPS = ["Coconut & Rice", "Electrical & Poles", "Logistics", "Quote"];

export function NotFoundClient() {
  const business = siteConfig.business;
  const [query, setQuery] = useState("");

  const filteredRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DIRECTORY_ROUTES;
    return DIRECTORY_ROUTES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.keywords.includes(q)
    );
  }, [query]);

  const waHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    query.trim()
      ? `Hello Asha Infinity Global, I visited a missing link while looking for "${query.trim()}".`
      : "Hello Asha Infinity Global, I could not find a page on your website and need assistance."
  )}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F8] text-[#17232D]">
      <Navbar business={business} />

      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-[#E1E6EA] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Naval Reference Column */}
            <div className="flex flex-col justify-between bg-[#081E32] p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                  HTTP 404 · Page Not Found
                </p>
                <p className="mt-4 font-heading text-6xl font-semibold tracking-tight text-white">
                  404
                </p>
                <h1 className="mt-3 font-heading text-2xl font-semibold text-white">
                  This page could not be found.
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  The requested link may have been moved or is unavailable. Use
                  the directory beside this panel to navigate to our catalogue,
                  services, or contact desk.
                </p>

                <div className="mt-6 flex items-center justify-center rounded-md border border-white/15 bg-white p-3">
                  <LottieAnimation
                    src="/animations/shipment.json"
                    className="h-36 w-36"
                    ariaLabel="Shipment illustration"
                  />
                </div>
              </div>

              <div className="mt-6 border-t border-white/15 pt-5 text-xs text-slate-300">
                <p className="font-semibold text-white">{business.name}</p>
                <p className="mt-1">
                  {business.phone_display} · {business.email}
                </p>
              </div>
            </div>

            {/* Right Directory Finder */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#081E32]">
                  Navigate Our Directory
                </h2>

                <div className="relative mt-4">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#586675]" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search products, logistics, services, or contact..."
                    aria-label="Search site directory"
                    className="w-full rounded-md border border-[#E1E6EA] bg-[#F7F8F8] py-2.5 pl-10 pr-4 text-sm text-[#17232D] placeholder:text-[#586675] focus:border-[#163B56] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setQuery(chip.split(" ")[0])}
                      className="rounded border border-[#E1E6EA] bg-[#F7F8F8] px-2.5 py-1 text-xs font-medium text-[#586675] transition hover:border-[#081E32] hover:text-[#081E32]"
                    >
                      {chip}
                    </button>
                  ))}
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="text-xs font-semibold text-[#B8924A] hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {filteredRoutes.length > 0 ? (
                    filteredRoutes.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          prefetch={false}
                          className="group flex items-start gap-3 rounded-md border border-[#E1E6EA] bg-[#F7F8F8] p-3.5 transition hover:border-[#081E32] hover:bg-white"
                        >
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#081E32] text-[#B8924A]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="truncate font-heading text-xs font-semibold text-[#081E32] sm:text-sm">
                                {item.title}
                              </p>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#586675] transition-transform group-hover:translate-x-0.5" />
                            </div>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#586675]">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })
                  ) : (
                    <div className="col-span-2 rounded-md border border-[#E1E6EA] bg-[#F7F8F8] p-4 text-xs text-[#586675]">
                      No sections matched &ldquo;{query}&rdquo;. Return to the
                      homepage or message us on WhatsApp.
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E1E6EA] pt-5">
                <Link
                  href="/"
                  prefetch={false}
                  className="inline-flex items-center gap-2 rounded bg-[#081E32] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#163B56]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Return to Homepage</span>
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-[#15803d] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Contact on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#081E32] py-6 text-center text-xs text-slate-300">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <p>
            <strong className="text-white">{business.name}</strong> ·{" "}
            {business.address_city}, {business.address_state}, India · GSTIN:{" "}
            <span className="font-mono text-[#B8924A]">
              {business.gst_number}
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
