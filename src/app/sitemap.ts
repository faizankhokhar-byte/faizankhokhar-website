import type { MetadataRoute } from "next";
import {
  insightsPublished,
  siteConfig,
  siteLastUpdated,
} from "@/lib/site-config";
import { services } from "@/data/services";
import { caseStudies } from "@/data/portfolio";
import { getPublishedInsights } from "@/data/insights";

// Re-check every hour so scheduled articles join the sitemap on their date.
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  // A real content date, not the build time: Google ignores lastmod dates
  // that change on every deploy.
  const lastModified = new Date(`${siteLastUpdated}T00:00:00Z`);

  const staticRoutes = [
    "/",
    "/about/",
    "/services/",
    "/portfolio/",
    "/experience/",
    ...(insightsPublished ? ["/insights/"] : []),
    "/contact/",
    "/privacy-policy/",
    "/terms/",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "/" ? 1.0 : route === "/services/" ? 0.9 : 0.7,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const portfolioRoutes = caseStudies.map((study) => ({
    url: `${baseUrl}/portfolio/${study.slug}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const insightRoutes = (insightsPublished ? getPublishedInsights() : []).map((article) => ({
    url: `${baseUrl}/insights/${article.slug}/`,
    lastModified: new Date(`${article.updatedAt ?? article.publishedAt}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...portfolioRoutes,
    ...insightRoutes,
  ];
}
