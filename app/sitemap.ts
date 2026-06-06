import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://virendervikramsingh.com";
  const routes = ["", "/about", "/experience", "/impact", "/projects", "/case-studies", "/analytics-lab", "/blog", "/resume", "/contact"];
  return routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : .8 }));
}
