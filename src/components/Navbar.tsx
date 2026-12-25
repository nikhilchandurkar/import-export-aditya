"use client";

import { useState } from "react";
import { Menu, Ship, X } from "lucide-react";

const navLinks = [
  { href: "#commodities", label: "Products" },
  { href: "#supply-chain", label: "Process" },
  { href: "#markets", label: "Destinations" },
  { href: "#quote", label: "Inquiry" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c85a17]"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f233a] text-white shadow-sm">
            <Ship className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-[#0f233a]">
              ADITYA
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Import &amp; Export
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-[#0f233a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c85a17]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#quote"
            className="inline-flex items-center rounded-xl bg-[#c85a17] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ad4b10] active:scale-[0.98]"
          >
            Request Quote
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#0f233a] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
