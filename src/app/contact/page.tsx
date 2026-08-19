"use client";

import Image from "next/image";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import { Sparkles, Phone, Mail, MapPin, WhatsApp } from "../components/Icons";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#06150c] text-[#f8f6f0] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Header for Contact Page */}
      <section className="relative min-h-[50vh] lg:min-h-[60vh] w-full flex items-center justify-center pt-32 pb-16 overflow-hidden bg-[#06150c]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero/hero.jpeg"
            alt="KLM Energy Contact Header"
            fill
            priority
            quality={90}
            className="object-cover object-center scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06150c]/95 via-[#0a2e1a]/85 to-[#06150c]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-transparent to-black/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <ScrollReveal direction="up" delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a]/80 border border-[#c9a84c]/40 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-6 backdrop-blur-md shadow-lg">
              <Sparkles className="w-4 h-4 text-[#c9a84c]" />
              <span>We are Here to Help</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <h1 className="font-serif-title text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
              Contact <span className="text-gold-gradient">KLM Energy</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <p className="text-lg sm:text-xl text-[#d1e5d9] max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-md">
              Have questions about solar installations, system sizing, or package quotes? Get in touch with our certified engineers via phone, email, or instant WhatsApp.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Interactive Contact Section */}
      <Contact />

      <Footer />
    </main>
  );
}
