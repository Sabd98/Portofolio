import type { SkillCategory } from "@/common/types/content";

type SkillEntry = {
  id: number;
  source: string;
  title: string;
  category: SkillCategory;
};

export const skillsData = [
  {
    id: 1,
    source: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    title: "HTML",
    category: "frontend",
  },
  {
    id: 2,
    source: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    title: "CSS",
    category: "frontend",
  },
  {
    id: 3,
    source: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    title: "JavaScript",
    category: "language",
  },
  {
    id: 4,
    source: "https://www.typescriptlang.org/",
    title: "TypeScript",
    category: "language",
  },
  {
    id: 5,
    source: "https://react.dev/",
    title: "React",
    category: "frontend",
  },
  {
    id: 6,
    source: "https://nodejs.org/en",
    title: "Node.js",
    category: "backend",
  },
  {
    id: 7,
    source: "https://nextjs.org/",
    title: "Next.js",
    category: "frontend",
  },
  {
    id: 8,
    source: "https://expressjs.com/",
    title: "Express.js",
    category: "backend",
  },
  {
    id: 9,
    source: "https://jquery.com/",
    title: "jQuery",
    category: "frontend",
  },
  {
    id: 10,
    source: "https://git-scm.com/",
    title: "Git",
    category: "other",
  },
  {
    id: 11,
    source: "https://tailwindcss.com/",
    title: "Tailwind",
    category: "frontend",
  },
  {
    id: 12,
    source: "https://vuejs.org/",
    title: "Vue",
    category: "frontend",
  },
  {
    id: 13,
    source: "https://www.mysql.com/",
    title: "MySQL",
    category: "other",
  },
  {
    id: 14,
    source: "https://www.postgresql.org/",
    title: "PostgreSQL",
    category: "other",
  },
  {
    id: 15,
    source: "https://golang.org/",
    title: "Golang",
    category: "language",
  },
  {
    id: 16,
    source: "https://www.docker.com/",
    title: "Docker",
    category: "other",
  },
  {
    id: 17,
    source: "https://www.php.net/",
    title: "PHP",
    category: "language",
  },
  {
    id: 18,
    source: "https://laravel.com/",
    title: "Laravel",
    category: "backend",
  },
  {
    id: 19,
    source: "https://nestjs.com/",
    title: "NestJS",
    category: "backend",
  },
  {
    id: 20,
    source: "https://www.linux.org/",
    title: "Linux",
    category: "other",
  },
  {
    id: 21,
    source: "https://gin-gonic.com/",
    title: "Gin",
    category: "backend",
  },
  {
    id: 22,
    source: "https://www.jenkins.io/",
    title: "CI/CD",
    category: "other",
  },
  {
    id: 23,
    source: "https://chatgpt.com/",
    title: "ChatGPT",
    category: "other",
  },
  {
    id: 24,
    source: "https://claude.ai/",
    title: "Claude",
    category: "other",
  },
] as const satisfies readonly SkillEntry[];

export type Skill = (typeof skillsData)[number];
