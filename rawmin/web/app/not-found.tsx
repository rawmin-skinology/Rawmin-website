import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | RAWMIN Skinology",
  description: "The requested page could not be found on RAWMIN Skinology.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="w-full min-h-[70vh] flex items-center justify-center bg-[#FBF9F5] px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-2xl mx-auto text-center space-y-6 rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-sm">
        <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-[#2CB6C4]">
          404 — Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-[#121614] tracking-tight">
          We could not find that page.
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          The link may have moved or been mistyped. Explore our private label and custom cosmetic manufacturing pages below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[#121614] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-stone-800 transition-colors"
          >
            Homepage
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#121614] hover:border-[#2CB6C4] transition-colors"
          >
            Product Catalog
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#121614] hover:border-[#2CB6C4] transition-colors"
          >
            Services
          </Link>
          <Link
            href="/private-label"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#121614] hover:border-[#2CB6C4] transition-colors"
          >
            Private Label
          </Link>
          <Link
            href="/custom-cosmetics"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#121614] hover:border-[#2CB6C4] transition-colors"
          >
            Custom Formulation
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#121614] hover:border-[#2CB6C4] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
