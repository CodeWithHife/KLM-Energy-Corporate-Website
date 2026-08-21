"use client";

import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import { Sparkles, CheckCircle, WhatsApp, ShieldCheck } from "../components/Icons";

export default function MerchandisePage() {
  const merchItems = [
    {
      id: "polo-shirt",
      name: "KLM Energy Branded Polo Shirt",
      price: "₦12,500",
      category: "Official Apparel",
      description:
        "Premium embroidered cotton polo shirt featuring signature green accents and company logo.",
      image: "/merchandise/shirt.jpeg",
      whatsappMsg: "I want to order the KLM Energy Polo Shirt",
      btnText: "Order via WhatsApp",
      features: [
        "Premium Embroidered Cotton Fabric",
        "Signature Green Accents & Company Logo",
        "Comfortable Executive Fit (All Sizes Available)",
      ],
    },
    {
      id: "ceramic-mug",
      name: "Signature Ceramic Mug",
      price: "₦5,000",
      category: "Branded Drinkware",
      description:
        "11oz durable ceramic coffee mug with green and orange gradient branding.",
      image: "/merchandise/cupsticker.jpeg",
      whatsappMsg: "I want to order the KLM Energy Mug",
      btnText: "Order via WhatsApp",
      features: [
        "11oz Heavyweight Durable Ceramic",
        "Green & Orange Gradient Branding",
        "Dishwasher & Microwave Safe",
      ],
    },
    {
      id: "snapback-hat",
      name: "KLM Energy Executive Snapback Hat",
      price: "₦7,500",
      category: "Executive Headwear",
      description:
        "Adjustable solar-green executive baseball cap with high-density embroidered front emblem.",
      image: "/merchandise/cup stivkker.jpeg",
      whatsappMsg: "I want to order the KLM Energy Hat",
      btnText: "Order via WhatsApp",
      features: [
        "Solar-Green Premium Executive Fabric",
        "High-Density Embroidered Front Emblem",
        "Adjustable Rear Snapback Closure",
      ],
    },
    {
      id: "wallpaper-pack",
      name: "4K Laptop Wallpaper & Screensaver Pack",
      price: "FREE / Complimentary",
      category: "Digital Collection",
      description:
        "Official 4K digital artwork and animated screensaver showcasing high-tech clean energy designs.",
      image: "/merchandise/laptopstciker.jpeg",
      whatsappMsg: "Please send me the free KLM Energy 4K Wallpaper Pack",
      btnText: "Request via WhatsApp",
      features: [
        "Ultra HD 4K Digital Artwork (3840x2160)",
        "Animated Clean Energy Screensaver",
        "100% Free / Complimentary Download",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#06150c] text-[#f8f6f0] flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Header for Merchandise Page */}
      <section className="relative min-h-[55vh] lg:min-h-[65vh] w-full flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#06150c]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero/hero.jpeg"
            alt="KLM Energy Merchandise Header"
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
              <span>Authentic Branded Collection</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <h1 className="font-serif-title text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
              Official <span className="text-gold-gradient">KLM Energy Merchandise</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <p className="text-lg sm:text-xl text-[#d1e5d9] max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-md">
              Show your support for clean renewable energy with authentic branded apparel and gear.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Merchandise Items Grid */}
      <section className="py-24 bg-gradient-to-b from-[#06150c] via-[#0a2e1a] to-[#06150c] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <ScrollReveal direction="up" delay={100}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2e1a] border border-[#c9a84c]/30 text-xs font-bold uppercase tracking-widest text-[#c9a84c] mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Authentic Gear &amp; Apparel</span>
              </div>
              <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                Official <span className="text-gold-gradient">Brand Store</span>
              </h2>
              <p className="text-base sm:text-lg text-[#b8d4c2]">
                Order physical branded merchandise or request complimentary digital packs directly via WhatsApp.
              </p>
            </div>
          </ScrollReveal>

          {/* 4 Merchandise Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {merchItems.map((item, idx) => {
              const whatsappUrl = `https://wa.me/2348034713400?text=${encodeURIComponent(item.whatsappMsg)}`;
              const isFree = item.price.includes("FREE");
              return (
                <ScrollReveal key={item.id} direction="up" delay={150 + idx * 100}>
                  <div className="group rounded-3xl overflow-hidden bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/15 hover:border-[#c9a84c]/60 shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between h-full">
                    
                    {/* Item Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#06150c]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/logo/logo.jpeg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06150c] via-transparent to-black/20 opacity-80" />
                      
                      {/* Category Tag */}
                      <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#06150c]/90 border border-[#c9a84c]/50 text-xs font-bold text-[#c9a84c] shadow-md">
                        {item.category}
                      </div>

                      {/* Price Badge */}
                      <div
                        className={`absolute top-4 right-4 px-4 py-1.5 rounded-full text-xs font-extrabold shadow-lg backdrop-blur-md border ${
                          isFree
                            ? "bg-emerald-500 text-white border-emerald-400 animate-pulse"
                            : "bg-[#c9a84c] text-[#06150c] border-[#c9a84c]"
                        }`}
                      >
                        {item.price}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-7 sm:p-8 flex flex-col justify-between flex-1 space-y-6">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-serif-title text-2xl font-bold text-white group-hover:text-[#e8d28a] transition-colors">
                            {item.name}
                          </h3>
                        </div>

                        <p className="text-sm text-[#b8d4c2] leading-relaxed mb-6 font-normal">
                          {item.description}
                        </p>

                        {/* Feature Points */}
                        <div className="space-y-2.5 pt-4 border-t border-white/10">
                          {item.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-3">
                              <CheckCircle className="w-4 h-4 text-[#c9a84c] shrink-0" />
                              <span className="text-xs sm:text-sm font-semibold text-gray-200">
                                {feat}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order or Request via WhatsApp Button */}
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2.5 mt-4 ${
                          isFree
                            ? "bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 text-white shadow-emerald-900/30"
                            : "bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] shadow-[#c9a84c]/30"
                        }`}
                      >
                        <WhatsApp className="w-5 h-5 fill-current" />
                        <span>{item.btnText}</span>
                      </a>

                    </div>

                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* Custom Bulk Orders Callout */}
      <section className="py-20 bg-gradient-to-r from-[#0a2e1a] via-[#06150c] to-[#0a2e1a] border-t border-[#c9a84c]/20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <ScrollReveal direction="up" delay={100}>
            <h2 className="font-serif-title text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Need Bulk Customized Merchandise for Your Organization?
            </h2>
            <p className="text-base text-[#b8d4c2] max-w-2xl mx-auto mb-8">
              We provide bulk customized polo shirts, executive caps, ceramic drinkware, and official team gear tailored for corporate events, clean energy campaigns, and client gifts.
            </p>
            <a
              href="https://wa.me/2348034713400?text=Hello%20KLM%20Energy,%20I%20would%20like%20to%20inquire%20about%20bulk%20customized%20merchandise."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#c9a84c] via-[#d4b65b] to-[#b8942e] text-[#06150c] font-extrabold text-sm uppercase tracking-wider shadow-xl hover:shadow-[#c9a84c]/40 hover:scale-105 transition-all duration-300"
            >
              <WhatsApp className="w-5 h-5 fill-current" />
              <span>Contact for Bulk WhatsApp Orders</span>
            </a>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
