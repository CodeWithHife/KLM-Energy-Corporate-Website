"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import {
  Sun,
  Building,
  BatteryCharging,
  Lightbulb,
  ClipboardCheck,
  Tools,
  ArrowRight,
  Sparkles,
  CheckCircle,
  Zap,
  WhatsApp,
} from "../components/Icons";

export default function ServicesPage() {
  const whatsappNumber = "2348034713400";

  const solarPackages = [
    {
      name: "Basic Solar Package",
      popular: false,
      description:
        "Ideal for apartments, small homes, and office setups managing essential lighting, TV, fans, and laptops.",
      specs: [
        "5kVA Pure Sine Wave Inverter",
        "2x 200Ah Tubular / Gel Batteries",
        "4x 300W Monocrystalline Panels",
      ],
      whatsappMsg:
        "Hello KLM Energy, I am interested in getting a quote for the Basic Solar Package (5kVA Pure Sine Wave Inverter + 4x Panels + 2x Batteries). Please send me the price, system details, and installation timeline.",
      badge: "Essential Power",
    },
    {
      name: "Classic Solar Package",
      popular: true,
      description:
        "Perfect for full residential setups powering refrigerators, pumping machines, and high-efficiency TVs.",
      specs: [
        "10kVA-15kVA High-Efficiency Hybrid Inverter",
        "1x Lithium-Ion Battery (10kWh+)",
        "8x 550W Panels",
      ],
      whatsappMsg:
        "Hello KLM Energy, I am interested in getting a quote for the Classic Solar Package (10-15kVA Hybrid Inverter + 8x 550W Panels + Lithium Battery Storage). Please send me the price, system details, and installation timeline.",
      badge: "MOST POPULAR",
    },
    {
      name: "Enigma Industrial Package",
      popular: false,
      description:
        "Heavy-duty industrial solution designed for commercial facilities, factories, and large estates.",
      specs: [
        "20kVA~ Three-Phase Inverter",
        "High-Density Lithium Bank (20kWh+)",
        "550W High-Output Solar Array (16+)",
      ],
      whatsappMsg:
        "Hello KLM Energy, I am interested in getting a quote for the Enigma Industrial Package (20kVA+ Three-Phase Inverter + High-Density Lithium Bank + 16+ Solar Array). Please send me the price, system details, and installation timeline.",
      badge: "Heavy-Duty Industrial",
    },
  ];

  const detailedServices = [
    {
      id: "solar-design",
      number: "01",
      title: "Solar Energy System Design & Installation",
      subtitle: "Custom Engineered Solar PV Solutions",
      description:
        "We engineer high-performance solar photovoltaic systems custom-designed for maximum energy generation, building aesthetics, and site solar irradiance. From load analysis to panel mounting and electrical integration, we deliver turn-key installations.",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&h=600&fit=crop&auto=format",
      fallbackImage: "/hero/hero.jpeg",
      icon: Sun,
      features: [
        "Site Solar Irradiation & Shading Analysis",
        "Tier-1 Monocrystalline Solar Panel Mounting",
        "Grid-Tied, Off-Grid & Hybrid Configuration",
        "25-Year Panel Performance Guarantee",
      ],
    },
    {
      id: "residential-commercial",
      number: "02",
      title: "Residential, Commercial & Industrial Solar",
      subtitle: "Scalable Clean Power Infrastructure",
      description:
        "Whether powering a family home, corporate office tower, educational institution, or heavy manufacturing factory, KLM Energy provides scalable renewable energy systems engineered to drastically reduce grid reliance and operating expenses.",
      image: "https://images.unsplash.com/photo-1558098329-a11cff6210df?w=800&h=600&fit=crop&auto=format",
      fallbackImage: "/about/about.jpeg",
      icon: Building,
      features: [
        "Residential Rooftop & Ground Mounts",
        "Commercial Office & Factory Power Grids",
        "Smart Load Balancing & Monitoring",
        "Immediate 50%–80% Energy Bill Reduction",
      ],
    },
    {
      id: "inverter-battery",
      number: "03",
      title: "Inverter & Battery Backup Systems",
      subtitle: "Uninterrupted 24/7 Energy Storage",
      description:
        "Never suffer power outages again. Our high-density Lithium Iron Phosphate (LiFePO4) battery energy storage systems automatically take over during power grid failure, ensuring uninterrupted zero-downtime electricity for critical appliances and machinery.",
      image: "https://images.unsplash.com/photo-1548611716-300181be11e5?w=800&h=600&fit=crop&auto=format",
      fallbackImage: "/aboutvideo/abtpic1.jpeg",
      icon: BatteryCharging,
      features: [
        "LiFePO4 Lithium Battery Technology",
        "Ultra-Fast Automatic Transfer (<10ms)",
        "Pure Sine Wave High-Efficiency Inverters",
        "10+ Years Battery Life Expectancy",
      ],
    },
    {
      id: "street-lighting",
      number: "04",
      title: "Solar Street Lighting Solutions",
      subtitle: "Autonomous Public & Commercial Illumination",
      description:
        "Deploy autonomous, smart solar street lights for residential estates, public highways, industrial complexes, and commercial car parks. Equipped with dusk-to-dawn sensors, high-lumen LEDs, and integrated solar batteries.",
      image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&h=600&fit=crop&auto=format",
      fallbackImage: "/aboutvideo/abbtpic2.jpeg",
      icon: Lightbulb,
      features: [
        "Integrated All-in-One & Split Lighting Design",
        "Automatic Dusk-to-Dawn Motion Sensing",
        "Weatherproof IP67 All-Steel Enclosures",
        "Zero Electricity Utility Operating Cost",
      ],
    },
    {
      id: "energy-audits",
      number: "05",
      title: "Energy Audits & Consultancy",
      subtitle: "Precision Power Load Optimization",
      description:
        "Our certified energy auditors inspect electrical installations, analyze load profiles, identify power wastage, and provide actionable recommendations to optimize energy usage before installing clean energy equipment.",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&h=600&fit=crop&auto=format",
      fallbackImage: "/hero/hero.jpeg",
      icon: ClipboardCheck,
      features: [
        "Comprehensive Appliance Load Profiling",
        "Energy Loss & Efficiency Assessments",
        "ROI & Cost Payback Period Financial Analysis",
        "Custom System Sizing Blueprint",
      ],
    },
    {
      id: "maintenance-support",
      number: "06",
      title: "System Maintenance & Technical Support",
      subtitle: "Lifetime Performance & Preventive Care",
      description:
        "Protect your solar investment with our routine maintenance, thermal panel cleaning, inverter diagnostics, and 24/7 emergency response support to ensure your system operates at peak efficiency year after year.",
      image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&h=600&fit=crop&auto=format",
      fallbackImage: "/about/about.jpeg",
      icon: Tools,
      features: [
        "Scheduled Solar Panel Cleaning & Inspection",
        "Remote Performance & Fault Monitoring",
        "Battery Health Diagnostics & Servicing",
        "24/7 Dedicated Emergency Technical Support",
      ],
    },
  ];

  const processSteps = [
    { step: "01", title: "Free Energy Consultation", desc: "We discuss your energy needs, power load, and target savings." },
    { step: "02", title: "Site Audit & Engineering", desc: "Our engineers inspect your roof/site and design a custom blueprint." },
    { step: "03", title: "Precision Installation", desc: "Certified technicians install tier-1 solar equipment with zero downtime." },
    { step: "04", title: "Commissioning & Support", desc: "We test, activate your system, and provide 24/7 monitoring & support." },
  ];

  return (
    <main className="min-h-screen bg-[#06150c] text-[#f8f6f0] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Intro Header */}
      <section className="relative min-h-[55vh] lg:min-h-[65vh] w-full flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#06150c]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero/hero.jpeg"
            alt="KLM Solar Installation Header"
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
              <span>World-Class Renewable Engineering</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <h1 className="font-serif-title text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
              Our <span className="text-gold-gradient">Services &amp; Packages</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <p className="text-lg sm:text-xl text-[#d1e5d9] max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-md">
              From signature pre-engineered solar packages to massive commercial power grids, KLM Energy delivers reliable, cost-effective, and long-lasting energy solutions.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Solar Energy Packages Section (FIRST after Intro) */}
      <section className="py-24 bg-gradient-to-b from-[#06150c] via-[#0a2e1a] to-[#06150c] relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <ScrollReveal direction="up" delay={100}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
                <Zap className="w-3.5 h-3.5 text-[#c9a84c]" />
                <span>Pre-Engineered Power Solutions</span>
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                Solar Energy <span className="text-gold-gradient">Packages</span>
              </h2>
              <p className="text-base sm:text-lg text-[#b8d4c2] font-normal">
                Choose from our signature pre-engineered solar setups designed for ultimate efficiency.
              </p>
            </div>
          </ScrollReveal>

          {/* 3 Packages Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {solarPackages.map((pkg, idx) => (
              <ScrollReveal key={idx} direction="up" delay={150 + idx * 100}>
                <div
                  className={`relative p-8 sm:p-9 rounded-3xl transition-all duration-500 flex flex-col justify-between h-full group ${
                    pkg.popular
                      ? "bg-gradient-to-b from-[#0a2e1a] via-[#06150c] to-black border-2 border-[#c9a84c] shadow-2xl shadow-[#c9a84c]/20 scale-[1.03] z-20"
                      : "bg-gradient-to-b from-white/10 to-white/[0.02] backdrop-blur-xl border border-white/15 hover:border-[#c9a84c]/50 shadow-xl"
                  }`}
                >
                  {/* Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full border ${
                        pkg.popular
                          ? "bg-[#c9a84c] text-[#06150c] border-[#c9a84c] shadow-md animate-pulse"
                          : "bg-[#0a2e1a] text-[#c9a84c] border-[#c9a84c]/40"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#0a2e1a] border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c]">
                      <Zap className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif-title text-2xl font-bold text-white mb-3 group-hover:text-[#e8d28a] transition-colors">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-[#b8d4c2] leading-relaxed mb-6 font-normal">
                      {pkg.description}
                    </p>

                    {/* Specs Checklist */}
                    <div className="space-y-3 pt-4 border-t border-white/10 mb-8">
                      {pkg.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-3">
                          <CheckCircle className="w-4 h-4 text-[#c9a84c] shrink-0" />
                          <span className="text-xs sm:text-sm font-semibold text-gray-200">
                            {spec}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(pkg.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
                      pkg.popular
                        ? "bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] shadow-[#c9a84c]/30 hover:scale-[1.02]"
                        : "bg-[#0a2e1a] hover:bg-[#c9a84c] text-[#f8f6f0] hover:text-[#06150c] border border-[#c9a84c]/40"
                    }`}
                  >
                    <WhatsApp className="w-4 h-4 fill-current shrink-0" />
                    <span>Get Quote for {pkg.name.replace(" Package", "")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* Detailed Services Showcase Cards */}
      <section className="py-24 bg-[#06150c] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
          
          <ScrollReveal direction="up" delay={100}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Custom Engineering Capabilities</span>
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Our Core <span className="text-gold-gradient">Specialties</span>
              </h2>
            </div>
          </ScrollReveal>

          {detailedServices.map((service, idx) => {
            const IconComp = service.icon;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center border-b border-white/10 pb-20 last:border-b-0 last:pb-0"
              >
                {/* Image Side */}
                <div
                  className={`lg:col-span-5 relative ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ScrollReveal direction={isEven ? "right" : "left"} delay={150}>
                    <div className="relative rounded-3xl overflow-hidden border border-[#c9a84c]/40 shadow-2xl shadow-black group bg-[#0a2e1a]">
                      <div className="aspect-[4/3] sm:aspect-[16/10] relative w-full overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = service.fallbackImage;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-transparent to-black/20 opacity-80" />
                      </div>

                      {/* Number Tag */}
                      <div className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-[#06150c]/90 border border-[#c9a84c]/50 text-xs font-mono font-extrabold text-[#c9a84c] shadow-lg">
                        {service.number} / 06
                      </div>
                    </div>
                  </ScrollReveal>
                </div>

                {/* Content Side */}
                <div
                  className={`lg:col-span-7 flex flex-col items-start text-left ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ScrollReveal direction="up" delay={100}>
                    <div className="w-12 h-12 rounded-2xl bg-[#0a2e1a] border border-[#c9a84c]/40 flex items-center justify-center text-[#c9a84c] mb-4 shadow-lg">
                      <IconComp className="w-6 h-6" />
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction="up" delay={150}>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-2 block">
                      {service.subtitle}
                    </span>
                    <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-4">
                      {service.title}
                    </h2>
                  </ScrollReveal>

                  <ScrollReveal direction="up" delay={250}>
                    <p className="text-base sm:text-lg text-[#b8d4c2] leading-relaxed mb-6 font-normal">
                      {service.description}
                    </p>
                  </ScrollReveal>

                  {/* Feature Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                    {service.features.map((feat, fIdx) => (
                      <ScrollReveal key={fIdx} direction="up" delay={300 + fIdx * 60}>
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#c9a84c]/40 transition-all">
                          <CheckCircle className="w-4 h-4 text-[#c9a84c] shrink-0" />
                          <span className="text-xs sm:text-sm font-semibold text-white">
                            {feat}
                          </span>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>

                    <Link
                      href={service.id === "energy-audits" ? "/energy-calculator" : "/quote"}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-[#c9a84c]/20 hover:shadow-[#c9a84c]/40 hover:scale-105 transition-all duration-300"
                    >
                      <span>{service.id === "energy-audits" ? "Calculate Your Energy Load" : "Request Quote For This Service"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How We Work / Process Workflow */}
      <section className="py-24 bg-[#06150c] relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up" delay={100}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Seamless Execution</span>
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                How We <span className="text-gold-gradient">Deliver Excellence</span>
              </h2>
              <p className="text-base sm:text-lg text-[#b8d4c2]">
                Our streamlined 4-step process guarantees safety, precision engineering, and zero interruption to your daily operations.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((p, idx) => (
              <ScrollReveal key={idx} direction="up" delay={150 + idx * 100}>
                <div className="p-6 rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/15 hover:border-[#c9a84c]/60 transition-all duration-300 shadow-xl h-full flex flex-col justify-between group">
                  <div>
                    <span className="font-serif-title text-4xl font-extrabold text-[#c9a84c] block mb-3 opacity-90 group-hover:scale-110 transition-transform origin-left">
                      {p.step}
                    </span>
                    <h3 className="font-serif-title font-bold text-xl text-white mb-2">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#b8d4c2] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                  <div className="w-full h-1 bg-gradient-to-r from-[#c9a84c]/40 to-transparent rounded-full mt-6" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 bg-gradient-to-r from-[#0a2e1a] via-[#06150c] to-[#0a2e1a] border-t border-[#c9a84c]/20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <ScrollReveal direction="up" delay={100}>
            <h2 className="font-serif-title text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Ready to Power Your Property with Solar Energy?
            </h2>
            <p className="text-base text-[#b8d4c2] max-w-2xl mx-auto mb-8">
              Contact our engineering team today for a free site audit, power load calculation, and custom system proposal.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-sm uppercase tracking-wider shadow-xl hover:shadow-[#c9a84c]/40 hover:scale-105 transition-all duration-300"
            >
              <span>Get Your Free Solar Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
