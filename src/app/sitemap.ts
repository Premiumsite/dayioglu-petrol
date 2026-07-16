import type { MetadataRoute } from "next";
import { brands } from "@/lib/content";
import { productCategories } from "@/lib/products";

const baseUrl = "https://dayioglupetrol.com.tr";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/urunler", priority: 1, changeFrequency: "weekly" as const },
    { path: "/karsilastirma", priority: 0.95, changeFrequency: "monthly" as const },
    { path: "/sektorler", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/hizmetler", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/kataloglar", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/kurumsal", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/iletisim", priority: 0.85, changeFrequency: "yearly" as const },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...brands.map((brand) => ({
      url: `${baseUrl}/markalar/${brand.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...brands.map((brand) => ({
      url: `${baseUrl}/urunler/${brand.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.95,
    })),
    ...productCategories.map((cat) => ({
      url: `${baseUrl}/urunler/${cat.brand}/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
