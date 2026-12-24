import { ProjectGridSkeleton } from "@/common/components/ProjectGridSkeleton";

export default function Loading() {
  return <ProjectGridSkeleton namespace="personal" cards={9} columns={3} pills={18} hasRange />;
}
