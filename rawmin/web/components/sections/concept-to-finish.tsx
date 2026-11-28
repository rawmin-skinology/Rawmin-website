"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { conceptToFinishSteps } from "@/data/company-content";
import { cn } from "@/lib/utils";

export default function ConceptToFinishSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 bg-[#121614] text-[#FBF9F5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.35em] text-[#B89A60] mb-3">
            Spec-to-Product Journey
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            From Formula to Finished Product.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#FBF9F5]/75 font-light leading-relaxed">
            Develop. Refine. Manufacture. Deliver. Our synchronized development process pairs Korean cosmetic innovation with Indian industrial scale.
          </p>
        </div>

        {/* Steps selector strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-12 border-b border-white/10">
          {conceptToFinishSteps.map((step, idx) => {
            const isCurrent = activeStep === idx;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={cn(
                  "flex items-center gap-3 px-5 py-3 rounded-full text-xs font-mono tracking-wider transition-all whitespace-nowrap focus:outline-none focus:ring-1 focus:ring-[#B89A60]",
                  isCurrent
                    ? "bg-[#B89A60] text-[#121614] font-bold shadow-lg"
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <span>{step.step}</span>
                <span>{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white/5 rounded-3xl p-6 sm:p-10 border border-white/10 backdrop-blur-sm">
          {/* Visual Showcase */}
          <div className="lg:col-span-7 relative h-72 sm:h-96 md:h-[460px] w-full rounded-2xl overflow-hidden shadow-2xl bg-black">
            <Image
              src={conceptToFinishSteps[activeStep].image}
              alt={conceptToFinishSteps[activeStep].title}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
              <span className="text-xs font-mono tracking-widest text-[#B89A60] uppercase">
                Stage {conceptToFinishSteps[activeStep].step} • Plant Cleanroom Execution
              </span>
            </div>
          </div>

          {/* Copy & Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B89A60]/15 border border-[#B89A60]/30 text-[#B89A60] text-xs font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{conceptToFinishSteps[activeStep].subtitle}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {conceptToFinishSteps[activeStep].title}
            </h3>

            <p className="text-base text-[#FBF9F5]/80 leading-relaxed font-light">
              {conceptToFinishSteps[activeStep].description}
            </p>

            {/* Quick step progress indicators */}
            <div className="pt-4 flex items-center gap-2">
              {conceptToFinishSteps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  aria-label={`Jump to step ${i + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    activeStep === i ? "w-8 bg-[#B89A60]" : "w-2 bg-white/20"
                  )}
                />
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link
                href="/process"
                className="inline-flex items-center gap-2 text-sm text-[#B89A60] hover:text-[#d6aa65] font-semibold transition"
              >
                <span>Read in-depth process roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
