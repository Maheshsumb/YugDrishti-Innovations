"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { brandConfig } from "@/brand.config";
import { navLinks } from "@/lib/site-data";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4900]"
          aria-label={`${brandConfig.legalName} Home`}
        >
          <picture className="flex items-center">
            <source srcSet={brandConfig.assets.headerSvg} type="image/svg+xml" />
            <img
              src={brandConfig.assets.headerPng}
              alt={brandConfig.legalName}
              width={288}
              height={72}
              className="h-16 w-auto sm:h-[72px] object-contain"
            />
          </picture>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#232526]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#EE4900] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#D64000] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4900] focus-visible:ring-offset-2"
          >
            Book a Consultation
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-700 md:hidden hover:bg-slate-50"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <div className="space-y-1 px-4 py-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#232526]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#EE4900] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#D64000]"
              >
                Book a Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
