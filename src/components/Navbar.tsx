"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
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
import { siteConfig } from "@/config/site.config";

interface NavbarProps {
  business: BusinessProfile;
  basketCount?: number;
}

const navLinks = [
  { id: "home", href: "/#", label: "Home" },
  { id: "products", href: "/#products", label: "Products", hasDropdown: true },
  { id: "trade-routes", href: "/#trade-routes", label: "Export Process" },
  { id: "services", href: "/#services", label: "Services" },
  { id: "about", href: "/#about", label: "About" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export function Navbar({ business, basketCount = 0 }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState<string>("home");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const allProducts = siteConfig.products;
  const agriProducts = allProducts.filter(
    (p) =>
      !p.category.toLowerCase().includes("electronic") &&
      !p.category.toLowerCase().includes("infra") &&
      !p.category.toLowerCase().includes("electrical")
  );
  const infraProducts = allProducts.filter(
    (p) =>
      p.category.toLowerCase().includes("electronic") ||
      p.category.toLowerCase().includes("infra") ||
      p.category.toLowerCase().includes("electrical")
  );

  useEffect(() => {
    const sectionIds = ["products", "trade-routes", "services", "about", "contact"];

    const updateNavState = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight <= 0 ? 0 : Math.min(100, Math.max(0, (y / docHeight) * 100));
      setScrollPct(pct);

      const marker = y + 140;
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductsMenuOpen(false);
        setMobileOpen(false);
      }
    };

    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsMenuOpen(false);
      }
    };

    const rafId = window.requestAnimationFrame(updateNavState);
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const waHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I would like to know more about your export products and services."
  )}`;

  return (
    <>
      <div className="hidden border-b border-slate-800 bg-[#081F35] py-2 text-xs text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
              {business.address_city}, {business.address_state}, India
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C6A15B]" />
              GSTIN: <span className="font-mono">{business.gst_number}</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${business.phone_tel}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
              {business.phone_display}
            </a>
            {business.secondary_phone_display && (
              <a
                href={`tel:${business.secondary_phone_display.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#f87171]" />
                {business.secondary_phone_display}
              </a>
            )}
            <a
              href={`mailto:${business.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#C6A15B]" />
              {business.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/90 bg-white/98 shadow-sm backdrop-blur-md"
            : "border-b border-slate-200/60 bg-white/92 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" prefetch={false} className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081F35]/40 rounded-lg">
            <Image
              src="/images/logo.webp"
              alt={`${business.name} logo`}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-slate-200 object-cover transition duration-300 ease-out group-hover:scale-105 group-hover:border-[#C6A15B] group-hover:shadow-sm"
            />
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-[#081F35]">
                <span className="text-[#c83226]">ASHA</span> INFINITY GLOBAL
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Global Trading · Export &amp; Import
              </span>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-4 lg:gap-6 md:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setProductsMenuOpen(true)}
                    onMouseLeave={() => setProductsMenuOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={productsMenuOpen}
                      aria-haspopup="true"
                      onClick={() => setProductsMenuOpen((p) => !p)}
                      className={`relative inline-flex items-center gap-1 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081F35]/30 rounded ${
                        isActive
                          ? "text-[#c83226]"
                          : "text-slate-700 hover:text-[#081F35]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          productsMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                      {isActive && (
                        <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#c83226]" />
                      )}
                    </button>

                    {productsMenuOpen && (
                      <div className="animate-modal-in absolute left-0 top-full w-[420px] pt-2">
                        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl ring-1 ring-slate-900/5">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="mb-2 border-b border-slate-100 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#15803d]">
                                Agri &amp; Food Lines
                              </p>
                              <ul className="space-y-1">
                                {agriProducts.map((p) => (
                                  <li key={p.slug}>
                                    <Link
                                      href={`/products/${p.slug}`}
                                      prefetch={false}
                                      onClick={() => setProductsMenuOpen(false)}
                                      className="block rounded-md px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#081F35]"
                                    >
                                      {p.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-col justify-between">
                              <div>
                                <p className="mb-2 border-b border-slate-100 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#17466B]">
                                  Electronics &amp; Infra
                                </p>
                                <ul className="space-y-1">
                                  {infraProducts.map((p) => (
                                    <li key={p.slug}>
                                      <Link
                                        href={`/products/${p.slug}`}
                                        prefetch={false}
                                        onClick={() =>
                                          setProductsMenuOpen(false)
                                        }
                                        className="block rounded-md px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#081F35]"
                                      >
                                        {p.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <Link
                                href="/#products"
                                prefetch={false}
                                onClick={() => setProductsMenuOpen(false)}
                                className="mt-3 block rounded-lg bg-[#f5f7fa] px-3 py-2 text-center text-xs font-bold text-[#081F35] transition hover:bg-[#081F35] hover:text-white"
                              >
                                View All {allProducts.length} Lines →
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.id}
                  href={link.href}
                  prefetch={false}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081F35]/30 rounded ${
                    isActive
                      ? "text-[#c83226]"
                      : "text-slate-700 hover:text-[#081F35]"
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

          <div className="hidden items-center gap-2 md:flex">
            {basketCount > 0 && (
              <Link
                href="/#contact"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6A15B]/60 bg-amber-50 px-2.5 py-2 text-xs font-bold text-[#081F35] transition hover:bg-amber-100"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#c83226]" />
                <span>Basket ({basketCount})</span>
              </Link>
            )}
            <Link
              href="/#contact"
              prefetch={false}
              className="inline-flex items-center rounded-lg bg-[#081F35] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#17466B] active:scale-[0.98]"
            >
              Request Quote
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803d] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#166534] active:scale-[0.98]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#081F35] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Scroll progress bar */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            style={{ width: `${scrollPct}%` }}
            className="h-full bg-gradient-to-r from-[#081F35] via-[#c83226] to-[#C6A15B] transition-[width] duration-75"
          />
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                if (link.hasDropdown) {
                  return (
                    <div key={link.id} className="rounded-lg border border-slate-100">
                      <div className="flex items-center justify-between">
                        <Link
                          href={link.href}
                          prefetch={false}
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 px-3 py-2 text-sm font-semibold ${
                            activeId === link.id
                              ? "text-[#c83226]"
                              : "text-slate-700"
                          }`}
                        >
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          aria-label="Expand products submenu"
                          aria-expanded={mobileProductsOpen}
                          onClick={() => setMobileProductsOpen((p) => !p)}
                          className="p-2 text-slate-500"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileProductsOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {mobileProductsOpen && (
                        <div className="border-t border-slate-100 bg-slate-50 px-3 py-2 grid grid-cols-2 gap-1.5">
                          {allProducts.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/products/${p.slug}`}
                              prefetch={false}
                              onClick={() => setMobileOpen(false)}
                              className="truncate rounded py-1 text-xs font-medium text-slate-700 hover:text-[#081F35]"
                            >
                              {p.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    prefetch={false}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                      activeId === link.id
                        ? "bg-red-50 text-[#c83226]"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {basketCount > 0 && (
                <Link
                  href="/#contact"
                  prefetch={false}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#C6A15B] bg-amber-50 px-4 py-2 text-xs font-bold text-[#081F35]"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#c83226]" />
                  <span>View Quote Basket ({basketCount})</span>
                </Link>
              )}

              <div className="mt-1 grid grid-cols-2 gap-2">
                <Link
                  href="/#contact"
                  prefetch={false}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg bg-[#081F35] px-4 py-2.5 text-xs font-bold text-white"
                >
                  Request Quote
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#15803d] px-4 py-2.5 text-xs font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
