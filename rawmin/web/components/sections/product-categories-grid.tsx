"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Sparkles, Filter } from "lucide-react";
import { productCategories, additionalCapabilities } from "@/data/catalog";
import { cn } from "@/lib/utils";

export default function ProductCategoriesGrid() {
  const [activeSlug, setActiveSlug] = useState<string>("skin-care");

  const selectedCategory =
    productCategories.find((c) => c.slug === activeSlug) || productCategories[0];

  return (
    <section className="py-24 bg-[#FBF9F5] text-[#121614] border-t border-[#121614]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.35em] text-[#2CB6C4] mb-3">
              Formulation Portfolio
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#121614]">
              A Portfolio Built for Every Beauty &amp; Personal-Care Need.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#121614]/75 font-light leading-relaxed">
              Choose from a versatile library of tested formulations across seven core categories, or work with our cosmetic chemists to engineer a proprietary formulation from the ground up.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2CB6C4] hover:text-[#1b3629] font-mono tracking-wider uppercase shrink-0"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 7 Core Categories Filter Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-12 border-b border-[#121614]/10">
          {productCategories.map((cat) => {
            const isSelected = activeSlug === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveSlug(cat.slug)}
                className={cn(
                  "flex items-center gap-2.5 px-5 py-3 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#2CB6C4]",
                  isSelected
                    ? "bg-[#2CB6C4] text-[#FBF9F5] font-semibold shadow-md"
                    : "bg-[#F3EFE6] text-[#121614]/70 hover:bg-[#121614]/10 hover:text-[#121614]"
                )}
              >
                <span className="text-[#B89A60]">{cat.number}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Editorial Presentation */}
        <div className="bg-[#F7F5EE] border border-[#121614]/10 rounded-3xl p-6 sm:p-10 shadow-sm mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Complete, Uncropped Visual Packshot */}
            <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-[#FAF9F6] shadow-md border border-black/5 p-2 sm:p-4 flex flex-col items-center justify-center">
              <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden bg-white flex items-center justify-center shadow-inner">
                <Image
                  src={selectedCategory.image}
                  alt={selectedCategory.name}
                  fill
                  className="object-contain transition-transform duration-500 hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={selectedCategory.slug === "skin-care"}
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-[#2CB6C4] font-semibold shadow-xs border border-black/5">
                  Category {selectedCategory.number}
                </div>
              </div>
            </div>

            {/* Content & Formulations List */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#B89A60] font-semibold">
                  {selectedCategory.subtitle}
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold text-[#121614] tracking-tight mt-1">
                  {selectedCategory.name}
                </h3>
                <p className="mt-3 text-base text-[#121614]/80 leading-relaxed font-light">
                  {selectedCategory.description}
                </p>
              </div>

              {/* Formulation Range Items */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#121614]/70 mb-3">
                  Available Formulations &amp; Product Range:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedCategory.productRange.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs sm:text-sm text-[#121614]/85 bg-white/70 px-3 py-2 rounded-lg border border-black/5"
                    >
                      <Check className="w-3.5 h-3.5 text-[#2CB6C4] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Item Callout if present (e.g. Anaquil Serum) */}
              {selectedCategory.featuredItem && (
                <div className="p-4 rounded-2xl bg-[#2CB6C4]/10 border border-[#2CB6C4]/20 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-[#2CB6C4]">
                    <span className="font-bold">Featured Formulation Spotlight</span>
                    <span>{selectedCategory.featuredItem.volume}</span>
                  </div>
                  <p className="text-sm font-bold text-[#121614]">
                    {selectedCategory.featuredItem.name}: {selectedCategory.featuredItem.brand}
                  </p>
                  <p className="text-xs text-[#121614]/75">
                    {selectedCategory.featuredItem.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedCategory.featuredItem.highlights.map((h, i) => (
                      <span key={i} className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border border-black/10">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/contact?category=${encodeURIComponent(selectedCategory.name)}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#2CB6C4] text-[#FBF9F5] px-6 py-3.5 rounded-full text-xs font-mono uppercase tracking-wider hover:bg-[#1b3629] transition shadow"
                >
                  <span>Enquire About {selectedCategory.name} →</span>
                </Link>

                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-[#121614] border border-[#121614]/20 px-6 py-3.5 rounded-full text-xs font-mono uppercase tracking-wider hover:bg-black/5 transition"
                >
                  <span>Explore All Formulations</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Specialized Capability Highlights (Baby Care, Mother Care, Pet Care, Men's Grooming, Intimate Care) */}
        <div>
          <div className="text-center mb-8">
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#B89A60]">
              Extended Manufacturing Capabilities
            </p>
            <h3 className="text-2xl font-bold text-[#121614] tracking-tight mt-1">
              Specialized Demands &amp; Niche Category Programs
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {additionalCapabilities.map((cap) => (
              <div
                key={cap.title}
                className="bg-white border border-[#121614]/10 rounded-2xl p-5 hover:border-[#2CB6C4] transition-all shadow-2xs hover:shadow-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-[#2CB6C4]/10 text-[#2CB6C4] flex items-center justify-center mb-3">
                  <Sparkles className="w-4 h-4 text-[#B89A60]" />
                </div>
                <h4 className="text-sm font-bold text-[#121614]">{cap.title}</h4>
                <p className="text-xs text-[#121614]/70 mt-1 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
