import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getAllInsights, getInsightBySlug } from "@/data/insights-drafts";
import { articleJsonLd, buildMetadata } from "@/lib/seo";
import { AeoBreadcrumbs } from "@/components/seo/aeo-sections";

interface InsightArticleProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllInsights().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: InsightArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return {
      title: "Article Not Found | RAWMIN Skinology",
      robots: { index: false, follow: true },
    };
  }

  return buildMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/insights/${article.slug}`,
    noIndex: article.draft,
  });
}

export default async function InsightArticlePage({ params }: InsightArticleProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const schema = articleJsonLd({
    title: article.title,
    description: article.seoDescription,
    url: `/insights/${article.slug}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
  });

  return (
    <div className="w-full bg-[#FBF9F5] min-h-screen text-[#121614]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AeoBreadcrumbs
        items={[
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ]}
      />

      <article className="py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-wider">
              <span className="px-3 py-1 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] text-[#136B75] font-semibold">
                {article.category}
              </span>
              <span className="text-[#2C5256]">{article.readTime}</span>
              {article.draft && (
                <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
                  Draft Preview • noindex
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-[#144246] tracking-tight leading-[1.12]">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-[#2C5256] leading-relaxed">
              {article.summary}
            </p>
          </header>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#EDF8F9] border border-[#B2E8EB] space-y-3">
            <h2 className="text-lg font-bold text-[#144246]">Key Takeaways</h2>
            <ul className="space-y-2 text-sm text-[#2C5256]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2CB6C4] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-bold text-[#144246]">{section.heading}</h2>
                {section.paragraphs.map((para) => (
                  <p key={para} className="text-base text-[#2C5256] leading-relaxed">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#B2E8EB] space-y-4">
            <h2 className="text-lg font-bold text-[#144246]">Related Capabilities &amp; Next Steps</h2>
            <div className="flex flex-wrap gap-3">
              {article.relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EDF8F9] border border-[#B2E8EB] text-xs font-semibold text-[#136B75] hover:border-[#2CB6C4] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
            <div className="pt-4 border-t border-[#B2E8EB]/60 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#2C5256]">
                Ready to discuss private label or custom cosmetic manufacturing with RAWMIN Skinology?
              </p>
              <Link
                href="/contact#inquiry-section"
                className="inline-flex items-center gap-2 rounded-full bg-[#2CB6C4] hover:bg-[#239DAA] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
