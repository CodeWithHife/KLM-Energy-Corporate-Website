"use client";

import { CheckCircle, Sun, Sparkles } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  const highlights = [
    "Premium Solar Panels",
    "Advanced Inverters",
    "Durable Battery Storage",
    "Industry Best Practices",
  ];

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#06150c] text-[#f8f6f0] overflow-hidden">
      {/* Lightened Background Video Overlay so video is clearly visible */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-45">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105"
        >
          <source src="/aboutvideo/abtvid 3.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#06150c]/50 via-[#0a2e1a]/25 to-[#06150c]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-transparent to-[#06150c]/80" />
      </div>

      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#c9a84c]/15 rounded-full blur-3xl pointer-events-none -translate-y-1/2 animate-pulse z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column — Solar Engineering Visual Showcase with Video */}
          <div className="lg:col-span-5 relative">
            <ScrollReveal direction="right" delay={150}>
              <div className="relative rounded-3xl overflow-hidden border border-[#c9a84c]/40 shadow-2xl shadow-black group bg-[#0a2e1a]">
                <div className="aspect-[4/5] relative w-full overflow-hidden bg-[#0a2e1a]">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  >
                    <source src="/aboutvideo/abtvid1.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06150c]/70 via-transparent to-transparent opacity-80" />
                </div>
              </div>

              {/* Floating Animated Glass Badge Card */}
              <div className="absolute -bottom-6 -right-4 sm:right-6 p-4 sm:p-5 rounded-2xl bg-[#06150c]/95 backdrop-blur-xl border border-[#c9a84c]/50 shadow-2xl flex items-center gap-4 max-w-xs z-30 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c9a84c] to-[#9e7f2c] p-0.5 shrink-0 shadow-lg shadow-[#c9a84c]/30">
                  <div className="w-full h-full bg-[#06150c] rounded-[10px] flex items-center justify-center">
                    <Sun className="w-6 h-6 text-[#c9a84c] animate-spin-slow" />
                  </div>
                </div>
                <div>
                  <h4 className="font-serif-title font-bold text-white text-sm sm:text-base">
                    100% Green Energy
                  </h4>
                  <p className="text-xs text-[#a0b8a8] mt-0.5 font-medium">
                    Sustainable Power Solutions
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column — Content with Scroll Animations */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <ScrollReveal direction="up" delay={100}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4 shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About KLM Energy</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                Leading the <span className="text-gold-gradient">Renewable Energy</span> Revolution
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <div className="space-y-4 text-base sm:text-lg text-[#b8d4c2] font-normal leading-relaxed mb-8">
                <p>
                  KLM Energy is a leading renewable energy solutions provider dedicated to delivering reliable, efficient, and sustainable power systems for homes, businesses, institutions, and industrial facilities. We specialize in the design, supply, installation, commissioning, and maintenance of high-quality solar energy systems tailored to meet the unique energy needs of our clients.
                </p>
                <p className="text-sm sm:text-base text-gray-300">
                  With a commitment to innovation, quality, and customer satisfaction, KLM Energy utilizes premium solar panels, advanced inverters, durable battery storage systems, and industry-best practices to provide cost-effective and environmentally friendly energy solutions. Our team of experienced professionals ensures every project is executed with precision, safety, and excellence.
                </p>
                <p className="text-sm sm:text-base text-gray-300">
                  At KLM Energy, we are passionate about empowering communities and businesses with clean, uninterrupted, and affordable energy while contributing to a greener and more sustainable future.
                </p>
              </div>
            </ScrollReveal>

            {/* Key Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full pt-4 border-t border-white/10">
              {highlights.map((item, idx) => (
                <ScrollReveal key={item} direction="up" delay={400 + idx * 100}>
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#c9a84c]/50 hover:bg-white/[0.08] hover:translate-x-1 transition-all duration-300 shadow-md">
                    <CheckCircle className="w-5 h-5 text-[#c9a84c] shrink-0" />
                    <span className="text-sm font-semibold text-white">{item}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
