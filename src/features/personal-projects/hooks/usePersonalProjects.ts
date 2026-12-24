import { useState } from "react";
import { filterProjectsBySkills } from "../utils/filterBySkill";

const PAGE_SIZE = 9;

/** Skill filter and pagination. Every filter change goes back to page 1. */
export const usePersonalProjects = () => {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const projects = filterProjectsBySkills(selectedSkills);
  const offset = (page - 1) * PAGE_SIZE;
  const visibleProjects = projects.slice(offset, offset + PAGE_SIZE);

  const updateSkills = (skills: string[]) => {
    setSelectedSkills(skills);
    setPage(1);
  };

  const toggleSkill = (skill: string) =>
    updateSkills(
      selectedSkills.includes(skill)
        ? selectedSkills.filter((item) => item !== skill)
        : [...selectedSkills, skill],
    );

  return {
    selectedSkills,
    toggleSkill,
    clearSkills: () => updateSkills([]),
    visibleProjects,
    start: offset + 1,
    end: offset + visibleProjects.length,
    total: projects.length,
    page,
    totalPages: Math.ceil(projects.length / PAGE_SIZE),
    setPage,
  };
};
