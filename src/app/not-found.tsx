import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Compass,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";

const QUICK_ROUTES = [
  {
    href: "/#products",
    title: "Export Products",
    desc: "Coconuts, rice, spices, pulses, fruits & FMCG essentials.",
    icon: Package,
  },
  {
    href: "/#services",
    title: "Logistics & Consultancy",
    desc: "Sea, air & road freight plus export documentation.",
    icon: Compass,
  },
  {
    href: "/#about",
    title: "Company Profile",
    desc: "Registered Nagpur trade office & GST credentials.",
    icon: FileCheck2,
  },
  {
    href: "/#contact",
    title: "Request a Quote",
    desc: "Direct enquiry form for FOB, CIF, or EXW shipments.",
    icon: Send,
  },
];

export default function NotFound() {
  const waHref = `https://wa.me/917769960473?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I visited a missing link on your website and need assistance."
  )}`;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-[#0b2a4a]">
      {/* Corporate Top Strip */}
      <div className="hidden border-b border-slate-800 bg-[#0b2a4a] py-2 text-xs text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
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
              +91 7769960473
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
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              alt="Asha Infinity Global logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-slate-200 object-cover"
            />
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-[#0b2a4a]">
                Asha Infinity Global
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                Import · Export · Logistics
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

      {/* Main 404 Content */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left navy architectural panel */}
            <div className="flex flex-col justify-between bg-[#0b2a4a] p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <span className="inline-flex items-center rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 font-mono text-xs font-bold tracking-wider text-amber-300">
                  ERROR 404 · PAGE NOT FOUND
                </span>
                <p className="mt-6 font-mono text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
                  404
                </p>
                <h1 className="mt-3 text-xl font-bold text-slate-100 sm:text-2xl">
                  This route isn&apos;t on our trade manifest.
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  The page URL may have been mistyped, moved, or removed. Use
                  the verified links beside this panel to continue exploring our
                  export catalog and logistics services.
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5 text-xs text-slate-300">
                <p className="font-semibold text-white">Nagpur Trade Desk</p>
                <p className="mt-1">
                  New Khasala, Kamptee Road, Nagpur, Maharashtra 441001
                </p>
              </div>
            </div>

            {/* Right helpful navigation panel */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
                  Quick Navigation
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-[#0b2a4a]">
                  Where would you like to go?
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {QUICK_ROUTES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-[#0b2a4a] hover:bg-white"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0b2a4a]/10 text-[#0b2a4a] transition group-hover:bg-[#0b2a4a] group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#0b2a4a]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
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
                  <span>Contact Trade Desk</span>
                </a>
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
