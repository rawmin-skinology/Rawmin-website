"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { companyFaqs } from "@/data/company-content";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items?: { question: string; answer: string }[];
  title?: string;
  subtitle?: string;
}

export default function FaqAccordion({
  items = companyFaqs,
  title = "Questions? We've Got You Covered.",
  subtitle = "Everything you need to know about partnering with RAWMIN Skinology for cosmetic formulation and manufacturing.",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#FBF9F5] border-t border-[#121614]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#2CB6C4] mb-3">
            Clear Process & Transparency
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#121614] tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-base text-[#121614]/70 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={cn(
                  "border rounded-2xl transition-all duration-300 overflow-hidden",
                  isOpen
                    ? "border-[#2CB6C4]/30 bg-[#F7F5EE] shadow-sm"
                    : "border-[#121614]/10 bg-white/60 hover:border-[#121614]/20"
                )}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2CB6C4]"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-semibold text-[#121614] pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300",
                      isOpen ? "bg-[#2CB6C4] text-white rotate-180" : "bg-black/5 text-[#121614]"
                    )}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-1 text-sm sm:text-base text-[#121614]/80 leading-relaxed border-t border-black/5 animate-in fade-in-50 duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
