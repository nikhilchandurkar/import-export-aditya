"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import type { BusinessProfile } from "@/types/trade";

interface NavbarProps {
  business: BusinessProfile;
  basketCount?: number;
}

const navLinks = [
  { id: "home", href: "/#", label: "Home" },
  { id: "products", href: "/#products", label: "Products" },
  { id: "trade-routes", href: "/#trade-routes", label: "Logistics" },
  { id: "services", href: "/#services", label: "Services" },
  { id: "about", href: "/#about", label: "About" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export function Navbar({ business, basketCount = 0 }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const sectionIds = ["products", "trade-routes", "services", "about", "contact"];

    const updateNavState = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight <= 0
          ? 0
          : Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollPct(pct);

      const marker = window.scrollY + 140;
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const rafId = window.requestAnimationFrame(updateNavState);
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, []);

  const waHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I would like to know more about your services."
  )}`;

  return (
    <>
      <div className="hidden border-b border-slate-800 bg-[#0b2a4a] py-2 text-xs text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              {business.address_city}, {business.address_state}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
              GST: {business.gst_number}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${business.phone_tel}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              {business.phone_display}
            </a>
            {business.secondary_phone_display && (
              <a
                href={`tel:${business.secondary_phone_display.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#f87171]" />
                {business.secondary_phone_display}
              </a>
            )}
            <a
              href={`mailto:${business.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-amber-400" />
              {business.email}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              alt={`${business.name} logo`}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-slate-200 object-cover transition duration-300 ease-out group-hover:scale-105 group-hover:border-amber-500 group-hover:shadow-sm"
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

          <nav className="hidden items-center gap-5 lg:gap-7 md:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 text-sm font-semibold transition ${
                    isActive
                      ? "text-[#c83226]"
                      : "text-slate-600 hover:text-[#0b2a4a]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#c83226]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            {basketCount > 0 && (
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-[#0b2a4a] transition hover:bg-amber-100"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#c83226]" />
                <span>Basket ({basketCount})</span>
              </Link>
            )}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#166534] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#0b2a4a] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Scroll progress bar */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            style={{ width: `${scrollPct}%` }}
            className="h-full bg-gradient-to-r from-[#0b2a4a] via-[#c83226] to-amber-500 transition-[width] duration-75"
          />
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-2 py-1.5 text-sm font-semibold ${
                    activeId === link.id
                      ? "bg-red-50 text-[#c83226]"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {basketCount > 0 && (
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-[#0b2a4a]"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#c83226]" />
                  <span>View Quote Basket ({basketCount})</span>
                </Link>
              )}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
