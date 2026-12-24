import { ProjectGridSkeleton } from "@/common/components/ProjectGridSkeleton";

export default function Loading() {
  return <ProjectGridSkeleton namespace="projects" cards={4} columns={2} pills={3} />;
}
