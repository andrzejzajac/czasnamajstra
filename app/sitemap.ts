import type { MetadataRoute } from "next";
import { ARTICLES } from "./lib/blog";
import { HOME_SERVICES } from "./lib/services";

const SITE_URL = "https://czasnamajstra.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/czym-sie-zajmujemy", "/gdzie-pracujemy", "/zostaw-numer", ...HOME_SERVICES.map((s) => `/${s.slug}`), "/blog", ...ARTICLES.map((a) => `/blog/${a.slug}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
