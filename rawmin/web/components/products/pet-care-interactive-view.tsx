"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  HeartPulse,
  ShieldCheck,
  CheckCircle2,
  FlaskConical,
  Layers,
} from "lucide-react";
import { PET_CARE_SUBCATEGORIES } from "@/data/pet-care-data";
import { useInquiryModal } from "@/components/ui/inquiry-modal-context";

const FORMULATION_STANDARDS = [
  {
    icon: HeartPulse,
    title: "Epidermal pH Buffering",
    description:
      "Human skin has an acidic pH of 5.5, while canine and feline epidermis requires pH 6.5–7.5. Human shampoos strip pet skin barriers, causing severe itching. Our formulations maintain precise animal-neutral pH.",
  },
  {
    icon: ShieldCheck,
    title: "100% Lick-Safe Toxicology",
    description:
      "Pets inevitably groom and ingest topical products. Our leave-on balms, mists, and cleansers utilize food-grade botanical waxes, safe edible emollients, and zero toxic essential oils.",
  },
  {
    icon: FlaskConical,
    title: "Low MOQ to Multi-Ton Scaling",
    description:
      "We support ambitious pet-care founders from initial pilot batches (1,000 units) through to automated commercial compounding with complete COA, stability, and challenge testing.",
  },
];

export default function PetCareInteractiveView() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    "pet-shampoos": true, // First category open by default for immediate engagement
  });

  const { openInquiryModal } = useInquiryModal();
  const isIndividualCategory = activeFilter !== "all";

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    // Sync ScrollTrigger heights after filter/accordion DOM changes; in individual category view,
    // immediately reveal heading/intro so stale initial triggers never leave a blank gap.
    const syncLayout = () => {
      if (isIndividualCategory) {
        const targets = document.querySelectorAll(
          "#categories section h2, #pet-formulation-standards h2, #pet-formulation-standards h2 + p"
        );
        targets.forEach((el) => {
          ScrollTrigger.getAll().forEach((st) => {
            if (st.trigger === el || st.vars?.trigger === el) {
              st.kill(false);
            }
          });
          gsap.set(el, { opacity: 1, y: 0, clearProps: "transform" });
        });
      }
      ScrollTrigger.refresh();
    };

    const rafId = window.requestAnimationFrame(syncLayout);
    const timerId = window.setTimeout(syncLayout, 380);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [activeFilter, expandedCategories, isIndividualCategory]);

  const toggleCategory = (slug: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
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
    <>
      {/* 03. Interactive Categories & Formulations Explorer */}
      <section
        id="categories"
        className={
          isIndividualCategory
            ? "pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16"
            : "py-16 sm:py-20 lg:py-24"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#144246] leading-tight">
              Explore Pet Care Categories
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#2C5256] max-w-2xl leading-relaxed font-normal">
              Browse through our 6 specialized pet-care cosmetic categories. Each category features proven base formulations, custom active infusions, and scalable batch compounding.
            </p>
          </div>

          <div className="w-full font-helvetica">
      {/* 01. Filter Bar */}
      <div className="mb-10 flex items-center border-b border-[#B2E8EB]/60 pb-6">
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
            All Categories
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
              {cat.name}
            </button>
          ))}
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
                <div
                  className={`lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] overflow-hidden group ${
                    category.imageFit === "contain" ? "bg-[#F7FAFA]" : "bg-[#F5F2EB]"
                  }`}
                >
                  <Image
                    src={category.image}
                    alt={`${category.name} — RAWMIN Skinology private label pet care formulations`}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className={`${
                      category.imageFit === "contain"
                        ? "object-contain p-2 sm:p-3"
                        : "object-cover object-center"
                    } group-hover:scale-105 transition-transform duration-700 ease-out`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent lg:hidden" />
                  <div className="absolute bottom-4 left-4 right-4 lg:hidden text-white">
                    <h2 className="text-2xl font-bold tracking-tight text-white">{category.name}</h2>
                  </div>
                </div>

                {/* Right: Category Description & Explore Action */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="hidden lg:flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#136B75] bg-[#EDF8F9] border border-[#B2E8EB] px-3.5 py-1 rounded-full font-semibold">
                        Formulation Range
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
                              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#F7FAFA] border border-[#B2E8EB]/60">
                                <Image
                                  src={product.image}
                                  alt={`${product.name} — ${category.name} private label cosmetic formulation`}
                                  fill
                                  unoptimized
                                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                  className="object-contain p-1.5"
                                />
                              </div>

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
        </div>
      </section>

      {/* 04. Pet Care Cosmetic Formulation Science */}
      <section
        id="pet-formulation-standards"
        className={`${
          isIndividualCategory ? "py-12 sm:py-16" : "py-16 sm:py-20"
        } bg-[#EDF8F9] border-y border-[#B2E8EB]`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`max-w-3xl ${
              isIndividualCategory ? "mb-6 sm:mb-8" : "mb-12 sm:mb-16"
            }`}
          >
            <span className="text-xs uppercase tracking-widest font-semibold text-[#136B75] bg-white border border-[#B2E8EB] px-3.5 py-1 rounded-full inline-block mb-3 font-mono">
              Formulation Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#144246]">
              Why Pet Care Requires Dedicated Formulation Science
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#2C5256] leading-relaxed">
              Pet physiology differs fundamentally from human skin. At RAWMIN Skinology, we formulate pet products specifically for animal coat and skin requirements rather than repackaging human cosmetics.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-3 ${
              isIndividualCategory ? "gap-6 lg:gap-7" : "gap-8"
            }`}
          >
            {FORMULATION_STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={
                    isIndividualCategory
                      ? "group p-7 bg-white rounded-3xl border border-[#B2E8EB] shadow-xs space-y-3 transition-all duration-300 ease-out hover:bg-[#144246] hover:border-[#2CB6C4] hover:-translate-y-1 hover:shadow-[0_14px_34px_-10px_rgba(44,182,196,0.42),0_8px_20px_-8px_rgba(20,66,70,0.35)]"
                      : "p-7 bg-white rounded-3xl border border-[#B2E8EB] shadow-xs space-y-3"
                  }
                >
                  <div
                    className={
                      isIndividualCategory
                        ? "w-12 h-12 rounded-2xl bg-[#EDF8F9] border border-transparent text-[#144246] flex items-center justify-center font-bold transition-colors duration-300 group-hover:bg-[#2CB6C4]/20 group-hover:border-[#2CB6C4]/40"
                        : "w-12 h-12 rounded-2xl bg-[#EDF8F9] text-[#144246] flex items-center justify-center font-bold"
                    }
                  >
                    <Icon
                      className={
                        isIndividualCategory
                          ? "w-6 h-6 text-[#2CB6C4] transition-colors duration-300 group-hover:text-white"
                          : "w-6 h-6 text-[#2CB6C4]"
                      }
                    />
                  </div>
                  <h3
                    className={
                      isIndividualCategory
                        ? "text-lg font-bold text-[#144246] transition-colors duration-300 group-hover:text-white"
                        : "text-lg font-bold text-[#144246]"
                    }
                  >
                    {item.title}
                  </h3>
                  <p
                    className={
                      isIndividualCategory
                        ? "text-xs sm:text-sm text-[#2C5256] leading-relaxed font-normal transition-colors duration-300 group-hover:text-[#EDF8F9]/90"
                        : "text-xs sm:text-sm text-[#2C5256] leading-relaxed font-normal"
                    }
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
