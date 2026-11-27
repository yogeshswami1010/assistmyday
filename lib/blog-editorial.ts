import guide from "../data/web-design-checklist.json";
import type { BlogArticle } from "./content-types";
import { webDesignGuideSlug } from "./blog-redirects";

const titles: Record<string, string> = {
  "website-redesign-vs-new-website-what-niagara-falls-businesses-should-choose": "Website Redesign vs New Website: Costs & How to Choose in Niagara",
  "website-and-app-development-in-st-catharines-vs-niagara-falls-what-s-better-for-your-business": "Web Design in St. Catharines vs Niagara Falls: Which Is Right for You?",
  "local-vs-outsourced-choosing-the-best-website-designing-company-in-niagara-falls-region": "Local vs Outsourced Web Design in Niagara: Pros, Cons & Costs",
};

export const revisedBlogSlugs = [...Object.keys(titles), webDesignGuideSlug];

export function applyBlogEditorialUpdate(article: BlogArticle): BlogArticle {
  if (article.slug === webDesignGuideSlug) {
    return {
      ...article, ...guide, contentHtml: "", date: "NOV 27, 2026", readTime: "12 MIN READ",
      sections: guide.sections.map((section, index) => index === 0
        ? { ...section, paragraphs: [guide.intro, ...section.paragraphs] }
        : section),
    };
  }
  if (!titles[article.slug]) return article;
  let contentHtml = article.contentHtml?.replaceAll("our Toronto-based team", "our St. Catharines-based team") || "";
  if (article.slug === "website-and-app-development-in-st-catharines-vs-niagara-falls-what-s-better-for-your-business" &&
      !contentHtml.includes("<h2>Compare costs and timelines by scope</h2>")) {
    const planning = '<h2>Compare costs and timelines by scope</h2><p>Compare proposals using the same page count, content requirements, booking or payment features, integrations and support responsibilities. Location alone does not establish a project price. Ask for an itemised quote in Canadian dollars, with taxes, hosting, maintenance and third-party fees explained.</p><p>Agree milestones for discovery, content, design approval, development, testing and launch. Your delivery schedule depends on the scope, access to existing systems and how quickly content and feedback are supplied. Confirm who handles local meetings, ongoing support and urgent issues for your St. Catharines or Niagara Falls business.</p>';
    const workSection = /<h[2-6]\b[^>]*>\s*(?:<[^>]+>)*Work With Assistmyday/i;
    const sectionIndex = contentHtml.search(workSection);
    contentHtml = sectionIndex >= 0 ? contentHtml.slice(0, sectionIndex) + planning + contentHtml.slice(sectionIndex) : contentHtml + planning;
  }
  return {
    ...article, title: titles[article.slug], contentHtml,
    excerpt: article.excerpt.replaceAll("our Toronto-based team", "our St. Catharines-based team"),
    intro: article.intro.replaceAll("our Toronto-based team", "our St. Catharines-based team"),
  };
}
