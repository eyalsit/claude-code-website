import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.rom-as.com", changeFrequency: "monthly", priority: 1 }];
}
