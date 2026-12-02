import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, FileText, Globe } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { AeoBreadcrumbs, AeoFaqSection } from "@/components/seo/aeo-sections";

export const metadata: Metadata = buildMetadata({
  title: "Cosmetic Export Documentation Support India | RAWMIN",
  description:
    "Export-ready cosmetic manufacturing support including batch COA, MSDS, technical specifications and shipment documentation from RAWMIN Skinology India.",
  path: "/services/export-support",
  keywords: [
    "cosmetic export manufacturer India",
    "cosmetic COA MSDS documentation",
    "private label skincare export India",
    "B2B cosmetics exporter Delhi NCR",
  ],
});

const exportFaqs = [
  {
    question: "What technical documents does RAWMIN provide for export orders?",
    answer:
      "We prepare batch Certificates of Analysis (COA), Material Safety Data Sheets (MSDS), ingredient composition breakdowns, and product specifications to assist your destination market clearance.",
  },
  {
    question: "Can international beauty brands evaluate samples before placing an export order?",
    answer:
      "Yes. International buyers can evaluate formulation samples dispatched for texture, scent, and packaging validation prior to locking production volumes.",
  },
  {
    question: "Does RAWMIN assist with export packaging and palletization?",
    answer:
      "Yes. We coordinate corrugated master cartons, transit-safe outer packing, and container readiness documentation with your freight forwarder or logistics partner.",
  },
  {
    question: "Which product categories are available for export buyers?",
    answer:
      "All 8 catalog categories—Skin Care, Hair Care, Body Care, Lip Care, Bath & Shower, Men's Grooming, Baby Care, and Pet Care—are supported for private label and custom orders.",
  },
];

export default function ExportSupportPage() {
  const schema = serviceJsonLd({
    name: "Cosmetic Export Documentation & Manufacturing Support",
    description:
      "Batch Certificates of Analysis (COA), MSDS, technical dossiers, and transit-ready manufacturing coordination for international cosmetic brands.",
    url: "/services/export-support",
    serviceType: "Cosmetic Export Support",
    areaServed: ["India", "Middle East", "Europe", "Global Markets"],
  });

  return (
    <div className="w-full bg-[#FBF9F5] text-[#121614]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AeoBreadcrumbs
        items={[
          { name: "Services", path: "/services" },
          { name: "Export Support", path: "/services/export-support" },
        ]}
      />

      <section className="py-16 sm:py-24 border-b border-[#B2E8EB] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] text-xs font-mono uppercase tracking-wider text-[#136B75] font-semibold">
              <Globe className="w-3.5 h-3.5 text-[#2CB6C4]" />
              <span>Global Trade &amp; Documentation</span>
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#144246] tracking-tight leading-[1.08]">
              Export-Ready Cosmetic Manufacturing &amp; Documentation
            </h1>
            <p className="text-base sm:text-lg text-[#2C5256] leading-relaxed">
              For skincare and personal-care brands distributing outside India, RAWMIN Skinology provides technical specifications, Certificates of Analysis (COA), MSDS, and dispatch coordination from our Faridabad plant.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact#inquiry-section"
                className="inline-flex items-center gap-2 rounded-full bg-[#2CB6C4] hover:bg-[#239DAA] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-colors"
              >
                <span>Enquire for Export</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/quality"
                className="inline-flex items-center gap-2 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#144246] hover:border-[#2CB6C4] transition-colors"
              >
                <span>Quality Systems</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#B2E8EB]">
            <Image
              src={IMAGES.home.capabilities.exportSupport}
              alt="Export-ready cosmetic manufacturing documentation and finished cartons"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-white rounded-3xl border border-[#B2E8EB] space-y-4">
            <h2 className="text-2xl font-bold text-[#144246] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#2CB6C4]" />
              <span>Technical &amp; Batch Documentation</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#2C5256]">
              {[
                "Batch Certificate of Analysis (COA) for finished goods",
                "Material Safety Data Sheets (MSDS) per SKU",
                "Full INCI ingredient percentage breakdown & product specs",
                "Stability and microbiological test summaries",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-[#B2E8EB] space-y-4">
            <h2 className="text-2xl font-bold text-[#144246] flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#2CB6C4]" />
              <span>Logistics &amp; Buyer Coordination</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#2C5256]">
              {[
                "Dedicated air and sea sample dispatch for buyer approval",
                "Export-grade master carton packing & barcode labeling",
                "Coordination with freight forwarders from Delhi NCR ports/ICDs",
                "Direct regulatory documentation support desk",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <AeoFaqSection
        heading="Export Support &amp; Documentation FAQs"
        faqs={exportFaqs}
      />
    </div>
  );
}
