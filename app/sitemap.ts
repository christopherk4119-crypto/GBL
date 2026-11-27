import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { siteUrl } from "@/lib/site";

// Every indexable page, canonical URLs only. Add new pages here in the same commit that creates them
// (service pages are picked up automatically from lib/services.ts).
// lastModified must be the date the page's content really changed, never the build/request time,
// or Google learns to ignore it. Bump the date here (or `updated` in lib/services.ts) when you edit a page.
const STATIC_PAGES: { path: string; updated: string; priority: number }[] = [
  { path: "", updated: "2026-11-27", priority: 1 },
  { path: "/commercial", updated: "2026-11-04", priority: 0.8 },
  { path: "/service-areas", updated: "2026-11-04", priority: 0.6 },
  { path: "/about", updated: "2026-11-04", priority: 0.5 },
  { path: "/faq", updated: "2026-11-27", priority: 0.6 },
  { path: "/gallery", updated: "2026-10-23", priority: 0.5 },
];
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_PAGES.map((p) => ({
      url: `${siteUrl}${p.path}`,
      lastModified: new Date(`${p.updated}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
    ...SERVICES.map((s) => ({
      url: `${siteUrl}/${s.slug}`,
      lastModified: new Date(`${s.updated}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: s.parent ? 0.7 : 0.8,
    })),
  ];
}
