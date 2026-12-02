import { MetadataRoute } from "next";
import { PRODUCT_CATEGORIES, PRODUCTS_LIST } from "@/data/product-catalog";
import { getPublishedInsights } from "@/data/insights-drafts";

const PRODUCTION_URL = "https://rawminskinology.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/private-label", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/custom-cosmetics", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/cosmetic-manufacturer-faridabad", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/contract-cosmetic-manufacturing", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/packaging", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/services/export-support", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/products", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/process", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/quality", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
  ];

  const categoryRoutes = PRODUCT_CATEGORIES.map((cat) => ({
    path: `/products/${cat.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const productRoutes = PRODUCTS_LIST.map((prod) => ({
    path: `/products/${prod.categorySlug}/${prod.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const insightRoutes = getPublishedInsights().map((article) => ({
    path: `/insights/${article.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const uniqueRoutes = Array.from(
    new Map(
      [...staticRoutes, ...categoryRoutes, ...productRoutes, ...insightRoutes].map((route) => [
        route.path,
        route,
      ])
    ).values()
  );

  const lastModified = new Date();

  return uniqueRoutes.map((r) => ({
    url: `${PRODUCTION_URL}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
