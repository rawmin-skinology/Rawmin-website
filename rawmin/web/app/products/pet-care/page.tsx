import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Sparkles,
  CheckCircle2,
  HeartPulse,
  Leaf,
  Layers,
  FlaskConical,
  Clock,
} from "lucide-react";
import BreadcrumbNav from "@/components/products/breadcrumb-nav";
import PetCareInteractiveView from "@/components/products/pet-care-interactive-view";
import { AeoFaqSection } from "@/components/seo/aeo-sections";
import { PET_CARE_SUBCATEGORIES, PET_CARE_CATEGORY_META } from "@/data/pet-care-data";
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
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#B2E8EB] aspect-[4/3] bg-[#F5F2EB] group">
                <Image
                  src="/images/products/categories/pet-care.jpg"
                  alt="RAWMIN Skinology luxury pet care cosmetic formulation manufacturing"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#144246]/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3.5 rounded-2xl border border-white/60 shadow-sm flex items-center justify-between text-xs text-[#144246]">
                  <span className="font-semibold">B2B Pet Care Formulations</span>
                  <span className="font-mono text-[#136B75]">29 Tested Bases</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Interactive Categories & Formulations Explorer */}
      <section id="categories" className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-14">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#136B75] bg-[#EDF8F9] border border-[#B2E8EB] px-3.5 py-1 rounded-full inline-block mb-3 font-mono">
              Manufacturing Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#144246] leading-tight">
              Explore Pet Care Categories
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#2C5256] max-w-2xl leading-relaxed font-normal">
              Browse through our 6 specialized pet-care cosmetic categories. Each category features proven base formulations, custom active infusions, and scalable batch compounding.
            </p>
          </div>

          {/* Interactive Client View with Category Cards, In-Page Expansion, & Filter Controls */}
          <PetCareInteractiveView />
        </div>
      </section>

      {/* 04. Pet Care Cosmetic Formulation Science */}
      <section className="py-16 sm:py-20 bg-[#EDF8F9] border-y border-[#B2E8EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#136B75] bg-white border border-[#B2E8EB] px-3.5 py-1 rounded-full inline-block mb-3 font-mono">
              Formulation Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#144246]">
              Why Pet Care Requires Dedicated Formulation Science
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#2C5256] leading-relaxed">
              Pet physiology differs fundamentally from human skin. At RAWMIN Skinology, we formulate pet products specifically for animal coat and skin requirements rather than repackaging human cosmetics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-7 bg-white rounded-3xl border border-[#B2E8EB] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#EDF8F9] text-[#144246] flex items-center justify-center font-bold">
                <HeartPulse className="w-6 h-6 text-[#2CB6C4]" />
              </div>
              <h3 className="text-lg font-bold text-[#144246]">Epidermal pH Buffering</h3>
              <p className="text-xs sm:text-sm text-[#2C5256] leading-relaxed font-normal">
                Human skin has an acidic pH of 5.5, while canine and feline epidermis requires pH 6.5–7.5. Human shampoos strip pet skin barriers, causing severe itching. Our formulations maintain precise animal-neutral pH.
              </p>
            </div>

            <div className="p-7 bg-white rounded-3xl border border-[#B2E8EB] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#EDF8F9] text-[#144246] flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6 text-[#2CB6C4]" />
              </div>
              <h3 className="text-lg font-bold text-[#144246]">100% Lick-Safe Toxicology</h3>
              <p className="text-xs sm:text-sm text-[#2C5256] leading-relaxed font-normal">
                Pets inevitably groom and ingest topical products. Our leave-on balms, mists, and cleansers utilize food-grade botanical waxes, safe edible emollients, and zero toxic essential oils.
              </p>
            </div>

            <div className="p-7 bg-white rounded-3xl border border-[#B2E8EB] shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#EDF8F9] text-[#144246] flex items-center justify-center font-bold">
                <FlaskConical className="w-6 h-6 text-[#2CB6C4]" />
              </div>
              <h3 className="text-lg font-bold text-[#144246]">Low MOQ to Multi-Ton Scaling</h3>
              <p className="text-xs sm:text-sm text-[#2C5256] leading-relaxed font-normal">
                We support ambitious pet-care founders from initial pilot batches (1,000 units) through to automated commercial compounding with complete COA, stability, and challenge testing.
              </p>
            </div>
          </div>
        </div>
      </section>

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
