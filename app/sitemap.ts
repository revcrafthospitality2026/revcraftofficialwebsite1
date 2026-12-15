import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site.mjs";
import { pages } from "@/lib/pages";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.keys(pages), "/solutions"].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}
