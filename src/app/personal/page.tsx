import type { Metadata } from "next";
import { PersonalProjectsSection } from "@/features/personal-projects";

export const metadata: Metadata = {
  title: "Personal Projects | Sabda's Portfolio",
  description: "Personal projects by Sabda Avicenna, filterable by technology.",
};

export default function PersonalPage() {
  return <PersonalProjectsSection />;
}
