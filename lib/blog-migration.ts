import { blogRedirects } from "./blog-redirects";

// Historical article paths retained for direct, one-hop redirects.
export const legacyBlogSlugs = [
  "cost-breakdown-of-website-and-app-development-in-st-catharines",
  "how-to-choose-the-right-company-for-website-and-app-development-in-st-catharines",
  "web-vs-mobile-apps-what-st-catharines-businesses-should-choose",
  "how-website-and-app-development-is-transforming-small-businesses-in-st-catharines",
  "why-every-business-in-st-catharines-needs-a-website-and-mobile-app-in-2026",
  "why-every-business-in-st-catharines-needs-a-website-and-mobile-app-in-2026-2",
  "the-complete-guide-to-website-and-app-development-in-st-catharines-for-local-businesses",
  "website-design-digital-marketing-the-perfect-growth-strategy-for-st-catharines-businesses",
  "top-features-that-make-the-best-web-design-websites-in-niagara-falls-region-stand-out",
  "how-a-digital-marketing-company-in-st-catharines-can-help-you-get-more-local-leads",
  "why-hiring-a-website-design-and-development-company-in-st-catharines-is-a-smart-investment-for-local-businesses",
  "top-graphic-design-trends-for-st-catharines-businesses-in-2025",
  "top-graphic-design-trends-for-st-catharines-businesses-in-2025-2",
  "the-role-of-creative-design-in-digital-marketing-success-in-st-catharines",
  "why-partnering-with-a-graphics-design-agency-in-st-catharines-strengthens-your-brand-identity",
  "facebook-vs-google-ads-which-works-better-for-businesses-in-st-catharines",
  "boost-your-local-reach-with-an-online-advertisement-company-in-st-catharines",
  "choosing-the-right-online-advertisement-company-in-st-catharines-what-to-look-for",
  "why-every-local-brand-needs-a-social-media-management-agency-in-st-catharines",
  "how-a-social-media-management-agency-in-st-catharines-can-help-local-businesses-grow-online",
  "case-study-roundup-best-performing-websites-designed-in-the-niagara-falls-region",
  "digital-marketing-vs-traditional-advertising-why-st-catharines-businesses-are-making-the-shift",
  "from-st-catharines-to-niagara-falls-web-design-trends-every-business-should-know-in-2025",
  "local-seo-secrets-how-a-website-design-and-development-company-in-st-catharines-can-boost-your-rankings",
  "10-best-web-design-websites-in-the-niagara-falls-region-for-inspiration",
  "top-reasons-your-business-needs-a-digital-marketing-company-in-st-catharines",
  "choosing-the-right-website-design-and-development-company-in-st-catharines-a-complete-guide",
  "ecommerce-and-beyond-how-assistmyday-builds-the-best-web-design-websites-in-niagara-falls-region-for-every-industry",
  "best-web-design-websites-in-niagara-falls-region-2025-trends-powered-by-assistmyday",
  "how-local-businesses-in-niagara-falls-are-winning-online-with-assistmydays-web-design-services",
  "what-makes-a-great-website",
  "what-makes-a-great-website-2",
  "from-outdated-to-outstanding-how-assistmyday-builds-the-best-web-design-websites-in-niagara-falls-region",
  "looking-for-the-best-web-design-websites-in-niagara-falls-region",
  "how-assistmyday-is-redefining-the-standards-for-best-web-design-websites-in-niagara-falls-region",
  "he-future-of-web-design-digital-marketing-in-st-catharines",
  "e-commerce-web-design-in-niagara-building-a-store-that-converts",
  "how-a-digital-marketing-company-in-st-catharines-can-skyrocket-your-online-presence",
  "st-catharines-vs-niagara-falls-web-design-trends-for-local-businesses",
  "the-best-web-design-websites-in-the-niagara-falls-region-what-makes-them-stand-out",
  "top-digital-marketing-strategies-for-st-catharines-businesses-in-2025",
  "how-a-digital-marketing-company-in-st-catharines-can-boost-your-online-presence",
  "why-your-business-needs-a-professional-website-design-development-company-in-st-catharines",
  "how-a-digital-marketing-company-in-st-catharines-can-improve-your-seo-social-media-strategy",
  "website-and-app-development-in-st-catharines-costs-benefits-and-roi",
  "why-local-businesses-in-st-catharines-need-a-software-development-company",
  "how-to-find-the-best-digital-marketing-company-in-st-catharines-for-your-business",
  "website-and-app-development-trends-in-st-catharines-for-2025",
  "custom-software-solutions-in-st-catharines-a-game-changer-for-local-businesses",
  "top-features-every-best-web-design-website-should-have",
  "exploring-the-new-features-of-wordpress-websites-in-2024-2",
  "how-to-keep-your-wordpress-website-updated-with-new-trends",
  "wordpress-website-security-tips-to-keep-your-site-safe",
  "how-to-choose-the-best-website-design-agency-for-your-business",
  "the-essentials-of-building-a-wordpress-development-website",
  "why-choose-a-wordpress-website-for-your-business-in-2024",
  "top-10-wordpress-plugins-every-website-needs-in-2024",
  "the-future-of-wordpress-development-websites-what-to-expect-in-2025-and-beyond",
  "the-role-of-wordpress-in-driving-new-website-development-trends",
  "the-rise-of-no-code-and-low-code-development-platforms",
  "sustainability-in-web-development-designing-eco-friendly-websites",
  "how-to-migrate-your-existing-website-to-wordpress",
  "how-augmented-reality-ar-and-virtual-reality-vr-are-revolutionizing-websites",
  "emerging-web-design-trends-for-2024-whats-hot-right-now",
  "new-trends-in-website-development-what-2024-has-in-store",
  "how-website-development-boosts-your-digital-marketing-strategy",
  "how-to-choose-the-right-digital-marketing-agency-in-canada",
  "creating-a-strong-digital-presence-with-website-and-app-development",
  "how-a-social-media-management-agency-can-help-boost-your-business-in-2024",
  "how-digital-marketing-services-drive-prompt-branding-and-boost-your-online-promotion-business",
  "how-website-and-app-development-is-revolutionizing-business-a-guide-to-choosing-the-right-website-design-agencies",
  "how-graphic-design-impacts-your-brand-identity",
  "the-role-of-social-media-in-your-digital-marketing-strategy",
  "how-virtual-assistants-can-help-small-businesses-save-time-and-money"
];

