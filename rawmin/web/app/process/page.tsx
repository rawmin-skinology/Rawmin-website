import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { conceptToFinishSteps } from "@/data/company-content";
import { buildMetadata } from "@/lib/seo";
import { AeoBreadcrumbs, AeoFaqSection } from "@/components/seo/aeo-sections";

export const metadata: Metadata = buildMetadata({
  title: "7-Stage Cosmetic Manufacturing Process | RAWMIN",
  description:
    "See RAWMIN Skinology's 7-stage cosmetic manufacturing workflow from brief, Korean-inspired R&D and sampling to production and dispatch.",
  path: "/process",
  keywords: [
    "Cosmetic manufacturing process",
    "Skincare formulation stages",
    "Contract packaging process",
    "Cosmetic cleanroom production",
  ],
});

const processFaqs = [
  {
    question: "What are the main stages of cosmetic manufacturing at RAWMIN Skinology?",
    answer:
      "Projects move through 7 structured milestones: brief alignment, formulation selection or custom R&D, sample evaluation, packaging selection, specification approval, controlled manufacturing, and dispatch.",
  },
  {
    question: "Can I refine fragrance, texture, or actives during sampling?",
    answer:
      "Yes. Sampling allows your team to test skin feel, absorption, scent, and colour before giving final production approval.",
  },
  {
    question: "Does RAWMIN check packaging compatibility before bulk filling?",
    answer:
      "Yes. Packaging formats such as bottles, jars, tubes, pumps, and droppers are reviewed alongside your formula before production starts.",
  },
  {
    question: "How can I begin a cosmetic manufacturing project?",
    answer:
      "Submit your target product category, rough volume requirements, and formulation direction through our contact form to initiate sampling.",
  },
];

export default function ProcessPage() {
  return (
    <div className="w-full">
      <AeoBreadcrumbs items={[{ name: "Manufacturing Process", path: "/process" }]} />

      {/* 01. Hero */}
      <section className="py-24 bg-[#FBF9F5] text-[#121614] border-b border-[#121614]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#2CB6C4] font-semibold">
              Our Process
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#121614] leading-[1.05]">
              How It Works: From Idea to{" "}
              <span className="text-[#2CB6C4] italic">Finished Product.</span>
            </h1>
            <p className="text-base sm:text-xl text-[#121614]/80 leading-relaxed font-light">
              We make cosmetic manufacturing transparent and structured—combining private label agility with Korean-inspired formulation R&amp;D from initial brief to commercial dispatch.
            </p>
          </div>
        </div>
      </section>

      {/* 02. The 7 Distinct Process Stages */}
      <section className="py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {conceptToFinishSteps.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={stage.step}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#FBF9F5] border border-[#121614]/10 rounded-3xl p-6 sm:p-10 shadow-sm"
                >
                  <div className={`lg:col-span-6 ${isEven ? "order-1" : "order-1 lg:order-2"}`}>
                    <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden shadow-md bg-white border border-black/5">
                      <Image
                        src={stage.image}
                        alt={stage.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-4 ${isEven ? "order-2" : "order-2 lg:order-1"}`}>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#B89A60] font-semibold">
                      {stage.subtitle}
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-bold text-[#121614] tracking-tight">
                      {stage.title}
                    </h2>
                    <p className="text-base sm:text-lg text-[#121614]/80 leading-relaxed font-light">
                      {stage.description}
                    </p>

                    <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#2CB6C4]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Quality Checked Milestone</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AeoFaqSection
        heading="Cosmetic Manufacturing Process FAQs"
        faqs={processFaqs}
      />

      {/* 03. CTA */}
      <section className="py-20 bg-[#121614] text-[#FBF9F5] text-center border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#B89A60]">
            Start Your Brand
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Ready to Start Your Project?
          </h2>
          <p className="text-base sm:text-lg text-[#FBF9F5]/80 max-w-xl mx-auto font-light">
            Tell us about your product idea or formula goals. Our team is ready to guide you.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#B89A60] text-[#121614] px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase hover:bg-[#d6aa65] transition shadow-lg"
            >
              <span>Discuss Your Project →</span>
            </Link>
            <Link
              href="/private-label"
              className="inline-flex items-center gap-2 border border-white/25 text-white px-7 py-4 rounded-full text-sm font-semibold tracking-wider uppercase hover:bg-white/10 transition"
            >
              Explore Private Label
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
