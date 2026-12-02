import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND_PILLARS } from "@/lib/constants";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-[#F7F5EE] text-[#121614] border-t border-[#121614]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.35em] text-[#2CB6C4] mb-3">
              Strategic Partnership
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#121614] leading-tight">
              Why Choose RAWMIN Skinology?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#121614]/75 font-light leading-relaxed">
              <strong className="font-semibold text-[#121614]">From Concept to Finished Product: One Reliable Partner.</strong> We bring together Korean formulation expertise, certified manufacturing capabilities, packaging support, and quality-focused processes to simplify your product development journey.
            </p>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#2CB6C4] text-[#FBF9F5] px-7 py-3.5 rounded-full text-xs font-mono uppercase tracking-wider hover:bg-[#1b3629] transition shadow"
            >
              <span>Our Story &amp; Approach</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 6 Key Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRAND_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-[#FBF9F5] border border-[#121614]/10 rounded-3xl p-8 hover:border-[#2CB6C4] transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono font-bold text-[#B89A60] block mb-3">
                  {pillar.number}
                </span>
                <h3 className="text-xl font-bold text-[#121614] tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#121614]/75 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/5 flex items-center gap-2 text-xs font-mono text-[#2CB6C4]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Audited Standard</span>
              </div>
            </div>
          ))}
        </div>

        {/* Complete 6-Step R&D Process Workflow Infographic from PDF Page 7 */}
        <div className="mt-14 rounded-3xl border border-[#121614]/10 bg-white p-3 sm:p-6 md:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-black/5">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#2CB6C4] font-semibold">
              R&amp;D Formulation &amp; Manufacturing Workflow (6 Consecutive Stages)
            </span>
            <span className="text-[11px] font-mono text-[#B89A60] font-medium">
              Stage 01 → Stage 06 Full Lifecycle
            </span>
          </div>

          <div className="relative w-full aspect-[975/544] rounded-2xl overflow-hidden bg-[#FAF9F6]">
            <Image
              src="/images/home/rawmin-manufacturing-facility.png"
              alt="RAWMIN Skinology Six-Step R&D Formulation Process: 01. Product Brief & Concept, 02. Formulation & R&D, 03. Active & Ingredient Selection, 04. Sampling & Testing, 05. Manufacturing / Production / Scale-Up, 06. Packaging & Finished Product"
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 100vw, 1200px"
              priority
            />
          </div>

          {/* Accessible text transcript of all six steps */}
          <div className="mt-4 pt-3 border-t border-black/5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
            {[
              "01. Product Brief & Concept",
              "02. Formulation & R&D",
              "03. Active & Ingredient Selection",
              "04. Sampling & Testing",
              "05. Manufacturing & Scale-Up",
              "06. Packaging & Finished Product",
            ].map((step, idx) => (
              <div key={idx} className="p-2 rounded-xl bg-[#F7F5EE] border border-black/5">
                <span className="block text-[11px] font-mono font-medium text-[#121614]/85 leading-snug">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
