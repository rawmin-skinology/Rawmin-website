import React from "react";
import Link from "next/link";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface AeoFaqItem {
  question: string;
  answer: string;
}

export function AeoBreadcrumbs({ items }: { items: BreadcrumbEntry[] }) {
  const fullItems = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(fullItems)) }}
      />
      <nav aria-label="Breadcrumb" className="border-b border-[#B2E8EB]/50 bg-white/75 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#2C5256]">
            {fullItems.map((item, idx) => {
              const isLast = idx === fullItems.length - 1;
              return (
                <li key={item.path} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#136B75]/60" />}
                  {isLast ? (
                    <span aria-current="page" className="font-semibold text-[#144246]">
                      {item.name}
                    </span>
                  ) : (
                    <Link href={item.path} className="hover:text-[#2CB6C4] transition-colors">
                      {item.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}

export function AeoComparisonTable({
  heading = "Private Label vs. Custom Formulation: Which Fits Your Brand?",
}: {
  heading?: string;
}) {
  const rows = [
    {
      factor: "Starting Point",
      privateLabel: "Select from RAWMIN's tested portfolio formulations across 8 categories.",
      customFormulation: "Built from scratch around your brief, benchmark textures, and actives.",
    },
    {
      factor: "Customization Level",
      privateLabel: "Adapt fragrance, colour, viscosity, or selected hero botanical actives.",
      customFormulation: "Full control over active percentages, emulsion architecture, and skin feel.",
    },
    {
      factor: "Speed to Market",
      privateLabel: "Faster onboarding via pre-screened base formulas and sample evaluation.",
      customFormulation: "Includes bench R&D iterations, stability checks, and pilot validation.",
    },
    {
      factor: "Packaging & Branding",
      privateLabel: "Custom containers, closures, labels, and cartons branded to your label.",
      customFormulation: "Dedicated packaging compatibility testing paired with bespoke labeling.",
    },
    {
      factor: "Best Suited For",
      privateLabel: "New D2C beauty startups, salons, and brands expanding SKUs quickly.",
      customFormulation: "Established brands seeking proprietary formulas and differentiated IP.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-[#B2E8EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#144246] tracking-tight">
            {heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#2C5256] leading-relaxed">
            Compare our two core manufacturing models to choose the right path for your launch stage and budget.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#B2E8EB] shadow-2xs">
          <table className="w-full text-left border-collapse bg-white text-sm">
            <thead>
              <tr className="bg-[#EDF8F9] border-b border-[#B2E8EB] text-[#144246]">
                <th className="py-4 px-5 font-bold w-1/4">Comparison Factor</th>
                <th className="py-4 px-5 font-bold w-[37.5%]">
                  <Link href="/private-label" className="hover:text-[#2CB6C4] underline underline-offset-4">
                    Private Label Manufacturing
                  </Link>
                </th>
                <th className="py-4 px-5 font-bold w-[37.5%]">
                  <Link href="/custom-cosmetics" className="hover:text-[#2CB6C4] underline underline-offset-4">
                    Custom Cosmetic Formulation
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#B2E8EB]/60 text-[#2C5256]">
              {rows.map((row) => (
                <tr key={row.factor} className="hover:bg-[#F8FCFC]">
                  <td className="py-4 px-5 font-semibold text-[#144246]">{row.factor}</td>
                  <td className="py-4 px-5 leading-relaxed">{row.privateLabel}</td>
                  <td className="py-4 px-5 leading-relaxed">{row.customFormulation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function AeoFaqSection({
  heading = "Frequently Asked Questions",
  subtitle = "Direct answers for cosmetic founders, procurement teams, and export buyers.",
  faqs,
}: {
  heading?: string;
  subtitle?: string;
  faqs: AeoFaqItem[];
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <section className="py-16 sm:py-20 bg-[#EDF8F9] border-t border-[#B2E8EB]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#144246] tracking-tight">
              {heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#2C5256]">{subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-white rounded-2xl p-6 border border-[#B2E8EB] shadow-2xs space-y-2.5"
              >
                <h3 className="text-base font-bold text-[#144246] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-1" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-sm text-[#2C5256] leading-relaxed pl-6">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
