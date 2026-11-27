import type { Metadata } from "next";
import InnerPages from "../../components/InnerPages";
import CustomSoftwareExperience from "../../components/CustomSoftwareExperience";

export const metadata: Metadata = {
  title: "Custom Software Development in St. Catharines | Assist My Day",
  description: "Custom software, portals & automations in St. Catharines built around your workflow. Save time & scale faster. Call (905) 374-8878 for a free consultation.",
};

// This page contains interactive client-side sections and should not be
// statically prerendered during the production build. Keeping it dynamic also
// avoids Next.js attempting to evaluate client macros in the prerender worker.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default function CustomSoftwareDevelopmentPage() {
  return <InnerPages active="SERVICES" page={{ path: "/services/custom-software-development", name: "Custom Software Development in St. Catharines", parent: { path: "/services", name: "Services" } }}><CustomSoftwareExperience /></InnerPages>;
}
