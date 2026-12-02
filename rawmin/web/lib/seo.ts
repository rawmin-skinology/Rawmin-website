import type { Metadata } from "next";
import { POSITIONING_SENTENCE, SITE } from "./constants";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
};

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/+$/, "");
}

function resolveBrandTitle(rawTitle: string, path: string): string {
  const trimmed = rawTitle.trim();
  if (path === "/" || /rawmin/i.test(trimmed)) {
    return trimmed;
  }
  const withFull = `${trimmed} | RAWMIN Skinology`;
  if (withFull.length <= 60) {
    return withFull;
  }
  return `${trimmed} | RAWMIN`;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/images/home-01-hero.jpg",
  noIndex = false,
}: PageSeo): Metadata {
  const normalizedPath = normalizePath(path);
  const baseUrl = SITE.url.replace(/\/+$/, "");
  const url = `${baseUrl}${normalizedPath === "/" ? "/" : normalizedPath}`;
  const fullTitle = resolveBrandTitle(title, normalizedPath);
  const fullOgImage = ogImage.startsWith("http") ? ogImage : `${baseUrl}${ogImage}`;

  const metadata: Metadata = {
    title: {
      absolute: fullTitle,
    },
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: fullOgImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [fullOgImage],
    },
  };

  if (noIndex) {
    metadata.robots = {
      index: false,
      follow: true,
    };
  }

  return metadata;
}

export function organizationJsonLd() {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName,
    alternateName: [...SITE.brandAliases],
    url: baseUrl,
    logo: `${baseUrl}${SITE.logoSrc}`,
    image: `${baseUrl}/images/home-01-hero.jpg`,
    description: POSITIONING_SENTENCE,
    email: SITE.email,
    telephone: SITE.phone,
    foundingDate: "2023",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 2, Site No. 2, 14/3, Sector-31, Mathura Road",
      addressLocality: "Faridabad",
      addressRegion: "Haryana",
      postalCode: "121003",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Private Label Cosmetic Manufacturing",
      "Custom Cosmetic Formulation",
      "Contract Cosmetic Manufacturing",
      "Skincare Manufacturing",
      "Hair Care Manufacturing",
      "Bath and Body Care Manufacturing",
      "Men's Grooming Manufacturing",
      "Baby Care Formulation",
      "Pet Care Grooming Manufacturing",
      "Cosmetic Packaging and Export Support",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.phone,
        contactType: "sales & business inquiries",
        areaServed: ["IN", "AE", "US", "GB"],
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: SITE.additionalPhone,
        contactType: "customer service & plant desk",
        areaServed: ["IN"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
  };
}

export function localBusinessJsonLd(path = "/") {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  const normalizedPath = normalizePath(path);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${baseUrl}${normalizedPath === "/" ? "/" : normalizedPath}`,
    image: `${baseUrl}/images/home-01-hero.jpg`,
    logo: `${baseUrl}${SITE.logoSrc}`,
    description: POSITIONING_SENTENCE,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 2, Site No. 2, 14/3, Sector-31, Mathura Road",
      addressLocality: "Faridabad",
      addressRegion: "Haryana",
      postalCode: "121003",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Faridabad" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "State", name: "Haryana" },
      { "@type": "Country", name: "India" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: [...SITE.brandAliases],
    url: SITE.url.replace(/\/+$/, ""),
  };
}

export function serviceJsonLd(service: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaServed?: string[];
}) {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${baseUrl}${normalizePath(service.url)}`,
    serviceType: service.serviceType,
    provider: {
      "@type": "Organization",
      name: SITE.legalName,
      url: baseUrl,
    },
    areaServed: (service.areaServed ?? ["India"]).map((area) => ({
      "@type": area === "India" ? "Country" : "Place",
      name: area,
    })),
  };
}

export function itemListJsonLd(list: {
  name: string;
  url: string;
  items: { name: string; url: string; description?: string }[];
}) {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: list.name,
    url: `${baseUrl}${normalizePath(list.url)}`,
    numberOfItems: list.items.length,
    itemListElement: list.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url.startsWith("http") ? item.url : `${baseUrl}${normalizePath(item.url)}`,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  const fullUrl = `${baseUrl}${normalizePath(article.url)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: fullUrl,
    url: fullUrl,
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    image: article.image
      ? article.image.startsWith("http")
        ? article.image
        : `${baseUrl}${article.image}`
      : `${baseUrl}/images/home-01-hero.jpg`,
    author: {
      "@type": "Organization",
      name: SITE.name,
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.legalName,
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}${SITE.logoSrc}`,
      },
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${normalizePath(item.path)}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
