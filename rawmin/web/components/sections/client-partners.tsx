"use client";

import React from "react";
import Image from "next/image";
import { brandPartnerLogos } from "@/data/company-content";
import { Sparkles, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ClientPartnersSection() {
  // Duplicate for seamless infinite marquee loop
  const marqueeLogos = [...brandPartnerLogos, ...brandPartnerLogos];

  return (
    <section className="py-24 bg-[#FBF9F5] border-t border-[#121614]/10 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2CB6C4]/10 text-[#2CB6C4] text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#B89A60]" />
            <span>Trusted Partnerships</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#121614] tracking-tight">
            Trusted by Brands, Built for Growth.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#121614]/75 leading-relaxed font-light">
            From emerging D2C innovators to established prestige beauty houses, RAWMIN Skinology formulates and manufactures market-leading skincare, haircare, and personal-care products.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Logo Marquee Strip */}
      <div className="relative w-full py-6 bg-[#F7F5EE] border-y border-[#121614]/10 overflow-hidden mb-16">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F7F5EE] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F7F5EE] to-transparent z-10 pointer-events-none" />

        <div className="flex w-max items-center gap-6 animate-marquee hover:[animation-play-state:paused]">
          {marqueeLogos.map((partner, index) => {
            const isDark = partner.theme === "dark";
            const isColored = partner.theme === "colored";

            return (
              <div
                key={`${partner.id}-marquee-${index}`}
                className={cn(
                  "flex-shrink-0 h-20 w-48 sm:w-56 px-5 py-3 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 border shadow-2xs hover:shadow-md",
                  isDark
                    ? "bg-[#121614] border-white/10"
                    : isColored
                    ? "bg-[#F3EFE6] border-[#121614]/10"
                    : "bg-white border-[#121614]/10"
                )}
              >
                <div className="relative w-full h-12 flex items-center justify-center">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={180}
                    height={48}
                    className="max-h-11 w-auto max-w-[85%] object-contain filter"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comprehensive Individual Brand Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#121614]/10">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#2CB6C4] font-semibold">
            Individual Brand Portfolio ({brandPartnerLogos.length} Verified Partners)
          </span>
          <span className="text-xs font-mono text-[#121614]/60 hidden sm:inline">
            Formulation &amp; Contract Manufacturing
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {brandPartnerLogos.map((partner) => {
            const isDark = partner.theme === "dark";
            const isColored = partner.theme === "colored";

            return (
              <div
                key={partner.id}
                className={cn(
                  "group relative p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between items-center text-center shadow-2xs hover:shadow-lg hover:-translate-y-1",
                  isDark
                    ? "bg-[#121614] border-white/10 hover:border-[#B89A60]/50"
                    : isColored
                    ? "bg-[#F5F2EB] border-[#121614]/10 hover:border-[#2CB6C4]"
                    : "bg-white border-[#121614]/10 hover:border-[#2CB6C4]"
                )}
              >
                {/* Logo Display Box */}
                <div className="w-full h-20 flex items-center justify-center p-2">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={160}
                    height={60}
                    className="max-h-14 w-auto max-w-[90%] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Brand Name & Category Tag */}
                <div className="mt-3 pt-3 w-full border-t border-black/5 dark:border-white/5">
                  <h3
                    className={cn(
                      "text-xs font-bold truncate tracking-tight",
                      isDark ? "text-white" : "text-[#121614]"
                    )}
                  >
                    {partner.name}
                  </h3>
                  <p
                    className={cn(
                      "text-[10px] font-mono mt-0.5 truncate",
                      isDark ? "text-[#B89A60]" : "text-[#2CB6C4]"
                    )}
                  >
                    {partner.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quality Assurance Endorsement */}
        <div className="mt-12 text-center flex items-center justify-center gap-2 text-xs font-mono text-[#121614]/70">
          <ShieldCheck className="w-4 h-4 text-[#2CB6C4]" />
          <span>Formulated &amp; Manufactured to Confidential Client Specifications Under Active NDAs</span>
        </div>
      </div>
    </section>
  );
}
