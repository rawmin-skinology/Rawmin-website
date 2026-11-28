"use client";

import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { CERTIFICATE_LINKS } from "@/lib/constants";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

interface Props {
  heading?: string;
  subtext?: string;
}

export default function CertificationsSection({
  heading = "Quality Standards You Can Verify.",
  subtext = "Our compounding controlled manufacturing areas and testing laboratories operate under internationally certified standards with complete batch records.",
}: Props) {
  const certs = [
    {
      id: "gmp",
      title: "GMP Certified",
      subtitle: "Good Manufacturing Practices",
      desc: "Strict hygiene controls, calibrated controlled manufacturing areas, and audited batch consistency for cosmetic production.",
      image: IMAGES.quality.certGmp,
      link: CERTIFICATE_LINKS.gmp,
    },
    {
      id: "iso",
      title: "ISO 9001:2015",
      subtitle: "Quality Management System",
      desc: "Internationally certified framework ensuring consistent operational excellence and documentation rigor.",
      image: IMAGES.quality.certIso,
      link: CERTIFICATE_LINKS.iso,
    },
    {
      id: "iso22716",
      title: "ISO 22716:2007",
      subtitle: "Cosmetics: Good Manufacturing Practices",
      desc: "Comprehensive standard governing production, quality control, storage, and dispatch of cosmetics.",
      image: IMAGES.quality.certIso22716,
      link: CERTIFICATE_LINKS.iso22716,
    },
    {
      id: "fda",
      title: "FDA Compliant",
      subtitle: "Registration & Standards",
      desc: "Facility protocols and ingredient safety standards aligned with global export and US/EU regulatory criteria.",
      image: IMAGES.quality.certFda,
      link: CERTIFICATE_LINKS.brochure,
    },
  ];

  return (
    <section id="certifications" className="py-24 sm:py-28 bg-[#EDF8F9] relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#2CB6C4]/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2CB6C4]/10 border border-[#2CB6C4]/20 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2CB6C4]" />
            <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2CB6C4]">
              Verified Compliance &amp; Accreditations
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#16393C] tracking-tight">
            {heading}
          </h2>
          <p className="mt-4 text-[#16393C]/80 text-sm sm:text-base leading-relaxed">
            {subtext}
          </p>
          <p className="mt-2 text-xs text-stone-500">
            Select any badge to inspect our official accreditation documents.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((c) => (
            <a
              key={c.id}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-glass-card apple-press rounded-3xl p-7 flex flex-col items-center text-center group cursor-pointer border border-[#8DE3E8]/60 hover:border-[#2CB6C4] transition-all duration-300"
            >
              <div className="relative w-28 h-28 mb-5 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-contain p-2"
                />
              </div>

              <h3 className="font-serif text-xl font-medium text-[#16393C] tracking-tight group-hover:text-[#2CB6C4] transition-colors">
                {c.title}
              </h3>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B89A60] mt-1 mb-3">
                {c.subtitle}
              </p>
              <p className="text-xs text-stone-600 leading-relaxed mb-6 flex-1">
                {c.desc}
              </p>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121614] group-hover:text-[#2CB6C4] transition-colors pt-3 border-t border-stone-100 w-full justify-center">
                <span>View Official Certificate</span>
                <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
