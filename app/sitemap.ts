import type { MetadataRoute } from "next";
import { getBlogArticles } from "../lib/content-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = "https://assistmyday.com";
  const pages = [
    "/", "/services", "/services/websites-ecommerce", "/services/performance-marketing",
    "/services/seo", "/services/google-meta-ads", "/services/brand-content-social", "/services/custom-software-development",
    "/portfolio", "/blog", "/contact", "/privacy-policy", "/terms-and-conditions",
  ];
  const articles = await getBlogArticles();
  return [
    ...pages.map(path => ({
      url: origin + path,
      // Content revision dates, rather than the time a crawler requests the feed.
      lastModified: ["/services/seo", "/services/google-meta-ads", "/services/performance-marketing", "/services"].includes(path) ? "2026-12-09" : ["/privacy-policy", "/terms-and-conditions"].includes(path) ? "2026-10-29" : "2026-11-27",
    })),
    ...articles.map(article => {
      const modified = new Date(article.updatedAt || article.date);
      return {
        url: `${origin}/blog/${encodeURIComponent(article.slug)}`,
        ...(!Number.isNaN(modified.getTime()) && modified.getTime() <= Date.now()
          ? { lastModified: modified.toISOString() } : {}),
      };
    }),
  ];
}
