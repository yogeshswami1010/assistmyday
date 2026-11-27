import type { Metadata } from "next";
import InnerPages from "../components/InnerPages";
import PortfolioExperience from "../components/PortfolioExperience";
import { getPortfolioProjects } from "../../lib/content-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const metadata: Metadata = {
  title: "Web Design Portfolio — St. Catharines Work | Assist My Day",
  description: "See real websites & marketing results for St. Catharines & Niagara businesses. Browse our portfolio & imagine yours next. Call (905) 374-8878 today.",
};

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();
  return <InnerPages active="PORTFOLIO" page={{ path: "/portfolio", name: "Portfolio" }}><PortfolioExperience projects={projects} /></InnerPages>;
}