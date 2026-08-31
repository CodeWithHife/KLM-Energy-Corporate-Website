"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowUp, Sparkles, Instagram } from "./Icons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#06150c] text-[#f8f6f0] border-t border-[#c9a84c]/20 pt-16 pb-8 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-48 bg-[#0a2e1a]/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Footer Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Column 1: Brand & Summary */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link href="/" className="flex items-center gap-3.5 group mb-4">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#c9a84c]/50 shadow-md bg-[#0a2e1a]">
                <Image
                  src="/logo/logo.jpeg"
                  alt="KLM Energy Logo"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif-title font-bold text-2xl text-white tracking-tight">
                  KLM <span className="text-[#c9a84c]">Energy</span>
                </span>
                <span className="text-[10px] font-semibold tracking-widest text-[#a0b8a8] uppercase -mt-0.5">
                  Think Positive. Think Renewable Energy.
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#b8d4c2] leading-relaxed mb-6 font-normal max-w-sm">
              KLM Energy is a premier renewable energy solutions provider dedicated to delivering reliable, efficient, and sustainable power systems for homes, businesses, and industrial facilities.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-semibold text-[#e8d28a]">
              <Sparkles className="w-3.5 h-3.5 text-[#c9a84c]" />
              <span>Clean Power for a Greener Tomorrow</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif-title text-base font-bold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[#b8d4c2] hover:text-[#c9a84c] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#b8d4c2] hover:text-[#c9a84c] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#b8d4c2] hover:text-[#c9a84c] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/merchandise" className="text-[#b8d4c2] hover:text-[#c9a84c] transition-colors font-semibold">
                  Merchandise
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-[#b8d4c2] hover:text-[#c9a84c] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#b8d4c2] hover:text-[#c9a84c] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-2">
            <h4 className="font-serif-title text-base font-bold text-white mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-[#b8d4c2]">
              <li>Solar PV Installation</li>
              <li>Commercial Solar</li>
              <li>Inverter & Battery Backup</li>
              <li>Solar Street Lighting</li>
              <li>Energy Audits</li>
              <li>System Maintenance</li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-title text-base font-bold text-white mb-4 uppercase tracking-wider">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm text-[#b8d4c2]">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <a href="tel:2348034713400" className="hover:text-[#c9a84c] transition-colors">
                  +234 803 471 3400
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <a href="tel:2349073234803" className="hover:text-[#c9a84c] transition-colors">
                  +234 907 323 4803
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <a href="tel:2349044527422" className="hover:text-[#c9a84c] transition-colors">
                  +234 904 452 7422
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <a href="mailto:klmenergy06@gmail.com" className="hover:text-[#c9a84c] transition-colors">
                  klmenergy06@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <a
                  href="https://www.instagram.com/klmenergy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c9a84c] transition-colors"
                >
                  @klmenergy
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <span>Branches: Lagos & Abeokuta</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Back To Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a0b8a8]">
          <p>&copy; {new Date().getFullYear()} KLM Energy. All rights reserved. | BN: 3760788</p>

          <div className="flex items-center gap-6">
            <span className="text-[#c9a84c] font-semibold flex items-center gap-1.5">
              Built by{" "}
              <a
                href="tel:07070295803"
                className="no-underline text-[#c9a84c] hover:text-[#e8d28a] transition-colors"
              >
                Code with Hife
              </a>
            </span>
            
            {/* Scroll to Top Trigger */}
            <button
              onClick={scrollToTop}
              className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#0a2e1a] border border-[#c9a84c]/40 text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#06150c] active:scale-95 transition-all duration-300 shadow-md group"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
