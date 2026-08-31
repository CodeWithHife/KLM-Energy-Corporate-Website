"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import {
  Sun,
  ShieldCheck,
  Zap,
  Sparkles,
  CheckCircle,
  Building,
  BatteryCharging,
  Lightbulb,
  ClipboardCheck,
  Tools,
  ArrowRight,
} from "../components/Icons";

export default function AboutPage() {
  // Showcase videos (abtvid 3.mp4 is dedicated for the Hero Background Video)
  const videoFiles = [
    {
      src: "/aboutvideo/abtvid1.mp4",
      title: "Solar Installation & Field Deployment",
      desc: "Live footage of KLM Energy certified technicians conducting precision solar panel mounting and wiring",
    },
    {
      src: "/aboutvideo/abtvid2.mp4",
      title: "Advanced Inverter & Battery Storage Setup",
      desc: "Inside our high-density lithium battery backup commissioning for uninterrupted power supply",
    },
    {
      src: "/aboutvideo/abtvid4.mp4",
      title: "Clean Energy Systems Project Showcase",
      desc: "Empowering residential, commercial, and institutional facilities with sustainable solar energy",
    },
  ];

  const servicesList = [
    "Solar Energy System Design & Installation",
    "Residential, Commercial & Industrial Solar",
    "Inverter & Battery Backup Systems",
    "Solar Street Lighting Solutions",
    "Energy Audits & Consultancy",
    "System Maintenance & Technical Support",
  ];

  return (
    <main className="min-h-screen bg-[#06150c] text-[#f8f6f0] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Header with abtvid 3.mp4 as Background Video */}
      <section className="relative min-h-[65vh] lg:min-h-[75vh] w-full flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#06150c]">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center scale-105"
          >
            <source src="/aboutvideo/abtvid 3.mp4" type="video/mp4" />
          </video>
          {/* Hunter Green Luxury Gradient Overlay — Lightened so video shows clearly */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06150c]/50 via-[#0a2e1a]/25 to-[#06150c]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <ScrollReveal direction="up" delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a]/80 border border-[#c9a84c]/40 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-6 backdrop-blur-md shadow-lg">
              <Sparkles className="w-4 h-4 text-[#c9a84c]" />
              <span>Pioneering Renewable Energy in Africa</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <h1 className="font-serif-title text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
              About <span className="text-gold-gradient">KLM Energy</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <p className="text-lg sm:text-xl text-[#d1e5d9] max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-md">
              Empowering communities, institutions, and industries across Africa with clean, uninterrupted, and affordable power.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Company Story & Overview */}
      <section className="py-24 bg-gradient-to-b from-[#06150c] via-[#0a2e1a] to-[#06150c] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Image Showcase */}
            <div className="lg:col-span-5 relative">
              <ScrollReveal direction="right" delay={150}>
                <div className="relative rounded-3xl overflow-hidden border border-[#c9a84c]/40 shadow-2xl shadow-black group bg-[#06150c]">
                  <div className="aspect-[4/5] relative w-full overflow-hidden">
                    <img
                      src="/about/about.jpeg"
                      alt="KLM Energy Solar Panels Project"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/aboutvideo/abtpic1.jpeg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-transparent to-transparent opacity-80" />
                  </div>
                </div>

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-6 -right-4 sm:right-6 p-4 sm:p-5 rounded-2xl bg-[#06150c]/95 backdrop-blur-xl border border-[#c9a84c]/50 shadow-2xl flex items-center gap-4 max-w-xs z-30">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c9a84c] to-[#9e7f2c] p-0.5 shrink-0 shadow-lg shadow-[#c9a84c]/30">
                    <div className="w-full h-full bg-[#06150c] rounded-[10px] flex items-center justify-center">
                      <Sun className="w-6 h-6 text-[#c9a84c] animate-spin-slow" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-serif-title font-bold text-white text-base">
                 Solar Deployment
                    </h4>
                    <p className="text-xs text-[#a0b8a8] mt-0.5 font-medium">
                      Think Positive. Think Renewable Energy.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Company Overview Text */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <ScrollReveal direction="up" delay={100}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Who We Are</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={200}>
                <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                  Empowering Africa with <span className="text-gold-gradient">Sustainable Energy</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={300}>
                <div className="space-y-4 text-base sm:text-lg text-[#b8d4c2] font-normal leading-relaxed mb-8">
                  <p>
                    KLM Energy is a leading renewable energy solutions provider dedicated to delivering reliable, efficient, and sustainable power systems for homes, businesses, institutions, and industrial facilities. We specialize in the design, supply, installation, commissioning, and maintenance of high-quality solar energy systems tailored to meet the unique energy needs of our clients.
                  </p>
                  <p>
                    With a commitment to innovation, quality, and customer satisfaction, KLM Energy utilizes premium solar panels, advanced inverters, durable battery storage systems, and industry-best practices to provide cost-effective and environmentally friendly energy solutions. Our team of experienced professionals ensures every project is executed with precision, safety, and excellence.
                  </p>
                  <p>
                    At KLM Energy, we are passionate about empowering communities and businesses with clean, uninterrupted, and affordable energy while contributing to a greener and more sustainable future.
                  </p>
                </div>
              </ScrollReveal>

            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-[#06150c] relative border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <ScrollReveal direction="up" delay={100}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Foundation</span>
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Our <span className="text-gold-gradient">Mission</span> &amp; <span className="text-gold-gradient">Vision</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Our Mission Card */}
            <ScrollReveal direction="up" delay={200}>
              <div className="group relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0a2e1a] via-[#06150c] to-black border border-[#c9a84c]/40 hover:border-[#c9a84c] transition-all duration-500 shadow-2xl hover:-translate-y-2 h-full flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#0a2e1a] border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] mb-6 group-hover:bg-gradient-to-br group-hover:from-[#c9a84c] group-hover:to-[#9e7f2c] group-hover:text-[#06150c] transition-all duration-500 shadow-lg">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-white mb-4">
                    Our Mission
                  </h3>
                  <p className="text-base sm:text-lg text-[#b8d4c2] leading-relaxed font-normal">
                    To provide innovative and sustainable energy solutions that enhance productivity, reduce energy costs, and improve quality of life.
                  </p>
                </div>
                <div className="w-16 h-[3px] bg-[#c9a84c] rounded-full mt-8 group-hover:w-28 transition-all duration-500" />
              </div>
            </ScrollReveal>

            {/* Our Vision Card */}
            <ScrollReveal direction="up" delay={350}>
              <div className="group relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0a2e1a] via-[#06150c] to-black border border-[#c9a84c]/40 hover:border-[#c9a84c] transition-all duration-500 shadow-2xl hover:-translate-y-2 h-full flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#0a2e1a] border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] mb-6 group-hover:bg-gradient-to-br group-hover:from-[#c9a84c] group-hover:to-[#9e7f2c] group-hover:text-[#06150c] transition-all duration-500 shadow-lg">
                    <Sun className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-white mb-4">
                    Our Vision
                  </h3>
                  <p className="text-base sm:text-lg text-[#b8d4c2] leading-relaxed font-normal">
                    To be a trusted leader in renewable energy solutions, driving the transition to clean and sustainable power across Africa.
                  </p>
                </div>
                <div className="w-16 h-[3px] bg-[#c9a84c] rounded-full mt-8 group-hover:w-28 transition-all duration-500" />
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="py-24 bg-gradient-to-b from-[#06150c] via-[#0a2e1a] to-[#06150c] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <ScrollReveal direction="up" delay={100}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Video Showcase</span>
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                KLM Energy <span className="text-gold-gradient">In Action</span>
              </h2>
              <p className="text-base sm:text-lg text-[#b8d4c2]">
                Explore our live solar installations, engineering process, and battery backup setups across Africa.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videoFiles.map((item, idx) => (
              <ScrollReveal key={idx} direction="up" delay={150 + idx * 100}>
                <div className="group rounded-3xl overflow-hidden border border-[#c9a84c]/30 bg-[#06150c] shadow-2xl transition-all duration-300 hover:border-[#c9a84c] h-full flex flex-col justify-between">
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <video
                      controls
                      preload="metadata"
                      className="w-full h-full object-cover"
                    >
                      <source src={item.src} type="video/mp4" />
                    </video>
                  </div>
                  <div className="p-6 bg-[#0a2e1a]/80 backdrop-blur-md flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif-title font-bold text-lg text-white mb-2 group-hover:text-[#e8d28a] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#b8d4c2] font-normal leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* Secondary Image Gallery Showcase */}
      <section className="py-20 bg-[#06150c] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <ScrollReveal direction="up" delay={150}>
              <div className="relative rounded-3xl overflow-hidden border border-white/15 h-80 group shadow-2xl">
                <img
                  src="/aboutvideo/abtpic1.jpeg"
                  alt="KLM Solar Installation 1"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h4 className="font-serif-title font-bold text-white text-lg">Solar Engineering Excellence</h4>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <div className="relative rounded-3xl overflow-hidden border border-white/15 h-80 group shadow-2xl">
                <img
                  src="/aboutvideo/abbtpic2.jpeg"
                  alt="KLM Solar Installation 2"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h4 className="font-serif-title font-bold text-white text-lg">Industrial Solar Deployment</h4>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Services Overview Pills */}
      <section className="py-20 bg-gradient-to-r from-[#0a2e1a] via-[#06150c] to-[#0a2e1a] border-t border-[#c9a84c]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up" delay={100}>
            <h3 className="font-serif-title text-2xl sm:text-3xl font-extrabold text-white mb-8">
              Our Core Services Summary
            </h3>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-10">
            {servicesList.map((service, idx) => (
              <ScrollReveal key={idx} direction="up" delay={150 + idx * 80}>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#c9a84c]/50 transition-all text-left">
                  <CheckCircle className="w-5 h-5 text-[#c9a84c] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-white">{service}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up" delay={400}>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-xs uppercase tracking-wider shadow-xl hover:shadow-[#c9a84c]/40 hover:scale-105 transition-all duration-300"
            >
              <span>Get a Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
