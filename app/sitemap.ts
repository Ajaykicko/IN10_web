import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { destinations } from "@/data/destinations";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticPages = [
    "",
    "/destinations",
    "/programs",
    "/why-in10",
    "/student-journey",
    "/career-development",
    "/colleges",
    "/about-us",
    "/contact",
    "/apply-now",
    "/faq",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return [
    ...staticPages.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...destinations.map((d) => ({
      url: `${base}/destinations/${d.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
