import { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

const PRODUCTION_URL = "https://rawminskinology.com";
const DISALLOWED = ["/admin/", "/api/", "/demos"];

export default function robots(): MetadataRoute.Robots {
  if (process.env.STAGING_NOINDEX === "true") {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/images/", "/certificates/"],
        disallow: DISALLOWED,
      },
      { userAgent: "Googlebot", allow: "/", disallow: DISALLOWED },
      { userAgent: "Bingbot", allow: "/", disallow: DISALLOWED },
      { userAgent: "GPTBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "ChatGPT-User", allow: "/", disallow: DISALLOWED },
      { userAgent: "ClaudeBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "Claude-SearchBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "PerplexityBot", allow: "/", disallow: DISALLOWED },
      { userAgent: "Google-Extended", allow: "/", disallow: DISALLOWED },
      { userAgent: "Applebot-Extended", allow: "/", disallow: DISALLOWED },
    ],
    sitemap: `${PRODUCTION_URL}/sitemap.xml`,
    host: PRODUCTION_URL,
  };
}
