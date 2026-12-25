"use client";

import { useState } from "react";
import { Menu, RotateCcw, Ship, X } from "lucide-react";

interface NavbarProps {
  onReplayLoader: () => void;
}

const navLinks = [
  { href: "#commodities", label: "Commodities" },
  { href: "#supply-chain", label: "Supply Chain" },
  { href: "#markets", label: "Global Markets" },
  { href: "#initiatives", label: "Initiatives" },
  { href: "#quote", label: "Request Quote" },
];

export function Navbar({ onReplayLoader }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0f14]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e86a17]"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#e86a17] text-white shadow-sm">
            <Ship className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-white">
              ADITYA TRADE
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Import · Export
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e86a17]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onReplayLoader}
            title="Replay 2s cargo loader"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white active:scale-[0.98]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>2s Loader</span>
          </button>
          <a
            href="#quote"
            className="inline-flex items-center rounded-lg bg-[#c24f08] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a84306] active:scale-[0.98]"
          >
            Request Quote
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-200 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b0f14] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayLoader();
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay 2s Cargo Loader
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
