import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/db";
import { siteConfig } from "@/config/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.business.domain || "https://www.ashainfinityglobal.com";
  const lastModified = new Date("2026-12-26T00:00:00.000Z");

  const productUrls: MetadataRoute.Sitemap = getProducts().map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/logistics`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...productUrls,
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
