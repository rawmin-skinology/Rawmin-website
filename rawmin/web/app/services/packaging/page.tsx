import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Layers, Package } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { AeoBreadcrumbs, AeoFaqSection } from "@/components/seo/aeo-sections";

export const metadata: Metadata = buildMetadata({
  title: "Cosmetic Packaging Solutions & Sourcing | RAWMIN",
  description:
    "Turnkey cosmetic packaging selection and sourcing support: airless pumps, bottles, jars, tubes, droppers, labels and cartons by RAWMIN Skinology India.",
  path: "/services/packaging",
  keywords: [
    "cosmetic packaging India",
    "private label skincare packaging",
    "airless pump dropper bottle sourcing",
    "cosmetic label carton coordination",
  ],
});

const packagingFaqs = [
  {
    question: "What packaging formats does RAWMIN Skinology support?",
    answer:
      "We coordinate filling across PET and HDPE bottles, frosted glass dropper vials, airless pump bottles, squeeze and laminated tubes, wide-mouth cosmetic jars, sachets, and outer cartons.",
  },
  {
    question: "Do you help check formula compatibility with packaging containers?",
    answer:
      "Yes. Container compatibility evaluation checks seal integrity, pump actuation, and interaction between active ingredients and container walls before bulk filling.",
  },
  {
    question: "Can brands provide their own sourced bottles and labels?",
    answer:
      "Yes. Brands can choose from vendor options coordinated through our packaging desk or supply pre-approved primary containers and labels for filling at our Faridabad plant.",
  },
  {
    question: "Does RAWMIN assist with label compliance text requirements?",
    answer:
      "We share technical ingredient INCI lists, batch weights, storage instructions, and manufacturing particulars needed on primary and secondary cosmetic labels.",
  },
];

export default function PackagingServicesPage() {
  const schema = serviceJsonLd({
    name: "Cosmetic Packaging Selection & Coordination",
    description:
      "Consultative packaging sourcing, container compatibility checks, and label/carton coordination for beauty and personal-care brands.",
    url: "/services/packaging",
    serviceType: "Cosmetic Packaging Support",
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
          { name: "Packaging Solutions", path: "/services/packaging" },
        ]}
      />

      <section className="py-16 sm:py-24 border-b border-[#B2E8EB] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] text-xs font-mono uppercase tracking-wider text-[#136B75] font-semibold">
              <Package className="w-3.5 h-3.5 text-[#2CB6C4]" />
              <span>Presentation &amp; Containment</span>
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#144246] tracking-tight leading-[1.08]">
              Cosmetic Packaging Solutions &amp; Coordination
            </h1>
            <p className="text-base sm:text-lg text-[#2C5256] leading-relaxed">
              Packaging shapes first impressions and preserves active stability. RAWMIN Skinology supports brands with format selection, container sourcing guidance, compatibility evaluation, labeling, and filling coordination.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact#inquiry-section"
                className="inline-flex items-center gap-2 rounded-full bg-[#2CB6C4] hover:bg-[#239DAA] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-colors"
              >
                <span>Discuss Packaging Needs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/contract-cosmetic-manufacturing"
                className="inline-flex items-center gap-2 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#144246] hover:border-[#2CB6C4] transition-colors"
              >
                <span>Contract Manufacturing</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#B2E8EB]">
            <Image
              src={IMAGES.services.packagingSupport}
              alt="Cosmetic bottles, droppers, jars and tubes supported by RAWMIN Skinology"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#144246] tracking-tight">
              Supported Container &amp; Labeling Formats
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Bottles & Pumps",
                items: ["PET & HDPE bottles", "Airless pump dispensers", "Fine-mist & trigger sprays", "Lotion pump closures"],
              },
              {
                title: "Serums & Droppers",
                items: ["Frosted & amber glass vials", "Precision pipette droppers", "15ml–50ml ampoule formats", "UV-shielded containers"],
              },
              {
                title: "Tubes & Jars",
                items: ["Co-extruded & ABL squeeze tubes", "Wide-mouth cosmetic tubs", "Flip-top & disc-top caps", "Tamper-evident inner seals"],
              },
              {
                title: "Labels & Secondary",
                items: ["Waterproof & matte labels", "Mono cartons & outer boxes", "Screen printing guidance", "Batch & MRP coding"],
              },
            ].map((group) => (
              <div key={group.title} className="p-6 bg-white rounded-2xl border border-[#B2E8EB] space-y-3">
                <h3 className="text-base font-bold text-[#144246] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#2CB6C4]" />
                  <span>{group.title}</span>
                </h3>
                <ul className="space-y-1.5 text-sm text-[#2C5256]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2CB6C4] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AeoFaqSection
        heading="Cosmetic Packaging Support: FAQs"
        faqs={packagingFaqs}
      />
    </div>
  );
}
