import { ProjectGridSkeleton } from "@/common/components/ProjectGridSkeleton";

export default function Loading() {
  return <ProjectGridSkeleton namespace="projects" cards={4} pills={3} />;
}
