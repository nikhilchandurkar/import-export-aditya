"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Cpu,
  FileCheck2,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Radar,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";

const DIRECTORY_ROUTES = [
  {
    id: "agri",
    href: "/#products",
    title: "Agricultural Export Products",
    keywords: "coconut vegetables fruits rice spices pulses cereals grains fmcg food agri",
    tag: "Agri & Food",
    desc: "Coconuts, fresh vegetables & fruits, spices, basmati rice, pulses, and FMCG.",
    icon: Leaf,
  },
  {
    id: "infra",
    href: "/#products",
    title: "Electronics & Utility Poles",
    keywords: "electronics electrical equipment switchgear utility poles infrastructure steel",
    tag: "Electronics & Infra",
    desc: "Circuit breakers, transformers, copper cables, and galvanized utility poles.",
    icon: Cpu,
  },
  {
    id: "routes",
    href: "/#trade-routes",
    title: "Interactive Dispatch & Port Estimator",
    keywords: "shipping port dubai uae oman europe freight container reefer fcl lcl",
    tag: "Global Ports",
    desc: "Preview cargo modes, Nagpur ICD dispatch flow, and documentation checklists.",
    icon: Package,
  },
  {
    id: "services",
    href: "/#services",
    title: "Import-Export Consultancy & Freight",
    keywords: "services consultancy documentation packaging sea air road freight customs",
    tag: "Trade Desk",
    desc: "End-to-end export documentation, sourcing, packaging, and customs coordination.",
    icon: Compass,
  },
  {
    id: "about",
    href: "/#about",
    title: "Company Profile & GST Verification",
    keywords: "about gst aditya jumde nagpur office signboard company profile",
    tag: "Verified",
    desc: "Nagpur office credentials, proprietor details, and GSTIN 27CJFPJ8491N1ZE.",
    icon: FileCheck2,
  },
  {
    id: "contact",
    href: "/#contact",
    title: "Request Business Quote",
    keywords: "quote inquiry rfq contact phone whatsapp email nagpur address",
    tag: "Direct RFQ",
    desc: "Submit commodity, quantity, Incoterm, and destination port directly to our desk.",
    icon: Send,
  },
];

const QUICK_CHIPS = ["Coconut & Rice", "Electronics & Poles", "Shipping Port", "Quote"];

