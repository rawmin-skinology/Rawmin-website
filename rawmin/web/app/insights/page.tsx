import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getAllInsights } from "@/data/insights-drafts";
import { buildMetadata } from "@/lib/seo";
import { AeoBreadcrumbs } from "@/components/seo/aeo-sections";

export const metadata: Metadata = buildMetadata({
  title: "Cosmetic Manufacturing Insights (Draft Hub) | RAWMIN",
  description:
    "Editorial draft guides from RAWMIN Skinology covering private label skincare, custom formulation, cosmetic packaging, stability QA and export readiness.",
  path: "/insights",
  noIndex: true,
});

export default function InsightsHubPage() {
  const articles = getAllInsights();

  return (
    <div className="w-full bg-[#FBF9F5] min-h-screen text-[#121614]">
      <AeoBreadcrumbs items={[{ name: "Insights", path: "/insights" }]} />

      <section className="py-16 sm:py-20 border-b border-[#B2E8EB] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] text-xs font-mono uppercase tracking-wider text-[#136B75] font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-[#2CB6C4]" />
            <span>Insights Hub • Draft Review Mode (noindex)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#144246] tracking-tight">
            Cosmetic Formulation &amp; Brand Launch Insights
          </h1>
          <p className="text-base text-[#2C5256] max-w-3xl leading-relaxed">
            Starter knowledge resources for beauty founders and procurement teams. Articles marked as drafts remain <code className="px-1.5 py-0.5 rounded bg-[#EDF8F9] text-xs">noindex</code> and excluded from the XML sitemap until approved in <code className="px-1.5 py-0.5 rounded bg-[#EDF8F9] text-xs">data/insights-drafts.ts</code>.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group bg-white rounded-2xl p-6 border border-[#B2E8EB] hover:border-[#2CB6C4] shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider">
                  <span className="text-[#136B75] font-semibold">{article.category}</span>
                  {article.draft && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
                      Draft • noindex
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-[#144246] group-hover:text-[#2CB6C4] transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-[#2C5256] line-clamp-3 leading-relaxed">
                  {article.summary}
                </p>
              </div>
              <div className="pt-3 border-t border-[#B2E8EB]/50 flex items-center justify-between text-xs font-semibold text-[#187580]">
                <span>{article.readTime}</span>
                <span className="inline-flex items-center gap-1">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
