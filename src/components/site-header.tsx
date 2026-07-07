"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/pharmacies", label: "Pharmacies" },
  { href: "/supermarkets", label: "Supermarchés" },
  { href: "/flowers", label: "Fleurs" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 flex-shrink-0">
          <div className="text-base font-bold leading-tight">
            <div className="text-red-600">ALLO</div>
            <div className="text-red-600">DELIVERER</div>
            <div className="text-yellow-500 font-bold">KECH</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 lg:flex">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href} 
              className="transition hover:text-red-600 relative group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/212708561113"
            className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600"
            title="Order on WhatsApp"
          >
            <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.813c0 2.7.738 5.333 2.134 7.646L2.957 23.08l8.066-2.122a9.822 9.822 0 004.7 1.201h.005c5.487 0 9.96-4.479 9.98-9.979.015-2.607-.744-5.07-2.155-7.202-1.41-2.133-3.425-3.85-5.82-4.765-2.395-.914-5.031-.89-7.747.089zm0-2.452c3.159 0 6.253 1.232 8.52 3.428 2.266 2.197 3.518 5.15 3.518 8.242 0 6.552-5.338 11.89-11.893 11.89a11.815 11.815 0 01-5.675-1.438L1 24.9l2.89-8.414A11.738 11.738 0 011.135 11.866c0-6.552 5.338-11.89 11.893-11.89" />
            </svg>
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen ? (
        <div id="mobile-nav" className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-red-600"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
