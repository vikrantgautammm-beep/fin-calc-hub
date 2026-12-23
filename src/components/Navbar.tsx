"use client";

import { useState } from "react";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";

const NAV_LINKS = [
  { href: "/#calculators", label: "Calculators" },
  { href: "/news", label: "Live News" },
  { href: "/salary", label: "In-Hand Salary" },
  { href: "/scenarios", label: "Scenarios (1,260+)" },
  { href: "/compare", label: "Comparisons" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <LogoMark className="h-9 w-9 shadow-sm transition-transform group-hover:scale-105" />
          <div className="leading-tight">
            <span className="text-[17px] font-bold tracking-tight text-slate-900">
              Rupee<span className="text-emerald-700">Metric</span>
            </span>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Financial Math &amp; Comparisons
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/#calculators" className="hover:text-slate-950 transition-colors">
            Calculators
          </Link>
          <Link href="/news" className="inline-flex items-center gap-1.5 hover:text-slate-950 transition-colors">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            News
          </Link>
          <Link href="/salary" className="hover:text-slate-950 transition-colors">
            Salary
          </Link>
          <Link href="/scenarios" className="hover:text-slate-950 transition-colors">
            Scenarios
          </Link>
          <Link href="/compare" className="hover:text-slate-950 transition-colors">
            Compare
          </Link>
          <Link href="/guides" className="hover:text-slate-950 transition-colors">
            Guides
          </Link>
          <Link
            href="/about"
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-950 transition-colors"
          >
            About
          </Link>
        </nav>

        {/* Mobile Hamburger Button (44x44 touch target) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-300 bg-white text-slate-800 active:scale-95 transition-transform"
        >
          {open ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-800 active:bg-stone-100 hover:bg-stone-50"
            >
              <span>{item.label}</span>
              <span className="text-emerald-700 text-xs">→</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
