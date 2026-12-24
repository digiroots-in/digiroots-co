import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";

const LANDING = [
  "/digital-marketing-agency-kolhapur",
  "/website-development-kolhapur",
  "/social-media-marketing-kolhapur",
  "/digital-marketing-agency-pune",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/service", "/work", "/pricing", "/testimonial", "/blog", "/contact", "/case-study"];
  const work = (PORTFOLIO_PROJECTS ?? []).map((p: { slug: string }) => `/work/${p.slug}`);
  return [...routes, ...LANDING, ...work].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : LANDING.includes(route) ? 0.9 : 0.8,
  }));
}
