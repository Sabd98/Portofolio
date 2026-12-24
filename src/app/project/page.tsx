import type { Metadata } from "next";
import { FeaturedProjectsSection } from "@/features/projects";

export const metadata: Metadata = {
  title: "Featured Projects | Sabda's Portfolio",
  description: "Company projects by Sabda Avicenna, with details and tech stack.",
};

export default function ProjectPage() {
  return <FeaturedProjectsSection />;
}
