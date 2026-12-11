import type { MetadataRoute } from "next";
import { insightsPublished, siteConfig } from "@/lib/site-config";
import { services } from "@/data/services";
import { caseStudies } from "@/data/portfolio";
import { insightDrafts } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const lastModified = new Date();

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

  const insightRoutes = (insightsPublished ? insightDrafts : []).map((article) => ({
    url: `${baseUrl}/insights/${article.slug}/`,
    lastModified,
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
