import type { MetadataRoute } from "next";
import { MATERIALS, PRODUCTS, SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/about-us", "/services", "/solutions", "/portfolio", "/contact-us"].map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const products = PRODUCTS.map((p) => ({
    url: `${SITE.url}/property/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  const materials = MATERIALS.map((m) => ({
    url: `${SITE.url}/status/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...pages, ...products, ...materials];
}
