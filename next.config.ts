import type { NextConfig } from "next";
import { legacyBlogSlugs } from "./lib/blog-migration";
import { blogRedirects } from "./lib/blog-redirects";

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      ...["/finance-banking", "/real-estate", "/medical-professionals"].flatMap(path =>
        [path, path + "/"].map(source => ({
          source,
          destination: path === "/medical-professionals" ? "/services" : "/services/websites-ecommerce",
          statusCode: 301 as const,
        })),
      ),
      { source: "/service/web-development/", destination: "/services/websites-ecommerce", statusCode: 301 },
      ...Object.entries(blogRedirects).flatMap(([slug, destination]) =>
        [`/blog/${slug}`, `/blog/${slug}/`, `/${slug}`, `/${slug}/`].map(source => ({
          source, destination, statusCode: 301 as const,
        })),
      ),
      { source: "/category/web-design", destination: "/blog", statusCode: 301 },
      { source: "/category/web-design/", destination: "/blog", statusCode: 301 },
      ...legacyBlogSlugs.filter(slug => !blogRedirects[slug]).flatMap(slug => [
        { source: `/${slug}/`, destination: `/blog/${slug}`, statusCode: 301 as const },
        { source: `/${slug}`, destination: `/blog/${slug}`, statusCode: 301 as const },
      ]),
      {
        source: "/portfolio_1/",
        destination: "/portfolio",
        statusCode: 301,
      },
      {
        source: "/service/web-development",
        destination: "/services/websites-ecommerce",
        statusCode: 301,
      },
      {
        source: "/contact-us/",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/service/website-development-company-in-stcatharines/",
        destination: "/services/websites-ecommerce",
        permanent: true,
      },
      {
        source: "/service/digital-marketng-company-in-stcatharines/",
        destination: "/services/performance-marketing",
        permanent: true,
      },
      {
        source: "/service/graphics-designing-company-in-stcatharines/",
        destination: "/services/brand-content-social",
        permanent: true,
      },
      {
        source: "/service/social-media-marketing-company-in-stcatharines/",
        destination: "/services/brand-content-social",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
