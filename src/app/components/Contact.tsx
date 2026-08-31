"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Phone, Mail, MapPin, Send, Sparkles, CheckCircle, WhatsApp, Instagram } from "./Icons";

export default function Contact() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Residential Solar System",
    message: "",
  });

  const whatsappNumber = "2348034713400";
  const displayPhone = "+234 803 471 3400";
  const phones = [
    { num: "2348034713400", label: "+234 803 471 3400" },
    { num: "2349073234803", label: "+234 907 323 4803" },
    { num: "2349044527422", label: "+234 904 452 7422" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Format pre-filled WhatsApp message
    const msg = `Hello KLM Energy,\n\nI would like to request a Solar Quote.\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Service Needed:* ${formData.service}\n*Message/Requirements:* ${formData.message || "N/A"}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "Residential Solar System",
        message: "",
      });
    }, 5000);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-gradient-to-b from-[#06150c] via-[#0a2e1a] to-[#06150c] text-[#f8f6f0] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 w-[30rem] h-[30rem] bg-[#c9a84c]/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>

          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
            Request a Free <span className="text-gold-gradient">Solar Quote</span>
          </h2>

          <p className="text-base sm:text-lg text-[#b8d4c2] font-normal leading-relaxed">
            Ready to transition to clean, uninterrupted energy? Contact our team for expert advice, site surveys, and instant WhatsApp proposals.
          </p>
        </div>

        {/* Symmetrical 2-Column Form & Info Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column — Contact Information Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0a2e1a] via-[#06150c] to-black/90 border border-[#c9a84c]/35 shadow-2xl space-y-8">
            <div>
              <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-white border-b border-white/10 pb-4 mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-4">
                {/* Phone Cards */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#c9a84c]/50 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center shrink-0 border border-[#c9a84c]/30 text-[#c9a84c]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-[#c9a84c] tracking-wider block">
                      Call Us Direct
                    </span>
                    {phones.map((p) => (
                      <a
                        key={p.num}
                        href={`tel:${p.num}`}
                        className="text-sm font-bold text-white hover:text-[#e8d28a] transition-colors mt-0.5 block"
                      >
                        {p.label}
                      </a>
                    ))}
                    <span className="text-xs text-[#a0b8a8]">Mon - Sat: 8:00 AM - 6:00 PM</span>
                  </div>
                </div>

                {/* Direct WhatsApp Chat Card */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/40 text-emerald-400">
                    <WhatsApp className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-emerald-400 tracking-wider block">
                      Instant WhatsApp Chat
                    </span>
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-white hover:text-emerald-300 transition-colors mt-0.5 block"
                    >
                      {displayPhone}
                    </a>
                    <span className="text-xs text-emerald-300/80">Available 24/7 for fast response</span>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#c9a84c]/50 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center shrink-0 border border-[#c9a84c]/30 text-[#c9a84c]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-[#c9a84c] tracking-wider block">
                      Email Support
                    </span>
                    <a
                      href="mailto:klmenergy06@gmail.com"
                      className="text-base font-bold text-white hover:text-[#e8d28a] transition-colors mt-0.5 block"
                    >
                      klmenergy06@gmail.com
                    </a>
                    <span className="text-xs text-[#a0b8a8]">Fast response within 2 hours</span>
                  </div>
                </div>

                {/* Instagram Card */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#c9a84c]/50 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center shrink-0 border border-[#c9a84c]/30 text-[#c9a84c]">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-[#c9a84c] tracking-wider block">
                      Instagram
                    </span>
                    <a
                      href="https://www.instagram.com/klmenergy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-white hover:text-[#e8d28a] transition-colors mt-0.5 block"
                    >
                      @klmenergy
                    </a>
                    <span className="text-xs text-[#a0b8a8]">Follow us for solar updates</span>
                  </div>
                </div>

                {/* Location Card */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#c9a84c]/50 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/20 flex items-center justify-center shrink-0 border border-[#c9a84c]/30 text-[#c9a84c]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-[#c9a84c] tracking-wider block">
                      Branches
                    </span>
                    <p className="text-base font-bold text-white mt-0.5">
                      Lagos & Abeokuta
                    </p>
                    <span className="text-xs text-[#a0b8a8]">Serving Pan-African Communities</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Guarantee Callout */}
            <div className="p-5 rounded-2xl bg-[#0a2e1a]/80 border border-[#c9a84c]/30 flex items-center gap-4 mt-6">
              <CheckCircle className="w-7 h-7 text-[#c9a84c] shrink-0" />
              <p className="text-xs text-[#b8d4c2] font-medium leading-relaxed">
                Free initial solar load consultation & Tier-1 solar panel performance warranty.
              </p>
            </div>
          </div>

          {/* Right Column — Symmetrical Contact Form with WhatsApp Submit */}
          <div className="lg:col-span-7 flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] backdrop-blur-2xl border border-white/15 shadow-2xl shadow-black">
            
            {submitted ? (
              <div className="py-16 flex flex-col items-center text-center space-y-4 my-auto">
                <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xl shadow-emerald-500/30 animate-bounce">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <h3 className="font-serif-title text-2xl font-bold text-white">
                  Opening WhatsApp...
                </h3>
                <p className="text-sm text-[#b8d4c2] max-w-md">
                  Your quote details have been formatted. Click send in WhatsApp to instantly chat with our lead solar engineer at <span className="text-[#c9a84c] font-semibold">{displayPhone}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 flex flex-col justify-between h-full">
                <div>
                  <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-white mb-2">
                    Send Us a Quote Request
                  </h3>
                  <p className="text-xs sm:text-sm text-[#b8d4c2] mb-6 font-normal">
                    Fill in your details below to send an instant request via WhatsApp or email.
                  </p>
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
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="info@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+234..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                      Solution Needed
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "Energy Audit & Consultancy") {
                          router.push("/energy-calculator");
                          return;
                        }
                        setFormData({ ...formData, service: val });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#0a2e1a] border border-white/15 text-white focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                    >
                      <option value="Basic Solar Package (5kVA)">Basic Solar Package (5kVA)</option>
                      <option value="Classic Solar Package (10-15kVA)">Classic Solar Package (10-15kVA)</option>
                      <option value="Enigma Industrial Package (20kVA+)">Enigma Industrial Package (20kVA+)</option>
                      <option value="Residential Solar System">Residential Solar System</option>
                      <option value="Commercial & Industrial Solar">Commercial & Industrial Solar</option>
                      <option value="Inverter & Battery Backup">Inverter & Battery Backup</option>
                      <option value="Solar Street Lighting">Solar Street Lighting</option>
                      <option value="Energy Audit & Consultancy">Energy Audit & Consultancy (Opens Energy Load Calculator)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Message / Energy Requirements
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your power load (appliances, estimated daily energy usage)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-[#c9a84c] transition-all text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-[#c9a84c] to-[#b8942e] text-[#06150c] font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-[#c9a84c]/30 hover:shadow-[#c9a84c]/50 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 mt-2"
                >
                  <WhatsApp className="w-5 h-5 fill-current" />
                  <span>Send Quote via WhatsApp ({displayPhone})</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
