"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function HomeFaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {faqs.map((faq, idx) => {
        const isOpen = activeFaq === idx;
        return (
          <div
            key={faq.question}
            className="bg-white rounded-2xl overflow-hidden border border-[#B2E8EB] transition-all shadow-2xs hover:border-[#2CB6C4]"
          >
            <button
              onClick={() => setActiveFaq(isOpen ? null : idx)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2CB6C4] min-h-[56px] apple-press"
              aria-expanded={isOpen}
            >
              <span
                className={cn(
                  "text-base sm:text-lg transition-colors",
                  isOpen ? "text-[#187580] font-bold" : "text-[#16393C] font-semibold"
                )}
              >
                {faq.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 transition-colors",
                  isOpen ? "bg-[#2CB6C4] text-white" : "bg-[#DEF2F4] text-[#187580]"
                )}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-1 text-sm text-[#2C5256] leading-relaxed border-t border-[#B2E8EB]/40 font-normal">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
