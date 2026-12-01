import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/home-construction", "/residential-concrete", "/disaster-recovery", "/contact"];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: "2026-12-01",
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
