import type { Metadata } from "next";
import InnerPages from "../components/InnerPages";
import ServicesExperience from "../components/ServicesExperience";
import { getServices } from "../../lib/content-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const metadata: Metadata = {
  title: "Services | Assistmyday",
  description: "Web design, SEO, Google Ads, branding & software in St. Catharines & Niagara. One local team, clear pricing, real results. Call (905) 374-8878 today.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return <InnerPages active="SERVICES" page={{ path: "/services", name: "Services" }}><ServicesExperience services={services} /></InnerPages>;
}