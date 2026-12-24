import { mainProjectData } from "@/common/data/featuredProjects";

const yearsOf = (year: string) => year.split("-").map((part) => part.trim());

/** Unique project years, newest first. Ranges such as "2025-2026" count for both years. */
export const projectYears = Array.from(new Set(mainProjectData.flatMap((p) => yearsOf(p.year))))
  .filter((year) => /^\d{4}$/.test(year))
  .sort()
  .reverse();

export const filterProjectsByYear = (year: string) =>
  year === "all" ? mainProjectData : mainProjectData.filter((p) => yearsOf(p.year).includes(year));
