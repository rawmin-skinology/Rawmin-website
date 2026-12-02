import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/product-catalog";
import CategoryCard from "@/components/products/category-card";
import ProductsHeroBanner from "@/components/products/products-hero-banner";
import BreadcrumbNav from "@/components/products/breadcrumb-nav";
import { AeoFaqSection } from "@/components/seo/aeo-sections";
import { PRODUCT_CATEGORY_COUNT } from "@/lib/constants";
import { breadcrumbJsonLd, buildMetadata, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cosmetic & Personal Care Product Catalog | RAWMIN",
  description:
    "Browse 8 private label cosmetic formulation categories by RAWMIN Skinology: skin care, hair care, body care, lip care, men, baby and pet care.",
  path: "/products",
  keywords: [
    "Beauty product range",
    "Personal-care formulations",
    "Cosmetic contract manufacturer India",
    "Private label skincare formulations",
    "B2B cosmetic catalogue",
  ],
});

const catalogFaqs = [
  {
    question: "How many cosmetic categories does RAWMIN Skinology manufacture?",
    answer: `We offer ready and customizable private label and custom formulation lines across ${PRODUCT_CATEGORY_COUNT} dedicated catalog categories: Skin Care, Hair Care, Body Care, Lip Care, Bath & Shower, Men's Grooming, Baby Care, and Pet Care.`,
  },
  {
    question: "Does RAWMIN Skinology also support Mother Care and Intimate Care formulations?",
    answer:
      "Yes. Alongside our 8 main catalog categories, our R&D team can develop tailored Mother Care and Intimate Care cosmetic formulations on custom project briefs.",
  },
  {
    question: "What batch quantities can brands start with?",
    answer:
      "Pilot private label batches generally start around 1,000 units per SKU depending on packaging and formulation type, scaling smoothly to multi-ton commercial runs.",
  },
  {
    question: "Are custom actives, scents, and textures supported across categories?",
    answer:
      "Yes. Every category in our catalog can be launched as an adapted private label SKU or developed from scratch around your ingredient and texture targets.",
  },
];

export default function ProductsPage() {
  const catalogListSchema = itemListJsonLd({
    name: "RAWMIN Skinology Cosmetic & Personal-Care Categories",
    url: "/products",
    items: PRODUCT_CATEGORIES.map((cat) => ({
      name: cat.name,
      url: `/products/${cat.slug}`,
      description: cat.shortDescription,
    })),
  });

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ]);

  return (
    <div className="w-full bg-[#FBF9F5] min-h-screen text-[#121614]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* 01. Breadcrumb Navigation */}
      <div className="border-b border-[#B2E8EB]/40 bg-white/60 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={[{ label: "Products" }]} />
        </div>
      </div>

      {/* 02. Page Header / Hero Section */}
      <section className="py-16 sm:py-20 lg:py-24 border-b border-[#B2E8EB]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#144246] leading-[1.1]">
              Our Beauty &amp; Personal-Care Product Range
            </h1>
            <p className="text-base sm:text-lg text-[#2C5256] leading-relaxed font-normal pt-1">
              Explore our range of cosmetic and personal-care formulations. Choose from our existing product categories or work with our team to develop a formulation tailored to your brand.
            </p>
          </div>

          {/* Full Lineup Presentation Banner (Edge-to-edge authentic ratio fit) */}
          <ProductsHeroBanner
            src="/images/products/product-lineup.png"
            alt="RAWMIN Skinology beauty & personal-care formulation lineup catalogue"
          />
        </div>
      </section>

      {/* 03. Main Categories Grid */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#144246]">
              Explore By Category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#2C5256] max-w-2xl">
              Browse through our specialized formulation categories. Each category features proven base formulations, custom active infusions, and scalable batch compounding.
            </p>
          </div>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-reveal="stagger">
            {PRODUCT_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          {/* Specialized R&D Capabilities (Mother Care & Intimate Care sections) */}
          <div id="specialized-capabilities" className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div id="mother-care" className="p-6 sm:p-8 rounded-2xl bg-white border border-[#B2E8EB] shadow-2xs space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#136B75] font-semibold">
                Specialized Custom R&amp;D Capability
              </span>
              <h3 className="text-xl font-bold text-[#144246]">Mother Care Formulations</h3>
              <p className="text-sm text-[#2C5256] leading-relaxed">
                Mild botanical body oils, soothing stretch-mark creams, and gentle daily skin-comfort emulsions developed to project briefs for maternity and post-natal care brands.
              </p>
              <Link
                href="/custom-cosmetics"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#187580] hover:text-[#2CB6C4] pt-1"
              >
                <span>Enquire for Custom Formulation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div id="intimate-care" className="p-6 sm:p-8 rounded-2xl bg-white border border-[#B2E8EB] shadow-2xs space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#136B75] font-semibold">
                Specialized Custom R&amp;D Capability
              </span>
              <h3 className="text-xl font-bold text-[#144246]">Intimate Care Formulations</h3>
              <p className="text-sm text-[#2C5256] leading-relaxed">
                pH-balanced gentle daily washes, soothing botanical foams, and fragrance-free intimate hygiene formulations tailored to brand specifications.
              </p>
              <Link
                href="/custom-cosmetics"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#187580] hover:text-[#2CB6C4] pt-1"
              >
                <span>Enquire for Custom Formulation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 04. B2B Manufacturing Capabilities Banner */}
      <section className="py-16 bg-[#EDF8F9] border-y border-[#B2E8EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left">
            <div className="p-6 bg-white rounded-2xl border border-[#B2E8EB]/80 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#EDF8F9] text-[#144246] flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5 text-[#2CB6C4]" />
              </div>
              <h3 className="text-lg font-bold text-[#144246]">Regulatory &amp; Testing</h3>
              <p className="text-xs text-[#2C5256] leading-relaxed">
                Microbial checks, accelerated stability evaluation, COA, MSDS, and export documentation support.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-[#B2E8EB]/80 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#EDF8F9] text-[#144246] flex items-center justify-center font-bold">
                <Award className="w-5 h-5 text-[#2CB6C4]" />
              </div>
              <h3 className="text-lg font-bold text-[#144246]">Low MOQ to Commercial</h3>
              <p className="text-xs text-[#2C5256] leading-relaxed">
                Pilot production batches starting at 1,000 units for emerging beauty brands up to multi-ton automated commercial compounding.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-[#B2E8EB]/80 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#EDF8F9] text-[#144246] flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5 text-[#2CB6C4]" />
              </div>
              <h3 className="text-lg font-bold text-[#144246]">Custom Formulation</h3>
              <p className="text-xs text-[#2C5256] leading-relaxed">
                Work directly with our cosmetic chemists to benchmark textures, source hero active ingredients, and optimize skin-feel.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AeoFaqSection
        heading="Product Catalog &amp; Formulation FAQs"
        faqs={catalogFaqs}
      />

      {/* 05. Bottom Call to Action */}
      <section className="py-20 sm:py-24 bg-[#144246] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#2CB6C4] bg-[#2CB6C4]/15 border border-[#2CB6C4]/35 px-4 py-1.5 rounded-full inline-block">
            Start Your Product Line
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            Need a Custom Formulation for Your Brand?
          </h2>
          <p className="text-base sm:text-lg text-[#FBF9F5]/80 max-w-2xl mx-auto leading-relaxed font-normal">
            Our cosmetic scientists and cleanroom facility are ready to formulate, test, package, and manufacture your brand’s next breakthrough product.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact#inquiry-section"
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
    </div>
  );
}
