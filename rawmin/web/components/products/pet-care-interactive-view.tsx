"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  FlaskConical,
  Package,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import { PET_CARE_SUBCATEGORIES, PetCareSubCategory, PetCareSubProduct } from "@/data/pet-care-data";
import { useInquiryModal } from "@/components/ui/inquiry-modal-context";

export default function PetCareInteractiveView() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    "pet-shampoos": true, // First category open by default for immediate engagement
  });

  const { openInquiryModal } = useInquiryModal();

  const toggleCategory = (slug: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  const expandAll = () => {
    const allExpanded: Record<string, boolean> = {};
    PET_CARE_SUBCATEGORIES.forEach((cat) => {
      allExpanded[cat.slug] = true;
    });
    setExpandedCategories(allExpanded);
  };

  const collapseAll = () => {
    setExpandedCategories({});
  };

  const filteredCategories =
    activeFilter === "all"
      ? PET_CARE_SUBCATEGORIES
      : PET_CARE_SUBCATEGORIES.filter((cat) => cat.slug === activeFilter);

  const handleInquiry = (productName?: string, categoryName?: string) => {
    openInquiryModal({
      category: "Pet Care",
      lookingFor: "Custom Formulation",
      message: productName
        ? `I am interested in custom formulation and contract manufacturing for: ${productName} (${categoryName || "Pet Care"}).`
        : "I am interested in discussing private-label pet care product formulations.",
    });
  };

  return (
    <div className="w-full font-helvetica">
      {/* 01. Filter Bar & Quick Controls */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#B2E8EB]/60 pb-6">
        {/* Horizontal Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-200 shrink-0 cursor-pointer ${
              activeFilter === "all"
                ? "bg-[#144246] text-white shadow-sm"
                : "bg-white text-[#2C5256] border border-[#B2E8EB] hover:border-[#2CB6C4] hover:text-[#144246]"
            }`}
          >
            All Categories ({PET_CARE_SUBCATEGORIES.length})
          </button>
          {PET_CARE_SUBCATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setActiveFilter(cat.slug);
                setExpandedCategories((prev) => ({ ...prev, [cat.slug]: true }));
              }}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-200 shrink-0 cursor-pointer ${
                activeFilter === cat.slug
                  ? "bg-[#144246] text-white shadow-sm"
                  : "bg-white text-[#2C5256] border border-[#B2E8EB] hover:border-[#2CB6C4] hover:text-[#144246]"
              }`}
            >
              {cat.name} ({cat.products.length})
            </button>
          ))}
        </div>

        {/* Global Expand/Collapse Toggle */}
        <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
          <button
            type="button"
            onClick={expandAll}
            className="text-xs uppercase tracking-wider font-semibold text-[#136B75] hover:text-[#144246] px-3 py-1.5 rounded-lg border border-[#B2E8EB]/60 hover:bg-[#EDF8F9] transition-colors cursor-pointer"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="text-xs uppercase tracking-wider font-semibold text-[#136B75] hover:text-[#144246] px-3 py-1.5 rounded-lg border border-[#B2E8EB]/60 hover:bg-[#EDF8F9] transition-colors cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* 02. Category Cards & Expansion View */}
      <div className="space-y-12">
        {filteredCategories.map((category) => {
          const isExpanded = !!expandedCategories[category.slug];

          return (
            <section
              key={category.slug}
              id={category.slug}
              className="bg-white rounded-3xl border border-[#B2E8EB] shadow-xs hover:border-[#2CB6C4] transition-all duration-300 overflow-hidden"
            >
              {/* Main Category Banner Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left: Category Visual Media */}
                <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] overflow-hidden bg-[#F5F2EB] group">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent lg:hidden" />
                  <div className="absolute bottom-4 left-4 right-4 lg:hidden text-white">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#2CB6C4] font-bold block mb-1">
                      {category.products.length} Formulations
                    </span>
                    <h2 className="text-2xl font-bold tracking-tight text-white">{category.name}</h2>
                  </div>
                </div>

                {/* Right: Category Description & Explore Action */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="hidden lg:flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#136B75] bg-[#EDF8F9] border border-[#B2E8EB] px-3.5 py-1 rounded-full font-semibold">
                        Formulation Range ({category.products.length} Products)
                      </span>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#2C5256]/70">
                        RAWMIN Skinology Lab
                      </span>
                    </div>

                    <h2 className="hidden lg:block text-3xl font-bold text-[#144246] tracking-tight">
                      {category.name}
                    </h2>

                    <p className="text-sm sm:text-base text-[#2C5256] leading-relaxed font-normal">
                      {category.detailedDescription}
                    </p>

                    {/* Category Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {category.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#144246]">
                          <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Row */}
                  <div className="pt-4 border-t border-[#B2E8EB]/60 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.slug)}
                      className="inline-flex items-center gap-2.5 bg-[#144246] hover:bg-[#1B575D] text-white px-6 py-3.5 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? "Hide Products" : "Explore Products"}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#2CB6C4]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#2CB6C4]" />
                      )}
                    </button>

                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleInquiry(undefined, category.name)}
                        className="text-xs font-mono uppercase tracking-wider text-[#136B75] hover:text-[#144246] font-semibold underline underline-offset-4 cursor-pointer"
                      >
                        Enquire for this Category &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 03. Collapsible Product Grid List */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    key={`products-${category.slug}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden bg-[#FBF9F5] border-t border-[#B2E8EB]"
                  >
                    <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-[#144246] tracking-tight">
                            Available {category.name} Formulations
                          </h3>
                          <p className="text-xs sm:text-sm text-[#2C5256] mt-1 font-normal">
                            All formulations are fully customizable with your brand’s active ingredients, viscosities, and scent profiles.
                          </p>
                        </div>
                      </div>

                      {/* Product Subcategory Cards Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {category.products.map((product) => (
                          <div
                            key={product.id}
                            className="bg-white rounded-2xl p-5 sm:p-6 border border-[#B2E8EB] shadow-2xs hover:shadow-md hover:border-[#2CB6C4] transition-all duration-200 flex flex-col justify-between space-y-4"
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="text-lg font-bold text-[#144246] tracking-tight leading-snug">
                                  {product.name}
                                </h4>
                                <span className="w-2 h-2 rounded-full bg-[#2CB6C4] shrink-0 mt-2" />
                              </div>

                              <p className="text-xs sm:text-sm text-[#2C5256] leading-relaxed font-normal">
                                {product.shortDescription}
                              </p>

                              {/* Key Actives Pills */}
                              <div className="pt-1">
                                <span className="text-[10px] font-mono uppercase tracking-wider text-[#136B75] font-semibold block mb-1.5">
                                  Key Active Systems:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {product.keyActives.slice(0, 3).map((active) => (
                                    <span
                                      key={active}
                                      className="text-[10px] font-mono bg-[#EDF8F9] text-[#144246] px-2 py-0.5 rounded border border-[#B2E8EB]/70 font-medium"
                                    >
                                      {active}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Texture / Format */}
                              <div className="text-[11px] text-[#2C5256] flex items-center gap-1.5 pt-1">
                                <Layers className="w-3.5 h-3.5 text-[#2CB6C4] shrink-0" />
                                <span className="line-clamp-1">
                                  Format: {product.texturesAndFormats.join(" • ")}
                                </span>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-4 border-t border-[#B2E8EB]/50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                              <Link
                                href={`/products/pet-care/${product.slug}`}
                                className="inline-flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#136B75] hover:text-[#144246] font-semibold py-2 px-3 rounded-lg hover:bg-[#EDF8F9] transition-colors"
                              >
                                <span>Full Specs</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>

                              <button
                                type="button"
                                onClick={() => handleInquiry(product.name, category.name)}
                                className="inline-flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-wider bg-[#EDF8F9] hover:bg-[#2CB6C4] hover:text-white text-[#144246] font-semibold py-2 px-3.5 rounded-lg border border-[#B2E8EB] transition-all cursor-pointer"
                              >
                                <span>Get Quote</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          );
        })}
      </div>
    </div>
  );
}
