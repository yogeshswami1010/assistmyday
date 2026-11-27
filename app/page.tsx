import type { Metadata } from "next";
import { PageStructuredData } from "./components/StructuredData";
import HomeExperience from "./components/HomeExperience";
import { getPortfolioProjects, getServices } from "../lib/content-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const metadata: Metadata = {
  title: "Web Design & SEO in St. Catharines | Assist My Day",
  description: "Web design & SEO in St. Catharines. Fast websites, Google Ads & local SEO that turn searches into calls. Call (905) 374-8878 for a free audit.",
};

export default async function HomePage() {
  const [services, portfolio] = await Promise.all([getServices(), getPortfolioProjects()]);
  return <><PageStructuredData path="/" name="Web Design & SEO in St. Catharines | Assist My Day" /><HomeExperience services={services} portfolio={portfolio} /></>;
}
