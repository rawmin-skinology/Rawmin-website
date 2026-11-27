import type { Metadata } from "next";
import { SITE } from "./constants";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/images/home-01-hero.jpg",
  noIndex = false,
}: PageSeo): Metadata {
  const url = `${SITE.url}${path}`;
  const fullTitle = path === "/" ? title : `${title} | ${SITE.name}`;

  const metadata: Metadata = {
    title: fullTitle,
    description,
    keywords: keywords.length ? keywords.join(", ") : undefined,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: SITE.name,
      title: fullTitle,
      description,
      images: [{ url: `${SITE.url}${ogImage}`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE.url}${ogImage}`],
    },
  };

  const gsc = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  if (gsc) {
    metadata.verification = {
      google: gsc,
    };
  }

  return metadata;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: SITE.legalName,
    alternateName: [...SITE.brandAliases],
    url: SITE.url,
    logo: `${SITE.url}${SITE.logoSrc}`,
    image: `${SITE.url}/images/home-01-hero.jpg`,
    description: "Premier B2B cosmetic, private label, and custom product development manufacturer in India with Korean formulation R&D. ISO 22716 & GMP accredited plant.",
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address,
      addressLocality: "Faridabad",
      addressRegion: "Haryana",
      postalCode: "121003",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "28.4089",
      longitude: "77.3178",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "GMP (Good Manufacturing Practices) Certification",
        url: SITE.driveLinks.gmpCert,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "ISO 9001:2015 Quality Management System",
        url: SITE.driveLinks.isoCert,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "ISO 22716:2007 Cosmetics Good Manufacturing Practices",
        url: SITE.driveLinks.iso22716Cert,
      },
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

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: [...SITE.brandAliases],
    url: SITE.url,
  };
}

export function serviceJsonLd(service: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${SITE.url}${service.url}`,
    serviceType: service.serviceType,
    provider: {
      "@type": "Organization",
      name: SITE.legalName,
      url: SITE.url,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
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
