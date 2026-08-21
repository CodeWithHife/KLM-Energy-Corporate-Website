"use client";

import Image from "next/image";
import Link from "next/link";
import { Zap, ArrowRight, ShieldCheck, Sun, BatteryCharging, Sparkles } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#06150c]">
      {/* Full-Bleed Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero/hero.jpeg"
          alt="KLM Energy Solar Panels Landscape"
          fill
          priority
          quality={95}
          className="object-cover object-center scale-100 transform transition-transform duration-1000"
        />
        {/* Extra Light Hunter Green Overlay — high clarity with elegant green tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06150c]/70 via-[#0a2e1a]/35 to-[#0a2e1a]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-[#06150c]/15 to-[#0a2e1a]/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#0a2e1a]/40 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Floating Emerald & Gold Ambient Glows */}
      <div className="absolute top-1/3 -left-20 w-[30rem] h-[30rem] bg-[#0a2e1a]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#c9a84c]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            <ScrollReveal direction="up" delay={100}>
              <h1 className="font-serif-title text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                Powering Tomorrow with{" "}
                <span className="block mt-1 text-gold-gradient drop-shadow-[0_4px_20px_rgba(201,168,76,0.35)]">
                  Renewable Energy
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <p className="text-base sm:text-lg lg:text-xl text-[#d1e5d9] max-w-2xl leading-relaxed mb-10 font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                KLM Energy is a leading renewable energy solutions provider dedicated to delivering reliable, efficient, and sustainable power systems for homes, businesses, institutions, and industrial facilities.
              </p>
            </ScrollReveal>

            {/* Hero CTAs */}
            <ScrollReveal direction="up" delay={300} className="w-full sm:w-auto">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-10">
                <Link
                  href="/quote"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-[#c9a84c]/30 hover:shadow-[#c9a84c]/60 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group text-center"
                >
                  <Zap className="w-4 h-4 fill-current transition-transform duration-300 group-hover:scale-110 shrink-0" />
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
                </Link>

                <Link
                  href="/#services"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#0a2e1a]/70 hover:bg-[#0a2e1a] text-[#f8f6f0] border border-[#c9a84c]/40 hover:border-[#c9a84c] font-bold text-xs sm:text-sm tracking-wide backdrop-blur-md shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-center"
                >
                  <span>Explore Solutions</span>
                </Link>
              </div>
            </ScrollReveal>

            {/* Styled Luxury Glass Stat Cards with Staggered Scroll Reveal */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ScrollReveal direction="up" delay={350}>
                <div className="group relative p-5 rounded-2xl bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl border border-white/15 hover:border-[#c9a84c]/60 transition-all duration-300 shadow-xl hover:scale-[1.03]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif-title text-3xl sm:text-4xl font-extrabold text-[#c9a84c] group-hover:text-[#e8d28a] transition-colors">
                      25+
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center border border-[#c9a84c]/30">
                      <Sun className="w-4 h-4 text-[#c9a84c]" />
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-[#b8d4c2] font-semibold tracking-wide block">
                    Projects Delivered
                  </span>
                  <span className="text-[10px] text-gray-300/70 font-medium">Residential & Commercial</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={450}>
                <div className="group relative p-5 rounded-2xl bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl border border-white/15 hover:border-[#c9a84c]/60 transition-all duration-300 shadow-xl hover:scale-[1.03]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif-title text-3xl sm:text-4xl font-extrabold text-[#c9a84c] group-hover:text-[#e8d28a] transition-colors">
                      100%
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center border border-[#c9a84c]/30">
                      <ShieldCheck className="w-4 h-4 text-[#c9a84c]" />
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-[#b8d4c2] font-semibold tracking-wide block">
                    Client Satisfaction
                  </span>
                  <span className="text-[10px] text-gray-300/70 font-medium">Verified Reviews</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={550}>
                <div className="group relative p-5 rounded-2xl bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl border border-white/15 hover:border-[#c9a84c]/60 transition-all duration-300 shadow-xl hover:scale-[1.03]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif-title text-3xl sm:text-4xl font-extrabold text-[#c9a84c] group-hover:text-[#e8d28a] transition-colors">
                      5+
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center border border-[#c9a84c]/30">
                      <Sparkles className="w-4 h-4 text-[#c9a84c]" />
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-[#b8d4c2] font-semibold tracking-wide block">
                    Years Experience
                  </span>
                  <span className="text-[10px] text-gray-300/70 font-medium">Industry Leaders</span>
                </div>
              </ScrollReveal>
            </div>

          </div>

          {/* Right Hero Feature Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <ScrollReveal direction="left" delay={300} className="w-full max-w-md lg:max-w-none">
              <div className="relative rounded-3xl p-7 sm:p-8 bg-gradient-to-br from-[#0a2e1a]/90 via-[#06150c]/95 to-black/90 backdrop-blur-2xl border border-[#c9a84c]/40 shadow-2xl shadow-black space-y-6">

                {/* Header info */}
                <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#c9a84c] via-[#e8d28a] to-[#9e7f2c] p-0.5 shadow-lg shadow-[#c9a84c]/30 group">
                    <div className="w-full h-full bg-[#06150c] rounded-[14px] flex items-center justify-center">
                      <Sun className="w-7 h-7 text-[#c9a84c] animate-spin-slow" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif-title text-xl font-bold text-white tracking-tight">
                      KLM Solar Excellence
                    </h3>
                    <p className="text-xs text-[#a0b8a8] font-medium mt-0.5">
                      Clean, Uninterrupted & Affordable Power
                    </p>
                  </div>
                </div>

                {/* Styled Feature Pills */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 border border-white/15 backdrop-blur-sm shadow-md hover:border-[#c9a84c]/50 transition-all">
                    <div className="w-8 h-8 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center shrink-0 border border-[#c9a84c]/30">
                      <ShieldCheck className="w-4.5 h-4.5 text-[#c9a84c]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Tier-1 High-Efficiency Panels</h4>
                      <p className="text-[11px] text-gray-300/80">Maximized solar output</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 border border-white/15 backdrop-blur-sm shadow-md hover:border-[#c9a84c]/50 transition-all">
                    <div className="w-8 h-8 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center shrink-0 border border-[#c9a84c]/30">
                      <BatteryCharging className="w-4.5 h-4.5 text-[#c9a84c]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Lithium Battery Backup</h4>
                      <p className="text-[11px] text-gray-300/80">24/7 continuous electricity</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 border border-white/15 backdrop-blur-sm shadow-md hover:border-[#c9a84c]/50 transition-all">
                    <div className="w-8 h-8 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center shrink-0 border border-[#c9a84c]/30">
                      <Sparkles className="w-4.5 h-4.5 text-[#c9a84c]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Zero Grid Dependence</h4>
                      <p className="text-[11px] text-gray-300/80">Lower costs & zero emissions</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Status Bar */}
                <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-bold text-emerald-300">
                      System Operational
                    </span>
                  </div>
                  <span className="text-xs text-[#e8d28a] font-mono font-extrabold uppercase tracking-wider">
                    100% Eco-Friendly
                  </span>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
