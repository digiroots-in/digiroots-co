import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";
import { BLOG_POSTS } from "@/data/blog";

const LANDING = [
  "/digital-marketing-agency-kolhapur",
  "/website-development-kolhapur",
  "/social-media-marketing-kolhapur",
  "/digital-marketing-agency-pune",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/service", "/work", "/pricing", "/testimonial", "/blog", "/contact", "/case-study"];
  const work = (PORTFOLIO_PROJECTS ?? []).map((p: { slug: string }) => `/work/${p.slug}`);
  const pages = [...routes, ...LANDING, ...work].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : LANDING.includes(route) ? 0.9 : 0.8,
  }));
  const posts = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.dateModified}T00:00:00+05:30`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...posts];
}
