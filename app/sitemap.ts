import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aysky-technologies.vercel.app";
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
  ];
}
