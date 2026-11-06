"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import {
  Sparkles,
  Zap,
  CheckCircle,
  WhatsApp,
  Mail,
} from "../components/Icons";

export default function GetQuotePage() {
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState("Classic Solar Package (10-15kVA)");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const whatsappNumber = "2349073234803";
  const officialEmail = "klmenergy06@gmail.com";

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const quoteMsg = `Hello KLM Energy,\n\nI would like to request a Solar Quote.\n\n*Name:* ${fullName}\n*Phone:* ${phone}\n*Email:* ${email}\n*Location:* ${location || "Nigeria"}\n*Package Choice:* ${selectedPackage}\n*Notes:* ${message || "N/A"}`;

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
              Choose a pre-engineered signature solar package for an instant direct WhatsApp quote, or fill in your details below to submit a custom specification.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 1: Pre-Engineered Solar Packages (Direct WhatsApp Quote) */}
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
                Select a signature package below to send a predetermined quote request directly to our lead solar engineers via WhatsApp.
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

      {/* SECTION 2: Direct Quote Request Form */}
      <section className="py-24 bg-gradient-to-b from-[#06150c] via-[#0a2e1a] to-[#06150c] relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <ScrollReveal direction="up" delay={200}>
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] backdrop-blur-2xl border border-white/15 shadow-2xl shadow-black">
              
              {submitted ? (
                <div className="py-20 flex flex-col items-center text-center space-y-4 my-auto">
                  <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xl shadow-emerald-500/30 animate-bounce">
                    <CheckCircle className="w-9 h-9" />
                  </div>
                  <h3 className="font-serif-title text-2xl font-bold text-white">
                    Quote Form Formatted!
                  </h3>
                  <p className="text-sm text-[#b8d4c2] max-w-md">
                    Your quote specifications have been forwarded. Our engineers are reviewing your details now.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                  <div className="text-center max-w-2xl mx-auto mb-8">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a84c] mb-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Custom Specification Form</span>
                    </div>
                    <h3 className="font-serif-title text-3xl sm:text-4xl font-bold text-white mb-2">
                      Request Your Detailed Proposal
                    </h3>
                    <p className="text-xs sm:text-sm text-[#b8d4c2]">
                      Fill out your contact info and preferred solar solution for a formal quote proposal.
                    </p>
                  </div>

                  {/* Package Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                      Select Solar Package / Solution
                    </label>
                    <select
                      value={selectedPackage}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "Energy Audit & Consultancy") {
                          router.push("/energy-calculator");
                          return;
                        }
                        setSelectedPackage(val);
                      }}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a2e1a] border border-white/20 text-white font-medium focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                    >
                      <option value="Basic Solar Package (5kVA)">Basic Solar Package (5kVA Inverter + 4 Panels)</option>
                      <option value="Classic Solar Package (10-15kVA)">Classic Solar Package (10-15kVA + Lithium Storage - MOST POPULAR)</option>
                      <option value="Enigma Industrial Package (20kVA+)">Enigma Industrial Package (20kVA+ Three-Phase)</option>
                      <option value="Custom Residential Solar Rooftop">Custom Residential Solar Rooftop</option>
                      <option value="Commercial & Industrial Solar Grid">Commercial & Industrial Solar Grid</option>
                      <option value="Solar Street Lighting Solution">Solar Street Lighting Solution</option>
                      <option value="Energy Audit & Consultancy">Energy Audit & Consultancy (Opens Energy Load Calculator)</option>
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
                      <span>Submit Quote via WhatsApp (+234 907 323 4803)</span>
                    </button>

                    <a
                      href={`mailto:${officialEmail}?subject=Solar%20Quote%20Request%20-%20${encodeURIComponent(fullName)}&body=Hello%20KLM%20Energy,%0A%0AI%20would%20like%20to%20request%20a%20solar%20quote.%0APackage:%20${encodeURIComponent(selectedPackage)}%0APhone:%20${encodeURIComponent(phone)}`}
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
      </section>

      <Footer />
    </main>
  );
}
