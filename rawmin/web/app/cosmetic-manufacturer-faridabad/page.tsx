import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Factory, MapPin, Navigation } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/product-catalog";
import { IMAGES } from "@/lib/images";
import { POSITIONING_SENTENCE, PRODUCT_CATEGORY_COUNT, SITE } from "@/lib/constants";
import { buildMetadata, localBusinessJsonLd } from "@/lib/seo";
import { AeoBreadcrumbs, AeoFaqSection } from "@/components/seo/aeo-sections";

export const metadata: Metadata = buildMetadata({
  title: "Cosmetic Manufacturer in Faridabad, Delhi NCR | RAWMIN",
  description:
    "RAWMIN Skinology operates a private label & custom cosmetic manufacturing facility in Sector 31, Faridabad serving Delhi NCR, Haryana and pan-India brands.",
  path: "/cosmetic-manufacturer-faridabad",
  keywords: [
    "cosmetic manufacturer in Faridabad",
    "private label cosmetic manufacturer Delhi NCR",
    "skincare manufacturer Haryana",
    "contract cosmetic manufacturer Faridabad",
    "RAWMIN Skinology Faridabad",
  ],
});

const faridabadFaqs = [
  {
    question: "Where in Faridabad is RAWMIN Skinology located?",
    answer: `RAWMIN Skinology's facility is situated at ${SITE.address}, right along Mathura Road (NH-19) with convenient connectivity across Delhi NCR.`,
  },
  {
    question: "Can founders visit the Faridabad plant for sample reviews?",
    answer:
      "Yes. Brand founders, product developers, and quality teams can book prior appointments to review lab samples, packaging options, and manufacturing processes on-site.",
  },
  {
    question: "Which beauty and personal-care categories do you manufacture in Faridabad?",
    answer: `We formulate and manufacture across ${PRODUCT_CATEGORY_COUNT} catalog categories—Skin Care, Hair Care, Body Care, Lip Care, Bath & Shower, Men's Grooming, Baby Care, and Pet Care—plus custom R&D for Mother Care and Intimate Care.`,
  },
  {
    question: "Do you serve brands outside Faridabad and Delhi NCR?",
    answer:
      "Yes. While our manufacturing unit is in Faridabad (Haryana), we manufacture and dispatch for beauty brands across India as well as export buyers.",
  },
];

export default function FaridabadManufacturerPage() {
  return (
    <div className="w-full bg-[#FBF9F5] text-[#121614]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd("/cosmetic-manufacturer-faridabad")),
        }}
      />
      <AeoBreadcrumbs
        items={[
          { name: "Faridabad Facility", path: "/cosmetic-manufacturer-faridabad" },
        ]}
      />

      {/* Hero Section */}
      <section className="py-16 sm:py-24 border-b border-[#B2E8EB]/60 bg-gradient-to-b from-white to-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] text-xs font-mono uppercase tracking-wider text-[#136B75] font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#2CB6C4]" />
                <span>Sector-31, Faridabad • Delhi NCR</span>
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#144246] leading-[1.08]">
                Cosmetic Manufacturer in Faridabad, Delhi NCR
              </h1>
              <p className="text-base sm:text-lg text-[#2C5256] leading-relaxed">
                {POSITIONING_SENTENCE}
              </p>
              <p className="text-sm sm:text-base text-[#2C5256]/90 leading-relaxed">
                Strategically located on Mathura Road in Sector-31, Faridabad, our plant enables faster on-site formulation sampling, direct R&amp;D collaboration for Delhi NCR founders, and streamlined pan-India and export freight connectivity.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/contact#inquiry-section"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2CB6C4] hover:bg-[#239DAA] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-colors"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://maps.google.com/?q=Plot+No.+2,+Site+No.+2,+14/3,+Sector-31,+Mathura+Road,+Faridabad,+Haryana+121003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B2E8EB] hover:border-[#2CB6C4] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#144246] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#2CB6C4]" />
                  <span>Plant Directions</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#B2E8EB]">
                <Image
                  src={IMAGES.home.rawminFacility || "/images/home/rawmin-manufacturing-facility.png"}
                  alt="RAWMIN Skinology cosmetic manufacturing unit in Sector 31, Faridabad"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Advantages & NAP */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#B2E8EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#144246] tracking-tight">
              Why Delhi NCR Beauty Brands Partner With Our Faridabad Facility
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  title: "Direct Bench Sampling Reviews",
                  desc: "Save weeks on courier loops—meet our chemists in Faridabad to test viscosity, sensory glide, and fragrance in person.",
                },
                {
                  title: "Integrated Packaging Corridor",
                  desc: "Close proximity to North India packaging suppliers simplifies sourcing of bottles, tubes, droppers, and folding cartons.",
                },
                {
                  title: "GMP-Aligned Quality Systems",
                  desc: "Clean compounding areas operating under GMP-aligned quality systems and quality systems aligned to ISO 22716.",
                },
                {
                  title: "Pan-India & Export Dispatch",
                  desc: "Direct NH-19 highway access and ICD/air cargo proximity support nationwide D2C fulfillment and export shipments.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-6 rounded-2xl bg-[#F8FCFC] border border-[#B2E8EB] space-y-2"
                >
                  <h3 className="text-base font-bold text-[#144246] flex items-center gap-2">
                    <Factory className="w-4 h-4 text-[#2CB6C4] shrink-0" />
                    <span>{card.title}</span>
                  </h3>
                  <p className="text-sm text-[#2C5256] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-3xl bg-[#EDF8F9] border border-[#B2E8EB] space-y-4">
              <h2 className="text-xl font-bold text-[#144246]">Facility Address &amp; Desk</h2>
              <p className="text-sm text-[#2C5256] leading-relaxed">
                <strong>{SITE.legalName}</strong>
                <br />
                {SITE.address}
              </p>
              <div className="space-y-1.5 text-sm text-[#2C5256] pt-2 border-t border-[#B2E8EB]">
                <p>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${SITE.email}`} className="text-[#136B75] underline">
                    {SITE.email}
                  </a>
                </p>
                <p>
                  <strong>Phone / WhatsApp:</strong> {SITE.phone} / {SITE.secondaryPhone}
                </p>
                <p>
                  <strong>Hours:</strong> Monday–Saturday, 09:00–18:00 IST (visits by appointment)
                </p>
              </div>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/private-label"
                  className="text-xs font-semibold uppercase tracking-wider text-[#136B75] underline"
                >
                  Private Label Program →
                </Link>
                <Link
                  href="/custom-cosmetics"
                  className="text-xs font-semibold uppercase tracking-wider text-[#136B75] underline"
                >
                  Custom Formulation →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Snapshot */}
      <section className="py-16 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#144246] tracking-tight">
              Product Categories Manufactured in Faridabad
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#2C5256]">
              Explore all {PRODUCT_CATEGORY_COUNT} dedicated catalog lines ready for private label or custom development.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products/${cat.slug}`}
                className="p-5 rounded-2xl bg-white border border-[#B2E8EB] hover:border-[#2CB6C4] transition-colors space-y-1.5"
              >
                <h3 className="text-base font-bold text-[#144246] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0" />
                  <span>{cat.name}</span>
                </h3>
                <p className="text-xs text-[#2C5256] line-clamp-2">{cat.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AeoFaqSection
        heading="Faridabad Cosmetic Manufacturing: FAQs"
        faqs={faridabadFaqs}
      />
    </div>
  );
}
