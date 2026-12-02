import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Factory, FlaskConical, Package, ShieldCheck } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { AeoBreadcrumbs, AeoComparisonTable, AeoFaqSection } from "@/components/seo/aeo-sections";

export const metadata: Metadata = buildMetadata({
  title: "Contract Cosmetic Manufacturing India | RAWMIN",
  description:
    "Scalable contract cosmetic manufacturing in India from compounding and cleanroom filling to batch QA, packaging and dispatch by RAWMIN Skinology.",
  path: "/services/contract-cosmetic-manufacturing",
  keywords: [
    "contract cosmetic manufacturing India",
    "third party cosmetic manufacturer India",
    "contract skincare manufacturing",
    "cosmetic compounding and filling Faridabad",
  ],
});

const contractFaqs = [
  {
    question: "What does contract cosmetic manufacturing include at RAWMIN Skinology?",
    answer:
      "It covers raw-material sourcing, stainless-steel compounding, automated filling, induction sealing, batch coding, in-process quality checks, secondary packing, and dispatch.",
  },
  {
    question: "Can RAWMIN manufacture products using a brand's own approved formula?",
    answer:
      "Yes. Alongside our private label library and custom R&D services, we handle repeatable batch production, QC checks, and filling for approved brand specifications.",
  },
  {
    question: "How does RAWMIN ensure batch-to-batch consistency?",
    answer:
      "Every production batch undergoes incoming raw-material inspection, in-process pH and viscosity monitoring, microbial checks, and Certificate of Analysis (COA) documentation.",
  },
  {
    question: "Where is contract manufacturing executed?",
    answer:
      "All compounding, filling, and quality checks are managed at our facility in Sector-31, Faridabad (Delhi NCR), serving pan-India and export markets.",
  },
];

export default function ContractManufacturingPage() {
  const schema = serviceJsonLd({
    name: "Contract Cosmetic Manufacturing in India",
    description:
      "Third-party and contract cosmetic manufacturing spanning compounding, filling, packaging, quality control, and dispatch in Faridabad, India.",
    url: "/services/contract-cosmetic-manufacturing",
    serviceType: "Contract Cosmetic Manufacturing",
    areaServed: ["India", "Delhi NCR", "Faridabad", "Global Export"],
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
          {
            name: "Contract Cosmetic Manufacturing",
            path: "/services/contract-cosmetic-manufacturing",
          },
        ]}
      />

      <section className="py-16 sm:py-24 border-b border-[#B2E8EB] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] text-xs font-mono uppercase tracking-wider text-[#136B75] font-semibold">
              <Factory className="w-3.5 h-3.5 text-[#2CB6C4]" />
              <span>B2B Production Partner</span>
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#144246] tracking-tight leading-[1.08]">
              Contract Cosmetic Manufacturing in India
            </h1>
            <p className="text-base sm:text-lg text-[#2C5256] leading-relaxed">
              RAWMIN Skinology provides third-party and contract cosmetic manufacturing in Faridabad (Delhi NCR), turning approved formulations into retail-ready SKUs under GMP-aligned quality systems and quality systems aligned to ISO 22716.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact#inquiry-section"
                className="inline-flex items-center gap-2 rounded-full bg-[#2CB6C4] hover:bg-[#239DAA] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-colors"
              >
                <span>Request Manufacturing Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/process"
                className="inline-flex items-center gap-2 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#144246] hover:border-[#2CB6C4] transition-colors"
              >
                <span>7-Stage Process</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#B2E8EB]">
            <Image
              src={IMAGES.services.contractManufacturing}
              alt="Contract cosmetic manufacturing vessels at RAWMIN Skinology Faridabad"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FBF9F5] border-b border-[#B2E8EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#144246] tracking-tight">
              What Our Contract Manufacturing Covers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#2C5256]">
              Scale production without investing in factory floor equipment, lab infrastructure, or compounding teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FlaskConical,
                title: "Compounding & Scale-Up",
                points: [
                  "Precision vacuum homogenizing and mixing",
                  "Pilot batch validation to commercial runs",
                  "Batch manufacturing records (BMR)",
                ],
              },
              {
                icon: Package,
                title: "Filling & Primary Packing",
                points: [
                  "Tubes, glass droppers, airless pumps, jars",
                  "Induction sealing and batch-code printing",
                  "Secondary carton and shrink wrapping",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Quality Assurance & Dispatch",
                points: [
                  "pH, viscosity, and stability evaluation",
                  "Finished goods COA and MSDS support",
                  "Pan-India & export shipment readiness",
                ],
              },
            ].map((block) => (
              <div key={block.title} className="p-7 bg-white rounded-3xl border border-[#B2E8EB] space-y-4">
                <block.icon className="w-6 h-6 text-[#2CB6C4]" />
                <h3 className="text-lg font-bold text-[#144246]">{block.title}</h3>
                <ul className="space-y-2 text-sm text-[#2C5256]">
                  {block.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4 text-sm">
            <Link href="/services/packaging" className="text-[#136B75] font-semibold underline">
              Explore Packaging Support →
            </Link>
            <Link href="/services/export-support" className="text-[#136B75] font-semibold underline">
              Explore Export Documentation →
            </Link>
            <Link href="/cosmetic-manufacturer-faridabad" className="text-[#136B75] font-semibold underline">
              Visit Faridabad Facility Page →
            </Link>
          </div>
        </div>
      </section>

      <AeoComparisonTable />
      <AeoFaqSection
        heading="Contract Cosmetic Manufacturing FAQs"
        faqs={contractFaqs}
      />
    </div>
  );
}
