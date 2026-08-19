"use client";

import { useState } from "react";
import { ChevronDown, Sparkles } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What types of solar energy systems does KLM Energy offer?",
      answer:
        "We offer custom solar PV systems for residential, commercial, and industrial clients — including grid-tied, off-grid, and hybrid power systems paired with high-performance battery storage.",
    },
    {
      question: "How long does a standard solar system installation take?",
      answer:
        "Residential installations typically take 1 to 3 days, while larger commercial and industrial installations are completed in 1 to 2 weeks by our certified engineering team.",
    },
    {
      question: "What battery technologies do you use for energy storage?",
      answer:
        "We install tier-1 Lithium Iron Phosphate (LiFePO4) battery systems engineered for high thermal safety, 10+ years of daily cycling, and ultra-fast charging performance.",
    },
    {
      question: "How much can I expect to save on my energy bills?",
      answer:
        "Most clients experience an immediate 50% to 80% reduction in monthly electricity costs, while enjoying 24/7 continuous power independence from grid outages.",
    },
    {
      question: "Do you provide ongoing maintenance and technical support?",
      answer:
        "Yes! We offer comprehensive preventive maintenance plans, real-time performance monitoring, and dedicated 24/7 technical support to ensure lifetime system health.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-[#06150c] text-[#f8f6f0] overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#c9a84c]/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal direction="up" delay={100}>
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Got Questions?</span>
            </div>

            <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
              Frequently Asked <span className="text-gold-gradient">Questions</span>
            </h2>

            <p className="text-base sm:text-lg text-[#b8d4c2] font-normal leading-relaxed">
              Find quick answers to common queries regarding our solar solutions, installation timelines, and technical support.
            </p>
          </div>
        </ScrollReveal>

        {/* Centered FAQ Accordion List without side image */}
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={idx} direction="up" delay={150 + idx * 80}>
                <div
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-gradient-to-r from-white/10 to-white/5 border-[#c9a84c]/60 shadow-xl scale-[1.01]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/20"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-serif-title text-base sm:text-lg font-bold text-white pr-2">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isOpen
                          ? "bg-[#c9a84c] text-[#06150c] border-[#c9a84c] rotate-180"
                          : "bg-white/5 text-[#c9a84c] border-white/10"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <div
                    className={`transition-all duration-400 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-60 opacity-100 px-6 pb-6" : "max-h-0 opacity-0 px-6 py-0"
                    }`}
                  >
                    <p className="text-sm sm:text-base text-[#b8d4c2] leading-relaxed border-t border-white/10 pt-4 font-normal">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
