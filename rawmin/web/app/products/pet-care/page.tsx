import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import BreadcrumbNav from "@/components/products/breadcrumb-nav";
import PetCareInteractiveView from "@/components/products/pet-care-interactive-view";
import { AeoFaqSection } from "@/components/seo/aeo-sections";
import { PET_CARE_SUBCATEGORIES } from "@/data/pet-care-data";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Private Label Pet Care Manufacturer India | RAWMIN",
  description:
    "Private label and custom pet care formulation manufacturing in India: pet shampoos, conditioners, paw balms, grooming sprays and pet hygiene wipes.",
  path: "/products/pet-care",
  keywords: [
    "Pet Care products manufacturer",
    "Private label pet care India",
    "Custom pet shampoo formulation",
    "Pet grooming products contract manufacturer",
    "Pet skin care manufacturer",
    "Pet paw care balm manufacturer",
    "Pet hygiene wipes manufacturer",
  ],
});

const petCareFaqs = [
  {
    question: "What pet care products does RAWMIN Skinology manufacture?",
    answer:
      "We manufacture 6 dedicated pet care categories including pet shampoos, conditioners, skin and coat care sprays, grooming essentials, lick-safe paw care balms, and hygiene wipes.",
  },
  {
    question: "Why do pet shampoos require specialized pH buffering?",
    answer:
      "Human skin averages around pH 5.5, whereas dog and cat skin needs pH 6.5–7.5. Our formulations are buffered for pet skin compatibility.",
  },
  {
    question: "Are RAWMIN Skinology's pet paw balms safe if licked?",
    answer:
      "Yes. Our pet paw care balms use gentle, lick-conscious waxes, botanical butters, and mild emollients suited for routine pet care.",
  },
  {
    question: "What is the pilot batch MOQ for private label pet care products?",
    answer:
      "Pilot private label batches generally start at 1,000 units per SKU, scaling smoothly to multi-ton commercial runs.",
  },
];

export default function PetCareCategoryPage() {
  const categoryJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Private Label Pet Care Manufacturing | RAWMIN Skinology",
    description:
      "Private label and custom pet care formulation manufacturing in India: pet shampoos, conditioners, paw balms, grooming sprays and pet hygiene wipes.",
    url: "https://rawminskinology.com/products/pet-care",
    provider: {
      "@type": "Organization",
      name: "RAWMIN SKINOLOGY PRIVATE LIMITED",
      url: "https://rawminskinology.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No. 2, Site No. 2, 14/3, Sector-31, Mathura Road",
        addressLocality: "Faridabad",
        addressRegion: "Haryana",
        postalCode: "121003",
        addressCountry: "IN",
      },
    },
    hasPart: PET_CARE_SUBCATEGORIES.map((cat) => ({
      "@type": "ProductModel",
      name: cat.name,
      description: cat.shortDescription,
      url: `https://rawminskinology.com/products/pet-care#${cat.slug}`,
    })),
  };

  const petBreadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Pet Care", path: "/products/pet-care" },
  ]);

  return (
    <div className="w-full bg-[#FBF9F5] min-h-screen text-[#121614] font-helvetica">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(petBreadcrumb) }}
      />

      {/* 01. Breadcrumb Navigation */}
      <div className="border-b border-[#B2E8EB]/40 bg-white/60 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav
            items={[
              { label: "Products", href: "/products" },
              { label: "Pet Care" },
            ]}
          />
        </div>
      </div>

      {/* 02. Editorial Page Header / Hero Section */}
      <section className="py-14 sm:py-20 lg:py-24 border-b border-[#B2E8EB]/50 bg-gradient-to-b from-white via-white/80 to-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] text-[#136B75] text-xs font-mono uppercase tracking-widest font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#2CB6C4]" />
                <span>Private Label &amp; Custom Formulation</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#144246] leading-[1.08]">
                Pet Care
              </h1>

              <p className="text-base sm:text-lg text-[#2C5256] leading-relaxed font-normal max-w-2xl">
                RAWMIN Skinology develops and manufactures specialized pet-care formulations for brands seeking reliable, quality-focused private-label and custom manufacturing solutions.
              </p>

              {/* Manufacturing Standard Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#144246]">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                  <span>Physiological pet pH (6.5–7.5) buffered</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#144246]">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                  <span>100% Tear-free &amp; lick-safe standards</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#144246]">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                  <span>Sulfate-free, biodegradable glucosides</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#144246]">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                  <span>GMP-aligned &amp; ISO 22716 quality systems</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?category=Pet%20Care&req=Private%20Label%20Pet%20Care%20Manufacturing#inquiry-section"
                  data-open-inquiry
                  className="inline-flex items-center gap-2 bg-[#144246] hover:bg-[#1B575D] text-white px-8 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Discuss Your Pet Care Line</span>
                  <ArrowRight className="w-4 h-4 text-[#2CB6C4]" />
                </Link>
                <a
                  href="#categories"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#EDF8F9] text-[#144246] border border-[#B2E8EB] px-8 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-300"
                >
                  <span>Explore 6 Categories</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image Showcase */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#B2E8EB] aspect-[2/1] bg-[#F5F2EB] group">
                <Image
                  src="/images/products/pet-care/hero section image for pet care.png"
                  alt="RAWMIN Skinology private label pet care formulation range including bathing shampoos, coat grooming, paw balm, and skincare bottles"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#144246]/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-white/60 shadow-sm flex items-center justify-between text-xs text-[#144246]">
                  <span className="font-semibold">B2B Pet Care Formulations</span>
                  <span className="font-mono text-[#136B75]">
                    {PET_CARE_SUBCATEGORIES.reduce((total, cat) => total + cat.products.length, 0)} Tested Bases
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 & 04. Interactive Categories Explorer & Formulation Standards */}
      <PetCareInteractiveView />

      {/* 05. Bottom B2B Call to Action */}
      <section className="py-20 sm:py-24 bg-[#144246] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#2CB6C4] bg-[#2CB6C4]/15 border border-[#2CB6C4]/35 px-4 py-1.5 rounded-full inline-block font-mono">
            Partner With RAWMIN
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            Ready to Launch Your Premium Pet Care Line?
          </h2>
          <p className="text-base sm:text-lg text-[#FBF9F5]/80 max-w-2xl mx-auto leading-relaxed font-normal">
            Our cosmetic scientists and cleanroom facility are ready to formulate, test, package, and manufacture your brand’s next pet care breakthrough.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?category=Pet%20Care&req=New%20Pet%20Care%20Line#inquiry-section"
              data-open-inquiry
              className="inline-flex items-center gap-2 bg-[#2CB6C4] hover:bg-[#239DAA] text-[#144246] px-8 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Discuss Your Formulation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/custom-cosmetics"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all duration-300"
            >
              <span>Our Formulation Process</span>
            </Link>
          </div>
        </div>
      </section>

      <AeoFaqSection
        heading="Pet Care Manufacturing: FAQs"
        faqs={petCareFaqs}
      />
    </div>
  );
}
