"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import {
  Zap,
  ArrowRight,
  CheckCircle,
  Sparkles,
  WhatsApp,
  Sun,
  BatteryCharging,
  Lightbulb,
  Fan,
  Flame,
  Monitor,
  Droplets,
  Factory,
} from "../components/Icons";

// ──────────────────────────────────────────────
// Appliance data: name, watts, category
// ──────────────────────────────────────────────
const applianceGroups = [
  {
    category: "Lighting",
    icon: Lightbulb,
    appliances: [
      { id: "led_bulb", name: "LED Bulb (9–15W)", watts: 12 },
      { id: "fluorescent", name: "Fluorescent Lamp (40W)", watts: 40 },
      { id: "outdoor_light", name: "Outdoor Floodlight (50W)", watts: 50 },
    ],
  },
  {
    category: "Cooling & Fans",
    icon: Fan,
    appliances: [
      { id: "ceiling_fan", name: "Ceiling Fan", watts: 75 },
      { id: "standing_fan", name: "Standing Fan", watts: 60 },
      { id: "ac_1hp", name: "Air Conditioner (1HP)", watts: 750 },
      { id: "ac_1_5hp", name: "Air Conditioner (1.5HP)", watts: 1100 },
      { id: "ac_2hp", name: "Air Conditioner (2HP)", watts: 1500 },
    ],
  },
  {
    category: "Kitchen & Appliances",
    icon: Flame,
    appliances: [
      { id: "fridge", name: "Refrigerator (Medium)", watts: 150 },
      { id: "fridge_large", name: "Refrigerator (Large/Double-Door)", watts: 250 },
      { id: "freezer", name: "Deep Freezer / Chest Freezer", watts: 200 },
      { id: "microwave", name: "Microwave Oven", watts: 1200 },
      { id: "electric_kettle", name: "Electric Kettle", watts: 2000 },
      { id: "blender", name: "Blender / Juicer", watts: 350 },
      { id: "toaster", name: "Toaster", watts: 900 },
      { id: "rice_cooker", name: "Rice Cooker", watts: 700 },
    ],
  },
  {
    category: "Entertainment & Office",
    icon: Monitor,
    appliances: [
      { id: "tv_32", name: 'TV – 32"', watts: 40 },
      { id: "tv_43", name: 'TV – 43" Smart TV', watts: 80 },
      { id: "tv_55", name: 'TV – 55" Smart TV', watts: 120 },
      { id: "decoder", name: "DSTV / Decoder", watts: 20 },
      { id: "laptop", name: "Laptop", watts: 65 },
      { id: "desktop", name: "Desktop PC + Monitor", watts: 250 },
      { id: "phone_charger", name: "Phone Charger", watts: 10 },
      { id: "wifi_router", name: "WiFi Router", watts: 15 },
      { id: "printer", name: "Printer", watts: 100 },
    ],
  },
  {
    category: "Water & Pumping",
    icon: Droplets,
    appliances: [
      { id: "water_pump_0_5", name: "Water Pump (0.5HP)", watts: 375 },
      { id: "water_pump_1", name: "Water Pump (1HP)", watts: 750 },
      { id: "water_pump_2", name: "Water Pump (2HP)", watts: 1500 },
    ],
  },
  {
    category: "Industrial / Heavy Loads",
    icon: Factory,
    appliances: [
      { id: "electric_iron", name: "Electric Pressing Iron", watts: 1000 },
      { id: "washing_machine", name: "Washing Machine", watts: 1500 },
      { id: "electric_stove", name: "Electric Cooker / Stove", watts: 2000 },
      { id: "welding_machine", name: "Welding Machine", watts: 3000 },
      { id: "borehole_pump", name: "Borehole Submersible Pump (1HP)", watts: 750 },
    ],
  },
];

type ApplianceQty = Record<string, number>;

