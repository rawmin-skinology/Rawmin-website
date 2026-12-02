import { IMAGES } from "@/lib/images";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { certifications } from "@/data/company-content";
import { buildMetadata } from "@/lib/seo";
import { AeoBreadcrumbs, AeoFaqSection } from "@/components/seo/aeo-sections";

export const metadata: Metadata = buildMetadata({
  title: "Cosmetic Quality Systems & Documentation | RAWMIN",
  description:
    "Explore RAWMIN Skinology GMP-aligned quality systems, ISO 22716-aligned manufacturing, stability testing, COA, MSDS and compliance documentation.",
  path: "/quality",
  keywords: [
    "GMP-aligned cosmetic manufacturing",
    "ISO 22716 quality systems",
    "Cosmetic compliance documentation India",
    "Cosmetics QA QC lab",
  ],
});

const qualityFaqs = [
  {
    question: "What quality systems does RAWMIN Skinology follow?",
    answer:
      "RAWMIN Skinology operates under GMP-aligned quality systems and quality systems aligned to ISO 22716 with documented raw-material, in-process, and finished-batch checks.",
  },
  {
    question: "Do batches include Certificate of Analysis (COA) and MSDS?",
    answer:
      "Yes. Finished production batches include COA records, product specifications, and MSDS documentation to support domestic distribution and export readiness.",
  },
  {
    question: "What stability and lab checks are performed?",
    answer:
      "We conduct viscosity, specific gravity, pH monitoring, thermal stress stability evaluations, container compatibility checks, and microbiological clearance.",
  },
  {
    question: "How do I request regulatory documentation for my brand launch?",
    answer:
      "Reach out via our contact form with your target product category and sales market, and our QA and regulatory support desk will guide documentation requirements.",
  },
];

export default function QualityPage() {
  return (
    <div className="w-full">
      <AeoBreadcrumbs items={[{ name: "Quality & Compliance", path: "/quality" }]} />

      {/* 01. Hero */}
      <section className="py-24 bg-[#FBF9F5] text-[#121614] border-b border-[#121614]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#2CB6C4] font-semibold">
              Quality &amp; Safety
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#121614] leading-[1.05]">
              Controlled Manufacturing Standards{" "}
              <span className="text-[#2CB6C4] italic">Built for Consistency.</span>
            </h1>
            <p className="text-base sm:text-xl text-[#121614]/80 leading-relaxed font-light">
              Our manufacturing facility follows GMP-aligned quality systems and quality systems aligned to ISO 22716, with testing records and Certificates of Analysis (COA).
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/services/export-support"
                className="inline-flex items-center gap-2 rounded-full bg-[#2CB6C4] hover:bg-[#239DAA] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors"
              >
                Export Documentation Support
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#B2E8EB] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#144246] hover:border-[#2CB6C4] transition-colors"
              >
                Request QA Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Compliance Documentation Cards */}
      <section id="certificates" className="py-24 bg-[#F7F5EE] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#B89A60] font-semibold">
              Quality Systems &amp; Support
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#121614] tracking-tight mt-2">
              Quality &amp; Compliance Documentation
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#121614]/75">
              Review our quality frameworks and compliance documentation summaries below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#FBF9F5] border border-[#121614]/10 hover:border-[#2CB6C4] rounded-3xl p-8 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 relative p-2 bg-white rounded-2xl shadow-sm border border-black/5 flex items-center justify-center">
                    <Image
                      src={cert.logo}
                      alt={`${cert.title} documentation icon`}
                      width={90}
                      height={90}
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="text-center">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2CB6C4]/10 text-[#2CB6C4] text-xs font-mono font-medium mb-3">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Compliance Documentation</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#121614] tracking-tight">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#B89A60] mt-1 font-semibold">
                      {cert.subtitle}
                    </p>
                    <p className="mt-4 text-sm text-[#121614]/75 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#121614]/10 flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#2CB6C4] group-hover:text-[#1b3629] font-semibold">
                  <span>View Document Summary</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Testing Protocol & QA Laboratory */}
      <section className="py-24 bg-[#FBF9F5] border-t border-[#121614]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#2CB6C4] font-semibold">
                Testing &amp; Safety
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#121614] leading-tight">
                In-House Lab &amp; Stability Testing
              </h2>
              <p className="text-base sm:text-lg text-[#121614]/80 leading-relaxed font-light">
                Every formula is evaluated under controlled conditions to check stability, consistency, and shelf-life readiness.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Raw Material Testing: Purity and safety checks on incoming ingredients",
                  "In-Process Checks: Viscosity, specific gravity, and pH balance monitoring",
                  "Accelerated Stability: Thermal stress testing (40°C / 75% RH) to evaluate shelf life",
                  "Container Compatibility: Dispensing and packaging compatibility checks",
                  "Finished Product Clearance: Microbiology checks and Certificate of Analysis (COA)",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-[#121614]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={IMAGES.quality.cleanroomStandards}
                  alt="Microscope and laboratory testing in RAWMIN QC Lab"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-md mt-6">
                <Image
                  src={IMAGES.quality.microbiologyTesting}
                  alt="Quality control team verifying cosmetic tube seal integrity"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AeoFaqSection
        heading="Quality Control &amp; Compliance Documentation FAQs"
        faqs={qualityFaqs}
      />
    </div>
  );
}