const legacyPaths = new Map(legacyBlogSlugs.map(slug => [`/${slug}`, `/blog/${slug}`]));
const servicePath = "/services/websites-ecommerce";
const websiteArticles = new Set([
  "how-to-choose-the-best-website-designing-company-in-niagara-falls",
  "cost-breakdown-of-website-and-app-development-in-st-catharines",
  "how-to-choose-the-right-company-for-website-and-app-development-in-st-catharines",
  "the-best-web-design-websites-in-the-niagara-falls-region-what-makes-them-stand-out",
]);

export function migratedHref(href: string): string {
  // Only rewrite this site's links, preserving query strings and fragments.
  if (!href.startsWith("/") && !/^https?:\/\//i.test(href)) return href;
  try {
    const url = new URL(href, "https://assistmyday.com");
    if (!["assistmyday.com", "www.assistmyday.com"].includes(url.hostname)) return href;
    const path = url.pathname.replace(/\/$/, "");
    const blogSlug = path.startsWith("/blog/") ? path.slice(6) : path.slice(1);
    const destination = (path === "/category/web-design" ? "/blog" : undefined)
      || blogRedirects[blogSlug]
      || legacyPaths.get(path)
      || (["/service/web-development", "/service/website-development-company-in-stcatharines"].includes(path) ? servicePath : undefined);
    return destination ? destination + url.search + url.hash : href;
  } catch { return href; }
}

export function migrateBlogHtml(html: string, slug?: string): string {
  const updated = html.replace(/(<a\b[^>]*\bhref\s*=\s*)(["'])(.*?)\2/gi,
    (_match, prefix, quote, href) => prefix + quote + migratedHref(href) + quote);
  if (!slug || !websiteArticles.has(slug) || /href=["'](?:https?:\/\/(?:www\.)?assistmyday\.com)?\/services\/websites-ecommerce\/?(?:[?#][^"']*)?["']/i.test(updated)) return updated;
  const link = '<p>Explore our <a href="/services/websites-ecommerce">website design and development services</a> for business websites, e-commerce stores and landing pages in St. Catharines and Niagara.</p>';
  // Keep the recommendation beside the article's discussion of our services.
  const paragraphs = [...updated.matchAll(/<p\b[^>]*>[\s\S]*?<\/p>/gi)];
  const relevant = paragraphs.find(match => /assist\s*my\s*day/i.test(match[0].replace(/<[^>]*>/g, "")) && /web|design|develop|digital/i.test(match[0]));
  if (!relevant) return updated + link;
  const end = relevant.index! + relevant[0].length;
  return updated.slice(0, end) + link + updated.slice(end);
}