function getPackageRecommendation(totalWatts: number) {
  if (totalWatts === 0) return null;
  if (totalWatts <= 3000) {
    return {
      name: "Basic Solar Package",
      spec: "5kVA Pure Sine Wave Inverter + 4× 300W Panels + 2× 200Ah Batteries",
      badge: "Essential Power",
      color: "from-[#0a2e1a] to-[#06150c]",
      borderColor: "border-[#c9a84c]/50",
    };
  } else if (totalWatts <= 10000) {
    return {
      name: "Classic Solar Package",
      spec: "10–15kVA Hybrid Inverter + 8× 550W Panels + Lithium Battery Bank",
      badge: "MOST POPULAR",
      color: "from-[#c9a84c]/10 to-[#06150c]",
      borderColor: "border-[#c9a84c]",
    };
  } else {
    return {
      name: "Enigma Industrial Package",
      spec: "20kVA+ Three-Phase Inverter + Lithium Bank (20kWh+) + 16+ Solar Panels",
      badge: "Heavy-Duty Industrial",
      color: "from-[#06150c] to-black",
      borderColor: "border-[#e8d28a]/60",
    };
  }
}

export default function EnergyCalculatorPage() {
  const [quantities, setQuantities] = useState<ApplianceQty>({});
  const whatsappNumber = "2348034713400";

  const totalWatts = useMemo(() => {
    let total = 0;
    for (const group of applianceGroups) {
      for (const appliance of group.appliances) {
        const qty = quantities[appliance.id] ?? 0;
        total += qty * appliance.watts;
      }
    }
    return total;
  }, [quantities]);

  const totalKW = (totalWatts / 1000).toFixed(2);
  const recommendation = useMemo(() => getPackageRecommendation(totalWatts), [totalWatts]);

  const handleQtyChange = (id: string, value: string) => {
    const parsed = parseInt(value, 10);
    setQuantities((prev) => ({
      ...prev,
      [id]: isNaN(parsed) || parsed < 0 ? 0 : parsed,
    }));
  };

  const handleIncrement = (id: string) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const handleDecrement = (id: string) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) - 1),
    }));
  };

  const handleReset = () => setQuantities({});

  const buildWhatsappMsg = () => {
    let lines = `Hello KLM Energy,\n\nI completed the Energy Load Calculator on your website.\n\n*My Total Power Load: ${totalWatts}W (${totalKW} kW)*\n\n*Appliance Breakdown:*\n`;
    for (const group of applianceGroups) {
      for (const appliance of group.appliances) {
        const qty = quantities[appliance.id] ?? 0;
        if (qty > 0) {
          lines += `• ${appliance.name} × ${qty} = ${qty * appliance.watts}W\n`;
        }
      }
    }
    if (recommendation) {
      lines += `\n*Recommended Package:* ${recommendation.name}\n`;
    }
    lines += `\nPlease provide me with a detailed solar system quote based on this load.`;
    return lines;
  };

  const totalAppliances = Object.values(quantities).reduce((a, b) => a + b, 0);

  return (
    <main className="min-h-screen bg-[#06150c] text-[#f8f6f0] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* ── Hero Header ── */}
      <section className="relative pt-36 pb-16 bg-gradient-to-b from-[#0a2e1a] via-[#06150c] to-[#06150c] border-b border-[#c9a84c]/20">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-[#c9a84c]/[0.08] rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#0a2e1a]/60 rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <ScrollReveal direction="up" delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/40 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-5">
              <Zap className="w-3.5 h-3.5" />
              <span>Free Load Assessment Tool</span>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={150}>
            <h1 className="font-serif-title text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
              Energy Load <span className="text-gold-gradient">Calculator</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <p className="text-base sm:text-lg text-[#b8d4c2] max-w-2xl mx-auto leading-relaxed">
              Enter the quantity of each appliance in your home or office. We will instantly
              calculate your total power load and recommend the perfect solar package.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Main Calculator Layout ── */}
      <section className="py-16 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 xl:gap-10 items-start">

            {/* LEFT: Appliance Groups */}
            <div className="xl:col-span-2 space-y-6">
              {applianceGroups.map((group) => {
                const GroupIcon = group.icon;
                return (
                  <ScrollReveal key={group.category} direction="up" delay={100}>
                    <div className="rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/15 overflow-hidden shadow-xl">
                      {/* Group Header */}
                      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 bg-[#0a2e1a]/50">
                        <div className="w-8 h-8 rounded-lg bg-[#c9a84c]/20 border border-[#c9a84c]/30 flex items-center justify-center shrink-0">
                          <GroupIcon className="w-4 h-4 text-[#c9a84c]" />
                        </div>
                        <h2 className="font-serif-title text-base font-bold text-white tracking-wide">
                          {group.category}
                        </h2>
                      </div>

                    {/* Appliance Rows */}
                    <div className="divide-y divide-white/[0.07]">
                      {group.appliances.map((appliance) => {
                        const qty = quantities[appliance.id] ?? 0;
                        const lineWatts = qty * appliance.watts;
                        return (
                          <div
                            key={appliance.id}
                            className={`flex items-center gap-4 px-5 py-3.5 transition-colors duration-200 ${qty > 0 ? "bg-[#c9a84c]/[0.06]" : "hover:bg-white/[0.03]"
                              }`}
                          >
                              {/* Name */}
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-white truncate">
                                  {appliance.name}
                                </p>
                                <p className="text-xs text-[#a0b8a8]">
                                  {appliance.watts}W per unit
                                </p>
                              </div>

                              {/* Qty Stepper */}
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  onClick={() => handleDecrement(appliance.id)}
                                  aria-label={`Decrease ${appliance.name}`}
                                  className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 text-white font-bold text-sm flex items-center justify-center hover:bg-[#c9a84c] hover:text-[#06150c] hover:border-[#c9a84c] transition-all duration-200 active:scale-90"
                                >
                                  −
                                </button>

                                <input
                                  type="number"
                                  min="0"
                                  max="99"
                                  value={qty === 0 ? "" : qty}
                                  onChange={(e) => handleQtyChange(appliance.id, e.target.value)}
                                  placeholder="0"
                                  aria-label={`Quantity for ${appliance.name}`}
                                  id={`qty-${appliance.id}`}
                                  className="w-12 text-center text-sm font-bold text-white bg-white/5 border border-white/20 rounded-lg py-1.5 focus:outline-none focus:border-[#c9a84c] transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                />

                                <button
                                  onClick={() => handleIncrement(appliance.id)}
                                  aria-label={`Increase ${appliance.name}`}
                                  className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 text-white font-bold text-sm flex items-center justify-center hover:bg-[#c9a84c] hover:text-[#06150c] hover:border-[#c9a84c] transition-all duration-200 active:scale-90"
                                >
                                  +
                                </button>
                              </div>

                              {/* Line Total */}
                              <div className="w-20 text-right shrink-0">
                                {qty > 0 ? (
                                  <span className="text-sm font-extrabold text-[#c9a84c]">
                                    {lineWatts.toLocaleString()}W
                                  </span>
                                ) : (
                                  <span className="text-xs text-gray-500">—</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}

              {/* Reset */}
              {totalAppliances > 0 && (
                <div className="text-right">
                  <button
                    onClick={handleReset}
                    className="text-xs text-gray-400 hover:text-red-400 transition-colors underline underline-offset-2"
                  >
                    Reset all quantities
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT: Sticky Result Panel */}
            <div className="xl:col-span-1">
              <div className="sticky top-28 space-y-5">

                {/* Total Power Card */}
                <ScrollReveal direction="left" delay={200}>
                  <div className="rounded-3xl p-7 bg-gradient-to-br from-[#0a2e1a] via-[#06150c] to-black border border-[#c9a84c]/40 shadow-2xl shadow-black">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-[#c9a84c]" />
                      <span className="text-xs font-bold uppercase tracking-widest text-[#c9a84c]">
                        Your Total Load
                      </span>
                    </div>

                    <div className="mt-4 text-center">
                      <p
                        className={`font-serif-title font-extrabold leading-none transition-all duration-500 ${totalWatts === 0
                          ? "text-5xl text-white/30"
                          : totalWatts > 10000
                            ? "text-4xl sm:text-5xl text-[#e8d28a]"
                            : "text-5xl sm:text-6xl text-[#c9a84c]"
                          }`}
                      >
                        {totalWatts === 0 ? "0W" : `${totalWatts.toLocaleString()}W`}
                      </p>
                      {totalWatts > 0 && (
                        <p className="text-sm text-[#b8d4c2] mt-2 font-semibold">
                          ≈ {totalKW} kW
                        </p>
                      )}
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-6">
                      <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700 ease-out"
                          style={{
                            width: `${Math.min((totalWatts / 20000) * 100, 100)}%`,
                            background:
                              totalWatts === 0
                                ? "transparent"
                                : totalWatts > 10000
                                  ? "linear-gradient(90deg, #c9a84c, #e8d28a)"
                                  : "linear-gradient(90deg, #4ade80, #c9a84c)",
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                        <span>0W</span>
                        <span>10kW</span>
                        <span>20kW+</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10 text-center">
                        <p className="text-lg font-extrabold text-white">{totalAppliances}</p>
                        <p className="text-[10px] text-[#a0b8a8] font-semibold">Total Units</p>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10 text-center">
                        <p className="text-lg font-extrabold text-white">{totalKW}</p>
                        <p className="text-[10px] text-[#a0b8a8] font-semibold">Kilowatts (kW)</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Recommendation Card */}
                {recommendation && (
                  <ScrollReveal direction="left" delay={250}>
                    <div
                      className={`rounded-3xl p-6 bg-gradient-to-b ${recommendation.color} border ${recommendation.borderColor} shadow-2xl shadow-black transition-all duration-500`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <Sun className="w-4 h-4 text-[#c9a84c]" />
                        <span className="text-xs font-bold uppercase tracking-widest text-[#c9a84c]">
                          Recommended Package
                        </span>
                      </div>
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-[#c9a84c] text-[#06150c] mb-3">
                        {recommendation.badge}
                      </span>
                      <h3 className="font-serif-title text-lg font-bold text-white mb-2">
                        {recommendation.name}
                      </h3>
                      <p className="text-xs text-[#b8d4c2] leading-relaxed mb-5">
                        {recommendation.spec}
                      </p>

                      <div className="space-y-2 mb-5">
                        {[
                          "Sized for your exact load",
                          "Tier-1 solar equipment",
                          "Professional installation",
                          "25-year panel warranty",
                        ].map((f) => (
                          <div key={f} className="flex items-center gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-[#c9a84c] shrink-0" />
                            <span className="text-xs text-gray-200">{f}</span>
                          </div>
                        ))}
                      </div>

                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                          buildWhatsappMsg()
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        id="whatsapp-quote-btn"
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-xs uppercase tracking-wider shadow-xl hover:shadow-[#c9a84c]/40 hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <WhatsApp className="w-4 h-4 fill-current shrink-0" />
                        <span>Get Quote on WhatsApp</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  </ScrollReveal>
                )}

                {/* Empty state */}
                {totalWatts === 0 && (
                  <ScrollReveal direction="left" delay={250}>
                    <div className="rounded-3xl p-6 bg-white/[0.04] border border-white/10 text-center">
                      <BatteryCharging className="w-10 h-10 text-[#c9a84c]/40 mx-auto mb-3" />
                      <p className="text-sm text-[#b8d4c2] font-medium">
                        Enter quantities above to see your total load and get a package recommendation.
                      </p>
                    </div>
                  </ScrollReveal>
                )}

                {/* Back link */}
                <ScrollReveal direction="left" delay={300}>
                  <Link
                    href="/#services"
                    className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a84c] hover:text-[#e8d28a] transition-colors py-2"
                  >
                    ← Back to Services
                  </Link>
                </ScrollReveal>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-16 bg-gradient-to-r from-[#0a2e1a] via-[#06150c] to-[#0a2e1a] border-t border-[#c9a84c]/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal direction="up" delay={100}>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Need a Professional On-Site Energy Audit?
            </h2>
            <p className="text-sm text-[#b8d4c2] max-w-xl mx-auto mb-6">
              Our certified energy consultants will visit your property, assess your full power
              requirements and design a custom solar blueprint — at zero cost.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-xs uppercase tracking-wider shadow-xl hover:shadow-[#c9a84c]/40 hover:scale-105 transition-all duration-300"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}