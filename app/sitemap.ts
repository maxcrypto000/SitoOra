import type { MetadataRoute } from "next";
import { NICHES_DATA, SERVICES_DATA } from "@/lib/seo-data";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30T00:00:00.000Z");

  const corePages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/servizi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/realizzazione-siti-web-roma`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/come-funziona`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/chi-siamo`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contatti`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/termini`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = Object.keys(SERVICES_DATA).map(
    (slug) => ({
      url: `${SITE_URL}/servizi/${slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const nichePages: MetadataRoute.Sitemap = Object.keys(NICHES_DATA).map(
    (slug) => ({
      url: `${SITE_URL}/settori/${slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [...corePages, ...servicePages, ...nichePages];
}
