import { projectData } from "@/common/data/personalProjects";
import { skillsData } from "@/common/data/skills";

// Strip spaces, dots, and case so "Next.JS" and "NextJS" match.
const key = (text: string) => text.toLowerCase().replace(/[\s.]/g, "");

export const filterProjectsBySkills = (selectedSkills: string[]) => {
  if (selectedSkills.length === 0) return projectData;
  const skillKeys = selectedSkills.map(key);
  return projectData.filter((project) => {
    const stack = key(project.techstacks);
    return skillKeys.some((skill) => stack.includes(skill));
  });
};

/** Only skills that at least one personal project uses. */
export const getVisibleSkills = () =>
  skillsData.filter((skill) =>
    projectData.some((project) => key(project.techstacks).includes(key(skill.title))),
  );
