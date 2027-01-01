import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

const routes = [
  { path: "", priority: 1 },
  { path: "/before-you-sign", priority: 0.9 },
  { path: "/free-renewal-checklist", priority: 0.85 },
  { path: "/saas-contract-review", priority: 0.8 },
  { path: "/vendor-contract-renewal-review", priority: 0.8 },
  { path: "/how-it-works", priority: 0.8 },
  { path: "/pricing", priority: 0.9 },
  { path: "/sample-report", priority: 0.8 },
  { path: "/about", priority: 0.6 },
  { path: "/faq", priority: 0.7 },
  { path: "/request-audit", priority: 0.9 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
