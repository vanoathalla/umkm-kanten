import type { MetadataRoute } from "next";
import { umkmData } from "@/data/umkm";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://umkm-desa-kanten-imogiri.vercel.app");

  // Static routes
  const staticRoutes = [
    "",
    "/tentang",
    "/kontak",
    "/peta-potensi",
    "/umkm",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const dynamicRoutes = umkmData.map((item) => ({
    url: `${baseUrl}/umkm/${item.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