export function NotFoundClient() {
  const [query, setQuery] = useState("");
  const [pingSent, setPingSent] = useState(false);

  const filteredRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DIRECTORY_ROUTES;
    return DIRECTORY_ROUTES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.keywords.includes(q) ||
        r.tag.toLowerCase().includes(q)
    );
  }, [query]);

  const waHref = `https://wa.me/917769960473?text=${encodeURIComponent(
    query.trim()
      ? `Hello Asha Infinity Global, I visited a missing link while searching for "${query.trim()}". Please share details.`
      : "Hello Asha Infinity Global, I visited a missing link on your website and need assistance."
  )}`;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-[#0b2a4a]">
      {/* Corporate Top Strip */}
      <div className="hidden border-b border-slate-800 bg-[#0b2a4a] py-2 text-xs text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#f87171]" />
              Nagpur, Maharashtra
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
              GST: 27CJFPJ8491N1ZE
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="tel:+917769960473"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              +91 7769960473 · +91 7666121956
            </a>
            <a
              href="mailto:info@ashainfinityglobal.com"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-amber-400" />
              info@ashainfinityglobal.com
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              alt="Asha Infinity Global logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-slate-200 object-cover transition duration-300 group-hover:scale-105 group-hover:border-amber-500"
            />
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-[#0b2a4a]">
                <span className="text-[#c83226]">ASHA</span> INFINITY GLOBAL
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Global Trading · Export &amp; Import
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0b2a4a] transition hover:bg-slate-50 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803d] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#166534] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp Desk</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Interactive Trade Recovery Console */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left animated SVG shipment radar & status */}
            <div className="flex flex-col justify-between bg-[#0b2a4a] p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/15 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-red-200">
                  <Radar className="h-3.5 w-3.5 text-red-300" />
                  <span>MANIFEST 404 · ROUTE NOT FOUND</span>
                </div>

                <p className="mt-5 font-mono text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
                  404
                </p>
                <h1 className="mt-2 text-xl font-bold text-slate-100 sm:text-2xl">
                  Cargo route missing from our live manifest.
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  This URL isn&apos;t registered in our trade directory. Use the
                  interactive route finder beside this panel to jump straight to
                  our commodities, shipping corridors, or quote desk.
                </p>

                {/* Animated sea lane & container vessel */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#08203a] p-4">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    <span>IN-NAGPUR</span>
                    <span className="text-amber-300">REROUTING...</span>
                    <span>GLOBAL PORTS</span>
                  </div>

                  <div className="mt-2 h-14 w-full overflow-hidden">
                    <svg
                      viewBox="0 0 260 48"
                      className="h-full w-full"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <line
                        x1="8"
                        y1="36"
                        x2="252"
                        y2="36"
                        stroke="#334155"
                        strokeWidth="2"
                        strokeDasharray="6 4"
                        className="animate-route-dash"
                      />
                      <g className="animate-ship-rock">
                        <path d="M88 28H168L158 38H96L88 28Z" fill="#c83226" />
                        <rect x="98" y="20" width="18" height="8" rx="1" fill="#f59e0b" />
                        <rect x="118" y="20" width="18" height="8" rx="1" fill="#38bdf8" />
                        <rect x="138" y="16" width="16" height="12" rx="1" fill="#f8fafc" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs">
                <div>
                  <p className="font-semibold text-white">Nagpur Trade Office</p>
                  <p className="text-slate-300">+91 7769960473 · +91 7666121956</p>
                </div>

                <button
                  type="button"
                  onClick={() => setPingSent(true)}
                  className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 font-semibold text-amber-300 transition hover:bg-white/20"
                >
                  {pingSent ? "Desk Link Ready ✓" : "Locate Trade Desk"}
                </button>
              </div>
            </div>

            {/* Right interactive route search & instant jump cards */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#c83226]">
                      Interactive Route Finder
                    </p>
                    <h2 className="mt-1 text-lg font-extrabold text-[#0b2a4a]">
                      Search products, services, or shipping sections
                    </h2>
                  </div>
                </div>

                <div className="relative mt-4">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try typing: coconut, rice, utility poles, electronics, quote..."
                    aria-label="Search site routes and products"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-[#0b2a4a] focus:border-[#0b2a4a] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">
                    Quick filter:
                  </span>
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() =>
                        setQuery(chip === "Coconut & Rice" ? "coconut" : chip.split(" ")[0])
                      }
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#0b2a4a] hover:text-[#0b2a4a]"
                    >
                      {chip}
                    </button>
                  ))}
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="text-[11px] font-semibold text-[#c83226] hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {filteredRoutes.length > 0 ? (
                    filteredRoutes.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 transition hover:-translate-y-0.5 hover:border-[#0b2a4a] hover:bg-white hover:shadow-xs"
                        >
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0b2a4a]/10 text-[#0b2a4a] transition group-hover:bg-[#0b2a4a] group-hover:text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="truncate text-xs font-bold text-[#0b2a4a] sm:text-sm">
                                {item.title}
                              </p>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#c83226]" />
                            </div>
                            <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })
                  ) : (
                    <div className="col-span-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-[#0b2a4a]">
                      No matching route for <strong>&ldquo;{query}&rdquo;</strong>.
                      Message our team on WhatsApp with your product requirement
                      or return to the homepage below.
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0b2a4a] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#133b66]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Return to Homepage</span>
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask Us on WhatsApp</span>
                </a>
                {pingSent && (
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#c83226]/30 bg-red-50 px-4 py-2.5 text-xs font-bold text-[#c83226] hover:bg-red-100"
                  >
                    <span>Open Direct Quote Form</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0b2a4a] py-6 text-center text-xs text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p>
            <strong className="text-white">Asha Infinity Global</strong> ·
            Nagpur, Maharashtra, India · GSTIN:{" "}
            <span className="font-mono text-amber-300">27CJFPJ8491N1ZE</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
