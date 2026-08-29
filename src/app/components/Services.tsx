"use client";

import Link from "next/link";
import {
  Sun,
  Building,
  BatteryCharging,
  Lightbulb,
  ClipboardCheck,
  Tools,
  ArrowRight,
  Sparkles,
} from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function Services() {
  const servicesList = [
    {
      title: "Solar Energy System Design & Installation",
      description:
        "Custom solar PV systems engineered for maximum efficiency, long-term durability, and seamless energy production.",
      icon: Sun,
      href: "/quote",
    },
    {
      title: "Residential, Commercial & Industrial Solar",
      description:
        "Tailored renewable power solutions for residential homes, corporate offices, retail spaces, and heavy industrial facilities.",
      icon: Building,
      href: "/quote",
    },
    {
      title: "Inverter & Battery Backup Systems",
      description:
        "Reliable high-density lithium battery storage paired with advanced inverters for continuous, zero-downtime power.",
      icon: BatteryCharging,
      href: "/quote",
    },
    {
      title: "Solar Street Lighting Solutions",
      description:
        "Autonomous, high-efficiency lighting for roadways, estates, campuses, and public infrastructure.",
      icon: Lightbulb,
      href: "/quote",
    },
    {
      title: "Energy Audits & Consultancy",
      description:
        "Comprehensive energy usage assessments and strategic advisory to optimize efficiency and minimize costs.",
      icon: ClipboardCheck,
      href: "/energy-calculator",
    },
    {
      title: "System Maintenance & Technical Support",
      description:
        "Proactive system care, routine maintenance, and 24/7 expert technical assistance to maximize system lifespan.",
      icon: Tools,
      href: "/quote",
    },
  ];

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-[#06150c] text-[#f8f6f0] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-[35rem] h-[35rem] bg-[#0a2e1a]/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#c9a84c]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal direction="up" delay={100}>
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Core Capabilities</span>
            </div>

            <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
              Our <span className="text-gold-gradient">Premium</span> Services
            </h2>

            <p className="text-base sm:text-lg text-[#b8d4c2] font-normal leading-relaxed">
              End-to-end renewable energy solutions designed with precision engineering, premium tier-1 equipment, and lifetime reliability.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Cards Grid with Staggered ScrollReveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <ScrollReveal key={idx} direction="up" delay={150 + idx * 100}>
                <div className="group relative p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] backdrop-blur-xl border border-white/15 hover:border-[#c9a84c]/60 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-black hover:-translate-y-2 flex flex-col justify-between h-full">
                  {/* Top Animated Accent Border Line */}
                  <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center rounded-full" />

                  <div>
                    {/* Icon Container */}
                    <div className="w-14 h-14 rounded-2xl bg-[#0a2e1a] border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] mb-6 group-hover:bg-gradient-to-br group-hover:from-[#c9a84c] group-hover:to-[#9e7f2c] group-hover:text-[#06150c] group-hover:scale-110 transition-all duration-500 shadow-lg shadow-black/40">
                      <IconComponent className="w-7 h-7" />
                    </div>

                    {/* Service Title */}
                    <h3 className="font-serif-title text-xl font-bold text-white mb-3 group-hover:text-[#e8d28a] transition-colors">
                      {service.title}
                    </h3>

                    {/* Service Description */}
                    <p className="text-sm text-[#b8d4c2] leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                    <Link
                      href={(service as { href?: string }).href ?? "/quote"}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a84c] group-hover:text-[#e8d28a] transition-colors"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </Link>
                    <span className="text-[10px] font-mono text-gray-300/50">0{idx + 1}</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Callout Banner */}
        <ScrollReveal direction="up" delay={400}>
          <div className="mt-16 sm:mt-20 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#0a2e1a] via-[#06150c] to-[#0a2e1a] border border-[#c9a84c]/30 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-white mb-1">
                Need a Customized Energy Assessment?
              </h3>
              <p className="text-sm text-[#b8d4c2]">
                Our engineering team will assess your power requirements and design a tailored solar package.
              </p>
            </div>
            <Link
              href="/energy-calculator"
              className="shrink-0 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#c9a84c]/40 hover:scale-105 transition-all duration-300"
            >
              Get a Quote
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
