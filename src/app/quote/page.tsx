"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import {
  Sparkles,
  Zap,
  Sun,
  ShieldCheck,
  CheckCircle,
  WhatsApp,
  Mail,
  Phone,
  ArrowRight,
} from "../components/Icons";

export default function GetQuotePage() {
  const [selectedPackage, setSelectedPackage] = useState("Classic Solar Package (10-15kVA)");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Power Load Estimator State
  const [appliances, setAppliances] = useState({
    ac: 0,
    fridge: 1,
    freezer: 0,
    tv: 2,
    fans: 4,
    lights: 8,
    pump: 1,
  });

  const whatsappNumber = "2348034713400";
  const officialEmail = "klmenergy06@gmail.com";

  // Calculate estimated total load in Watts
  const estimatedWattage =
    appliances.ac * 1500 +
    appliances.fridge * 250 +
    appliances.freezer * 350 +
    appliances.tv * 120 +
    appliances.fans * 75 +
    appliances.lights * 15 +
    appliances.pump * 1000;

  const getRecommendedSystem = () => {
    if (estimatedWattage <= 2000) return "5kVA Basic Solar System";
    if (estimatedWattage <= 5000) return "10kVA - 15kVA Classic Solar System";
    return "20kVA+ Enigma Industrial System";
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const quoteMsg = `Hello KLM Energy,\n\nI would like to request a Custom Solar Quote.\n\n*Name:* ${fullName}\n*Phone:* ${phone}\n*Email:* ${email}\n*Location:* ${location || "Nigeria"}\n*Package Choice:* ${selectedPackage}\n*Est. Load:* ${estimatedWattage} Watts (${getRecommendedSystem()})\n*Notes:* ${message || "N/A"}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quoteMsg)}`;
    window.open(url, "_blank");

    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const preEngineeredPackages = [
    {
      name: "Basic Solar Package",
      capacity: "5kVA Inverter + 4x Panels + 2x Batteries",
      description: "Ideal for apartments & small offices (TV, fans, fridge, lighting).",
      whatsappMsg:
        "Hello KLM Energy, I would like to get a quote for the Basic Solar Package (5kVA Inverter + 4x Panels + 2x Batteries). Please send me the price, system details, and installation timeline.",
      badge: "5kVA Setup",
      popular: false,
    },
    {
      name: "Classic Solar Package",
      capacity: "10kVA-15kVA Inverter + 8x 550W Panels + Lithium Bank",
      description: "Perfect for full homes & commercial offices (ACs, pumps, freezers).",
      whatsappMsg:
        "Hello KLM Energy, I would like to get a quote for the Classic Solar Package (10-15kVA Hybrid Inverter + 8x 550W Panels + Lithium Battery Storage). Please send me the price, system details, and installation timeline.",
      badge: "MOST POPULAR",
      popular: true,
    },
    {
      name: "Enigma Industrial Package",
      capacity: "20kVA+ Three-Phase Inverter + High-Density Lithium Bank",
      description: "Heavy-duty power for factories, estates & commercial grids.",
      whatsappMsg:
        "Hello KLM Energy, I would like to get a quote for the Enigma Industrial Package (20kVA+ Three-Phase Inverter + High-Density Lithium Bank + 16+ Solar Array). Please send me the price, system details, and installation timeline.",
      badge: "20kVA+ Industrial",
      popular: false,
    },
  ];

  return (
    <main className="min-h-screen bg-[#06150c] text-[#f8f6f0] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Intro Header */}
      <section className="relative min-h-[55vh] lg:min-h-[65vh] w-full flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#06150c]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero/hero.jpeg"
            alt="KLM Solar Quote Header"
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
              <span>Instant Solar Quote &amp; Proposal</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <h1 className="font-serif-title text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
              Get Your <span className="text-gold-gradient">Solar Quote</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <p className="text-lg sm:text-xl text-[#d1e5d9] max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-md">
              Choose a pre-engineered signature solar package for an instant direct WhatsApp quote, or calculate your custom power load below.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 1: Pre-Engineered Solar Packages (Direct WhatsApp Quote, No Load Selection Required) */}
      <section className="py-16 bg-gradient-to-b from-[#06150c] via-[#0a2e1a] to-[#06150c] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up" delay={100}>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-3">
                <Zap className="w-3.5 h-3.5 text-[#c9a84c]" />
                <span>Pre-Engineered Solar Packages</span>
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl font-extrabold text-white mb-3">
                Direct <span className="text-gold-gradient">Package Quote</span>
              </h2>
              <p className="text-sm sm:text-base text-[#b8d4c2]">
                Select a package below to send a predetermined quote request directly to our lead solar engineers via WhatsApp. No load calculation needed.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {preEngineeredPackages.map((pkg, idx) => (
              <ScrollReveal key={idx} direction="up" delay={150 + idx * 100}>
                <div
                  className={`p-7 rounded-3xl flex flex-col justify-between h-full transition-all duration-300 ${
                    pkg.popular
                      ? "bg-gradient-to-b from-[#0a2e1a] via-[#06150c] to-black border-2 border-[#c9a84c] shadow-2xl shadow-[#c9a84c]/20 scale-[1.02]"
                      : "bg-white/[0.04] border border-white/15 hover:border-[#c9a84c]/50 shadow-xl"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border ${
                          pkg.popular
                            ? "bg-[#c9a84c] text-[#06150c] border-[#c9a84c] animate-pulse"
                            : "bg-[#0a2e1a] text-[#c9a84c] border-[#c9a84c]/40"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <Zap className="w-5 h-5 text-[#c9a84c]" />
                    </div>

                    <h3 className="font-serif-title text-xl font-bold text-white mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#c9a84c] font-mono font-bold mb-3">
                      {pkg.capacity}
                    </p>
                    <p className="text-xs text-[#b8d4c2] leading-relaxed mb-6">
                      {pkg.description}
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(pkg.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-md ${
                      pkg.popular
                        ? "bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] hover:scale-[1.02]"
                        : "bg-[#0a2e1a] hover:bg-[#c9a84c] text-[#f8f6f0] hover:text-[#06150c] border border-[#c9a84c]/40"
                    }`}
                  >
                    <WhatsApp className="w-4 h-4 fill-current shrink-0" />
                    <span>Get Quote for {pkg.name.replace(" Package", "")}</span>
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Main Quote Calculator & Request Section */}
      <section className="py-24 bg-gradient-to-b from-[#06150c] via-[#0a2e1a] to-[#06150c] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column — Interactive Load Estimator Calculator */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <ScrollReveal direction="right" delay={150}>
                <div className="p-8 rounded-3xl bg-gradient-to-br from-[#0a2e1a] via-[#06150c] to-black border border-[#c9a84c]/40 shadow-2xl space-y-6">
                  
                  <div className="border-b border-white/10 pb-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a84c] mb-1">
                      <Zap className="w-4 h-4" />
                      <span>Step 1: Power Load Estimator</span>
                    </div>
                    <h3 className="font-serif-title text-2xl font-bold text-white">
                      Select Your Appliances
                    </h3>
                    <p className="text-xs text-[#b8d4c2] mt-1">
                      Adjust appliance quantities to estimate your system size.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Air Conditioners */}
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div>
                        <span className="text-sm font-bold text-white block">Air Conditioners (Inverter AC)</span>
                        <span className="text-[11px] text-[#a0b8a8]">~1500W each</span>
                      </div>
                      <div className="flex items-center gap-3 bg-[#06150c] px-3 py-1.5 rounded-xl border border-white/15">
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, ac: Math.max(0, appliances.ac - 1) })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          -
                        </button>
                        <span className="text-sm font-mono font-bold text-white w-4 text-center">{appliances.ac}</span>
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, ac: appliances.ac + 1 })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Refrigerators */}
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div>
                        <span className="text-sm font-bold text-white block">Refrigerators</span>
                        <span className="text-[11px] text-[#a0b8a8]">~250W each</span>
                      </div>
                      <div className="flex items-center gap-3 bg-[#06150c] px-3 py-1.5 rounded-xl border border-white/15">
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, fridge: Math.max(0, appliances.fridge - 1) })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          -
                        </button>
                        <span className="text-sm font-mono font-bold text-white w-4 text-center">{appliances.fridge}</span>
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, fridge: appliances.fridge + 1 })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Deep Freezers */}
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div>
                        <span className="text-sm font-bold text-white block">Deep Freezers</span>
                        <span className="text-[11px] text-[#a0b8a8]">~350W each</span>
                      </div>
                      <div className="flex items-center gap-3 bg-[#06150c] px-3 py-1.5 rounded-xl border border-white/15">
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, freezer: Math.max(0, appliances.freezer - 1) })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          -
                        </button>
                        <span className="text-sm font-mono font-bold text-white w-4 text-center">{appliances.freezer}</span>
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, freezer: appliances.freezer + 1 })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Smart TVs */}
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div>
                        <span className="text-sm font-bold text-white block">Smart TVs</span>
                        <span className="text-[11px] text-[#a0b8a8]">~120W each</span>
                      </div>
                      <div className="flex items-center gap-3 bg-[#06150c] px-3 py-1.5 rounded-xl border border-white/15">
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, tv: Math.max(0, appliances.tv - 1) })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          -
                        </button>
                        <span className="text-sm font-mono font-bold text-white w-4 text-center">{appliances.tv}</span>
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, tv: appliances.tv + 1 })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Water Pumping Machine */}
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div>
                        <span className="text-sm font-bold text-white block">Water Pumping Machine</span>
                        <span className="text-[11px] text-[#a0b8a8]">~1000W each</span>
                      </div>
                      <div className="flex items-center gap-3 bg-[#06150c] px-3 py-1.5 rounded-xl border border-white/15">
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, pump: Math.max(0, appliances.pump - 1) })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          -
                        </button>
                        <span className="text-sm font-mono font-bold text-white w-4 text-center">{appliances.pump}</span>
                        <button
                          type="button"
                          onClick={() => setAppliances({ ...appliances, pump: appliances.pump + 1 })}
                          className="text-[#c9a84c] font-bold text-base px-1"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Estimator Summary Output Box */}
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0a2e1a] via-[#06150c] to-[#0a2e1a] border-2 border-[#c9a84c] shadow-2xl space-y-4">
                    <div className="flex items-center justify-between text-xs sm:text-sm text-[#b8d4c2] uppercase tracking-wider font-bold border-b border-white/10 pb-3">
                      <span>Total Estimated Peak Load</span>
                      <span className="text-[#c9a84c] font-mono text-lg sm:text-xl font-extrabold">{estimatedWattage} W</span>
                    </div>
                    <div className="flex flex-col space-y-1.5 pt-1">
                      <span className="text-xs sm:text-sm text-gray-300 font-bold uppercase tracking-wider">
                        Recommended System Capacity:
                      </span>
                      <span className="text-xl sm:text-2xl lg:text-3xl font-serif-title font-extrabold text-[#c9a84c] drop-shadow-[0_2px_12px_rgba(201,168,76,0.5)]">
                        {getRecommendedSystem()}
                      </span>
                    </div>
                  </div>

                </div>
              </ScrollReveal>

              {/* Direct Help Card */}
              <ScrollReveal direction="right" delay={250}>
                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <WhatsApp className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Need Live Engineer Support?</h4>
                    <p className="text-xs text-[#a0b8a8]">
                      Call or WhatsApp <a href={`tel:${whatsappNumber}`} className="text-[#c9a84c] font-bold hover:underline">+234 803 471 3400</a>
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column — Quote Request Form */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="left" delay={200}>
                <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] backdrop-blur-2xl border border-white/15 shadow-2xl shadow-black">
                  
                  {submitted ? (
                    <div className="py-20 flex flex-col items-center text-center space-y-4 my-auto">
                      <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xl shadow-emerald-500/30 animate-bounce">
                        <CheckCircle className="w-9 h-9" />
                      </div>
                      <h3 className="font-serif-title text-2xl font-bold text-white">
                        Quote Form Formatted!
                      </h3>
                      <p className="text-sm text-[#b8d4c2] max-w-md">
                        Your load calculation and quote specifications have been forwarded. Our engineers are reviewing your details now.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a84c] mb-1">
                          <Sparkles className="w-4 h-4" />
                          <span>Step 2: Submit Your Quote Details</span>
                        </div>
                        <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-white">
                          Solar System Specification
                        </h3>
                      </div>

                      {/* Package Selector */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                          Select Package / Solution
                        </label>
                        <select
                          value={selectedPackage}
                          onChange={(e) => setSelectedPackage(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-[#0a2e1a] border border-white/20 text-white font-medium focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                        >
                          <option value="Basic Solar Package (5kVA)">Basic Solar Package (5kVA Inverter + 4 Panels)</option>
                          <option value="Classic Solar Package (10-15kVA)">Classic Solar Package (10-15kVA + Lithium Storage - MOST POPULAR)</option>
                          <option value="Enigma Industrial Package (20kVA+)">Enigma Industrial Package (20kVA+ Three-Phase)</option>
                          <option value="Custom Residential Solar Rooftop">Custom Residential Solar Rooftop</option>
                          <option value="Commercial & Industrial Solar Grid">Commercial & Industrial Solar Grid</option>
                          <option value="Solar Street Lighting Solution">Solar Street Lighting Solution</option>
                          <option value="Energy Audit & Consultancy">Energy Audit & Consultancy</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Olatunde Musa Okechukwu"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+234 80..."
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="klmenergy06@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                            Installation Location / City
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Ikeja, Lagos"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                          Additional Requirements / Building Notes
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Include roof type (tiled, corrugated metal, concrete slab), current generator rating, or special power requirements..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-3 pt-2">
                        <button
                          type="submit"
                          className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-600 via-[#c9a84c] to-[#b8942e] text-[#06150c] font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-[#c9a84c]/30 hover:shadow-[#c9a84c]/50 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2.5"
                        >
                          <WhatsApp className="w-5 h-5 fill-current" />
                          <span>Submit Quote via WhatsApp (+234 803 471 3400)</span>
                        </button>

                        <a
                          href={`mailto:${officialEmail}?subject=Solar%20Quote%20Request%20-%20${encodeURIComponent(fullName)}&body=Hello%20KLM%20Energy,%0A%0AI%20would%20like%20to%20request%20a%20solar%20quote.%0APackage:%20${encodeURIComponent(selectedPackage)}%0AEst.%20Load:%20${estimatedWattage}W%0APhone:%20${encodeURIComponent(phone)}`}
                          className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
                        >
                          <Mail className="w-4 h-4 text-[#c9a84c]" />
                          <span>Submit Quote via Email ({officialEmail})</span>
                        </a>
                      </div>

                    </form>
                  )}

                </div>
              </ScrollReveal>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
