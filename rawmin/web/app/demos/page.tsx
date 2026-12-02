import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import DemosClient from "@/components/demos/demos-client";

export const metadata: Metadata = buildMetadata({
  title: "Interactive Component Demos | RAWMIN",
  description: "Internal interactive visual component previews for RAWMIN Skinology.",
  path: "/demos",
  noIndex: true,
});

export default function DemosPage() {
  return <DemosClient />;
}
