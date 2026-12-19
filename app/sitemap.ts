import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { portfolio } from "@/content/portfolio";
import { getPosts } from "@/lib/content";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "", "/services", "/start", "/audit", "/packages", "/network", "/network/manufacturers", "/network/suppliers",
    "/network/packaging", "/network/couriers", "/network/brands", "/network/join", "/portfolio", "/about", "/team",
    "/careers", "/insights", "/contact", "/privacy", "/terms", "/refund-policy",
  ];
  const now = new Date();
  return [
    ...staticRoutes.map((r) => ({ url: `${siteUrl}${r}`, lastModified: now, priority: r === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, lastModified: now, priority: 0.6 })),
    ...portfolio.map((p) => ({ url: `${siteUrl}/portfolio/${p.slug}`, lastModified: now, priority: 0.5 })),
    ...getPosts().map((p) => ({ url: `${siteUrl}/insights/${p.slug}`, lastModified: p.date ? new Date(p.date) : now, priority: 0.5 })),
  ];
}
