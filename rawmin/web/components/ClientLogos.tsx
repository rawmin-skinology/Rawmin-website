"use client";

import { BRAND_PARTNERS } from "@/lib/constants";

export default function ClientLogos() {
  return (
    <section className="py-20 sm:py-24 bg-stone-50/60 border-y border-stone-200/80 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#B89A60] mb-2.5">
          Formulation Partnerships
        </p>
        <h2 className="text-3xl sm:text-4xl text-[#121614] font-serif tracking-tight">
          Trusted by Growth-Stage &amp; Heritage Brands
        </h2>
        <p className="mt-3 text-stone-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          From fast-growing direct-to-consumer innovators to established clinical and export labels, Rawmin Skinology powers formulation science behind the scenes.
        </p>
      </div>

      {/* Infinite scrolling ticker */}
      <div className="relative w-full overflow-hidden py-5 bg-white/70 backdrop-blur-md border-y border-stone-200/70">
        <div className="animate-marquee flex items-center gap-14 sm:gap-20 whitespace-nowrap">
          {[...BRAND_PARTNERS, ...BRAND_PARTNERS].map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="inline-flex flex-col items-center justify-center px-4 py-1.5 group cursor-default transition-transform duration-200 hover:scale-105"
            >
              <span className="font-serif text-xl sm:text-2xl text-stone-800 tracking-wide font-medium group-hover:text-[#121614] transition-colors">
                {brand.name}
              </span>
              {"subtitle" in brand && brand.subtitle && (
                <span className="text-[10px] tracking-widest uppercase text-stone-400">
                  {brand.subtitle}
                </span>
              )}
              <span className="text-[11px] text-[#2CB6C4] font-medium tracking-wide mt-0.5">
                {brand.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Brand partner grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {BRAND_PARTNERS.map((brand) => (
            <div
              key={brand.name}
              className="apple-glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center min-h-[96px] border border-stone-200/70 hover:border-[#2CB6C4]/30 transition-all duration-200 group"
            >
              <span className="font-serif text-base font-semibold text-stone-900 group-hover:text-[#2CB6C4] transition-colors">
                {brand.name}
              </span>
              {"subtitle" in brand && brand.subtitle && (
                <span className="text-[9px] uppercase tracking-wider text-stone-400 mt-0.5">
                  {brand.subtitle}
                </span>
              )}
              <span className="mt-1 text-[10px] text-stone-500 uppercase tracking-wider font-medium">
                {brand.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
