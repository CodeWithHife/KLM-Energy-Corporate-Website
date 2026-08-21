"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Merchandise", href: "/merchandise" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      suppressHydrationWarning
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-none outline-none ${
        scrolled
          ? "bg-[#06150c]/95 backdrop-blur-xl py-2.5 sm:py-3.5 shadow-2xl shadow-black/80"
          : "bg-gradient-to-b from-black/90 via-black/50 to-transparent py-3 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Tagline — Mobile Sized */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3.5 group focus:outline-none shrink-0"
          >
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-xl overflow-hidden border border-[#c9a84c]/50 shadow-md shadow-[#c9a84c]/20 group-hover:scale-105 group-hover:border-[#c9a84c] transition-all duration-300 bg-[#0a2e1a] shrink-0">
              <Image
                src="/logo/logo.jpeg"
                alt="KLM Energy Logo"
                fill
                unoptimized
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-title font-bold text-lg sm:text-2xl text-white tracking-tight group-hover:text-[#e8d28a] transition-colors drop-shadow-sm leading-tight">
                KLM <span className="text-[#c9a84c]">Energy</span>
              </span>
              <span className="text-[8.5px] sm:text-[10px] lg:text-[11px] font-semibold tracking-widest text-[#a0b8a8] uppercase -mt-0.5 whitespace-nowrap">
                Think Positive. Think Renewable.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-black/30 border border-white/10 px-5 py-1.5 rounded-full backdrop-blur-md shadow-inner">
            {navLinks.map((link) => {
              const isActive = mounted && pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "text-[#06150c] bg-gradient-to-r from-[#c9a84c] to-[#e8d28a] shadow-md shadow-[#c9a84c]/20 font-bold"
                      : "text-gray-200 hover:text-[#c9a84c] hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/quote"
              className="relative inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#c9a84c]/30 hover:shadow-[#c9a84c]/50 hover:scale-[1.04] active:scale-[0.98] transition-all duration-300 group"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-black/60 text-[#f8f6f0] border border-[#c9a84c]/40 backdrop-blur-md focus:outline-none active:scale-95 transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a84c]" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-[#f8f6f0]" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Glass Overlay Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[54px] sm:top-[68px] bg-[#06150c]/98 backdrop-blur-2xl border-b border-[#c9a84c]/20 transition-all duration-300 ease-in-out overflow-hidden shadow-2xl ${
          mobileMenuOpen ? "max-h-[480px] opacity-100 py-5" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 flex flex-col gap-2.5">
          {navLinks.map((link) => {
            const isActive = mounted && pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold transition-colors py-3 px-1 border-b border-white/10 flex items-center justify-between min-h-[44px] ${
                  isActive ? "text-[#c9a84c] font-bold" : "text-[#f8f6f0] active:text-[#c9a84c]"
                }`}
              >
                <span>{link.name}</span>
                {isActive && <span className="w-2 h-2 rounded-full bg-[#c9a84c]" />}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/quote"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3.5 sm:py-4 px-4 rounded-xl bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#c9a84c]/30 active:scale-98 transition-all"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
