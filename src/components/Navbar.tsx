"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  X,
} from "lucide-react";
import type { BusinessProfile } from "@/types/trade";
import { siteConfig } from "@/config/site.config";

interface NavbarProps {
  business: BusinessProfile;
  basketCount?: number;
}

const navItems = [
  { id: "home", href: "/", label: "Home" },
  { id: "products", href: "/products", label: "Products", hasDropdown: true },
  { id: "services", href: "/#services", label: "Services" },
  { id: "process", href: "/#process", label: "Export Process" },
  { id: "logistics", href: "/logistics", label: "Logistics" },
  { id: "about", href: "/#about", label: "About" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

function isElectricalOrInfra(category: string): boolean {
  const lower = category.toLowerCase();
  return lower.includes("electrical") || lower.includes("infra");
}

export function Navbar({ business, basketCount = 0 }: NavbarProps) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [storageBasketCount, setStorageBasketCount] = useState<number>(0);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const effectiveBasketCount = basketCount > 0 ? basketCount : storageBasketCount;

  const allProducts = siteConfig.products;
  const agriProducts = allProducts.filter((p) => !isElectricalOrInfra(p.category));
  const infraProducts = allProducts.filter((p) => isElectricalOrInfra(p.category));

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      if (!isHome) return;

      const sections = ["divisions", "products", "about", "process", "services", "contact"];
      const marker = y + 130;
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id === "divisions" ? "home" : id;
        }
      }
      setActiveSection(current);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductsMenuOpen(false);
        setMobileOpen(false);
      }
    };

    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsMenuOpen(false);
      }
    };

    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [isHome]);

  useEffect(() => {
    const syncBasketFromStorage = () => {
      try {
        const raw = window.sessionStorage.getItem("aig_quote_basket");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setStorageBasketCount(parsed.length);
            return;
          }
        }
        setStorageBasketCount(0);
      } catch {
        // sessionStorage unavailable
      }
    };

    const rafBasketId = window.requestAnimationFrame(syncBasketFromStorage);
    window.addEventListener("aig-basket-change", syncBasketFromStorage);
    window.addEventListener("storage", syncBasketFromStorage);
    return () => {
      window.cancelAnimationFrame(rafBasketId);
      window.removeEventListener("aig-basket-change", syncBasketFromStorage);
      window.removeEventListener("storage", syncBasketFromStorage);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const checkActive = (itemId: string): boolean => {
    if (pathname.startsWith("/products")) return itemId === "products";
    if (pathname.startsWith("/logistics")) return itemId === "logistics";
    if (pathname !== "/") return false;
    return activeSection === itemId;
  };

  const openMenu = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setProductsMenuOpen(true);
  };

  const scheduleCloseMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setProductsMenuOpen(false);
    }, 120);
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
    }
  };

  const waHref = `https://wa.me/${business.phone_raw}?text=${encodeURIComponent(
    "Hello Asha Infinity Global, I would like to discuss product sourcing and export supply."
  )}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "border-[#E1E6EA] bg-white/98 shadow-[0_2px_12px_rgba(8,30,50,0.06)] backdrop-blur-md"
            : "border-[#E1E6EA]/80 bg-white/95 backdrop-blur-xs"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href="/"
            prefetch={false}
            onClick={handleHomeClick}
            className="group flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081E32]/40"
          >
            <Image
              src="/images/logo.webp"
              alt={`${business.name} logo`}
              width={40}
              height={40}
              priority
              className="h-10 w-10 rounded-full border border-[#E1E6EA] object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="font-heading block text-sm font-bold tracking-tight text-[#081E32] sm:text-base">
                <span className="text-[#c83226]">ASHA</span> INFINITY GLOBAL
              </span>
              <span className="block text-[9px] font-medium uppercase tracking-[0.12em] text-[#586675] sm:text-[10px]">
                Global Trading · India
              </span>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-5 lg:gap-7 lg:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const active = checkActive(item.id);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={openMenu}
                    onMouseLeave={scheduleCloseMenu}
                  >
                    <button
                      type="button"
                      aria-expanded={productsMenuOpen}
                      aria-haspopup="true"
                      onClick={() => setProductsMenuOpen((prev) => !prev)}
                      className={`group relative inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081E32]/30 rounded ${
                        active
                          ? "text-[#081E32] font-semibold"
                          : "text-[#586675] hover:text-[#081E32]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          productsMenuOpen ? "rotate-180 text-[#081E32]" : ""
                        }`}
                      />
                      <span
                        className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#B8924A] transition-transform duration-250 ${
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </button>

                    {productsMenuOpen && (
                      <div className="animate-modal-reveal absolute left-0 top-full w-[520px] pt-2">
                        <div className="rounded-lg border border-[#E1E6EA] bg-white p-5 shadow-xl">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <p className="mb-2.5 border-b border-[#E1E6EA] pb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#586675]">
                                Agriculture, Food &amp; FMCG
                              </p>
                              <ul className="space-y-1">
                                {agriProducts.map((p) => (
                                  <li key={p.slug}>
                                    <Link
                                      href={`/products/${p.slug}`}
                                      prefetch={false}
                                      onClick={() => setProductsMenuOpen(false)}
                                      className="flex items-center justify-between rounded px-2 py-1.5 text-[13px] font-medium text-[#17232D] transition-colors hover:bg-[#F7F8F8] hover:text-[#081E32]"
                                    >
                                      <span>{p.name}</span>
                                      <ChevronRight className="h-3.5 w-3.5 text-[#586675]/60" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-col justify-between">
                              <div>
                                <p className="mb-2.5 border-b border-[#E1E6EA] pb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#586675]">
                                  Electrical &amp; Infrastructure
                                </p>
                                <ul className="space-y-1">
                                  {infraProducts.map((p) => (
                                    <li key={p.slug}>
                                      <Link
                                        href={`/products/${p.slug}`}
                                        prefetch={false}
                                        onClick={() => setProductsMenuOpen(false)}
                                        className="flex items-center justify-between rounded px-2 py-1.5 text-[13px] font-medium text-[#17232D] transition-colors hover:bg-[#F7F8F8] hover:text-[#081E32]"
                                      >
                                        <span>{p.name}</span>
                                        <ChevronRight className="h-3.5 w-3.5 text-[#586675]/60" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="mt-4 border-t border-[#E1E6EA] pt-3">
                                <Link
                                  href="/products"
                                  prefetch={false}
                                  onClick={() => setProductsMenuOpen(false)}
                                  className="flex items-center justify-between rounded bg-[#081E32] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#163B56]"
                                >
                                  <span>Full Product Catalogue</span>
                                  <ChevronRight className="h-3.5 w-3.5 text-[#B8924A]" />
                                </Link>
                              </div>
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
                  key={item.id}
                  href={item.href}
                  prefetch={false}
                  onClick={item.id === "home" ? handleHomeClick : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081E32]/30 rounded ${
                    active
                      ? "text-[#081E32] font-semibold"
                      : "text-[#586675] hover:text-[#081E32]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#B8924A] transition-transform duration-250 ${
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Single focused corporate header CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/#contact"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded bg-[#081E32] px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#163B56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081E32]/40"
            >
              {effectiveBasketCount > 0 && (
                <span
                  key={`desk-basket-${effectiveBasketCount}`}
                  className="animate-basket-pop inline-flex items-center gap-1 rounded bg-[#B8924A] px-1.5 py-0.5 text-[11px] font-bold text-[#081E32]"
                >
                  <ShoppingBag className="h-3 w-3" />
                  {effectiveBasketCount}
                </span>
              )}
              <span>Request a Quote</span>
            </Link>
          </div>

          {/* Mobile Compact Quote CTA + Basket + Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            {effectiveBasketCount > 0 && (
              <Link
                key={`mob-basket-${effectiveBasketCount}`}
                href="/#contact"
                prefetch={false}
                aria-label={`Quote basket with ${effectiveBasketCount} items`}
                className="animate-basket-pop inline-flex items-center gap-1 rounded border border-[#E1E6EA] bg-[#F7F8F8] px-2 py-2 text-xs font-semibold text-[#081E32]"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#B8924A]" />
                <span>{effectiveBasketCount}</span>
              </Link>
            )}
            <Link
              href="/#contact"
              prefetch={false}
              className="inline-flex items-center rounded bg-[#081E32] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163B56]"
            >
              Quote
            </Link>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E1E6EA] text-[#081E32] transition-colors hover:bg-[#F7F8F8]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-[#081E32]/50 backdrop-blur-xs"
        />

        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#E1E6EA] px-5 py-4">
            <span className="font-heading text-sm font-bold tracking-tight text-[#081E32]">
              <span className="text-[#c83226]">ASHA</span> INFINITY GLOBAL
            </span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E1E6EA] text-[#17232D] hover:bg-[#F7F8F8]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5">
            <div className="space-y-1">
              {navItems.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.id} className="border-b border-[#E1E6EA] py-1">
                      <button
                        type="button"
                        aria-expanded={mobileProductsOpen}
                        onClick={() => setMobileProductsOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between py-2.5 text-left text-base font-medium text-[#17232D]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#586675] transition-transform duration-200 ${
                            mobileProductsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {mobileProductsOpen && (
                        <div className="pb-3 pl-3">
                          <Link
                            href="/products"
                            prefetch={false}
                            onClick={() => setMobileOpen(false)}
                            className="mb-2 block text-xs font-semibold text-[#B8924A]"
                          >
                            View Full Catalogue →
                          </Link>
                          <div className="space-y-1">
                            {allProducts.map((p) => (
                              <Link
                                key={p.slug}
                                href={`/products/${p.slug}`}
                                prefetch={false}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1.5 text-sm text-[#586675] hover:text-[#081E32]"
                              >
                                {p.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    prefetch={false}
                    onClick={(e) => {
                      if (item.id === "home") handleHomeClick(e);
                      else setMobileOpen(false);
                    }}
                    className="block border-b border-[#E1E6EA] py-3.5 text-base font-medium text-[#17232D] hover:text-[#081E32]"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#E1E6EA] bg-[#F7F8F8] p-5 space-y-2.5">
            <Link
              href="/#contact"
              prefetch={false}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded bg-[#081E32] px-4 py-3 text-sm font-semibold text-white"
            >
              Request a Quote
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${business.phone_tel}`}
                className="flex items-center justify-center gap-1.5 rounded border border-[#E1E6EA] bg-white px-3 py-2.5 text-xs font-semibold text-[#081E32]"
              >
                <Phone className="h-3.5 w-3.5 text-[#586675]" />
                <span>Call Office</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded bg-[#15803d] px-3 py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
