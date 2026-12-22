import { MetadataRoute } from "next";

const BASE_URL = "https://digiroots.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/service", "/work", "/pricing", "/testimonial", "/blog", "/contact"];

  return [
    ...routes.map((route) => ({
      url: `${BASE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
  ];
}
