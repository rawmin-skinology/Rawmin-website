import { IMAGES } from "@/lib/images";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, CheckCircle2, ShieldCheck, Microscope, Award } from "lucide-react";
import { certifications } from "@/data/company-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Quality & Certifications: GMP, ISO 22716 & Compliance",
  description:
    "Verify RAWMIN Skinology's manufacturing certifications: GMP, ISO 9001, ISO 22716:2007, and FDA-related compliance. Audited controlled manufacturing areas, microbiology labs, and stability protocols.",
  path: "/quality",
  keywords: ["GMP cosmetic manufacturing", "ISO 22716 certification", "FDA compliance cosmetics India", "Cosmetics QA QC lab"],
});

export default function QualityPage() {
  return (
    <div className="w-full">
      {/* 01. Hero */}
      <section className="py-24 bg-[#FBF9F5] text-[#121614] border-b border-[#121614]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#2CB6C4] font-semibold">
              Quality & Safety
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#121614] leading-[1.05]">
              Controlled Manufacturing Area Standards{" "}
              <span className="text-[#2CB6C4] italic ">You Can Verify.</span>
            </h1>
            <p className="text-base sm:text-xl text-[#121614]/80 leading-relaxed font-light">
              Our manufacturing facility and quality systems follow strict international standards. Every batch comes with full testing records and Certificates of Analysis (COA).
            </p>
          </div>
        </div>
      </section>

      {/* 02. Verified Certifications Cards */}
      <section id="certificates" className="py-24 bg-[#F7F5EE] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#B89A60] font-semibold">
              Our Certifications
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#121614] tracking-tight mt-2">
              Accreditations You Can Verify
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#121614]/75">
              Click any certificate below to view our official verified documents.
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
                      alt={`${cert.title} Certification`}
                      width={90}
                      height={90}
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="text-center">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2CB6C4]/10 text-[#2CB6C4] text-xs font-mono font-medium mb-3">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified Documentation</span>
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
                  <span>View Official Certificate</span>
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
                Testing & Safety
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#121614] leading-tight">
                In-House Lab &amp; Stability Testing
              </h2>
              <p className="text-base sm:text-lg text-[#121614]/80 leading-relaxed font-light">
                Every formula is tested under controlled temperatures to ensure stability, safety, and consistent performance across its entire shelf life.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Raw Material Testing: Purity, safety, and heavy metal checks on all ingredients",
                  "In-Process Checks: Viscosity, specific gravity, and pH balance monitoring",
                  "Accelerated Stability: Thermal stress testing (40°C / 75% RH) to verify shelf life",
                  "Container Compatibility: Leak-free dispensing and container compatibility tests",
                  "Finished Product Clearance: Full microbiology testing and Certificate of Analysis (COA)",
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
    </div>
  );
}
