import type { IconType } from "react-icons";
import {
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaHtml5,
  FaJenkins,
  FaLaravel,
  FaLinux,
  FaNodeJs,
  FaPhp,
  FaReact,
  FaVuejs,
} from "react-icons/fa";
import { FaGolang } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiClaude,
  SiExpress,
  SiGin,
  SiJavascript,
  SiJquery,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { Skill } from "@/common/data/skills";

type SkillIcon = { icon: IconType; className: string };

// The letters in these two logos are holes, so the fill behind them sets the letter colour.
// It is slightly smaller than the icon, so it never shows at the edges.
const LETTER_FILL = "bg-size-[92%_92%] bg-center bg-no-repeat";

/**
 * Font Awesome first. Simple Icons covers logos that Font Awesome does not have, and JavaScript,
 * whose square logo needs the full box for its letter fill. Remix Icon has the OpenAI logo.
 * The hex values are logo colours, not theme colours, so they stay here instead of in `globals.css`.
 */
export const skillIcons: Record<Skill["title"], SkillIcon> = {
  HTML: { icon: FaHtml5, className: "text-[#E34F26]" },
  CSS: { icon: FaCss3Alt, className: "text-[#1572B6]" },
  JavaScript: {
    icon: SiJavascript,
    className: `text-[#F7DF1E] bg-linear-to-r from-black to-black ${LETTER_FILL}`,
  },
  TypeScript: {
    icon: SiTypescript,
    className: `text-[#3178C6] bg-linear-to-r from-white to-white ${LETTER_FILL}`,
  },
  React: { icon: FaReact, className: "text-[#087EA4] dark:text-[#61DAFB]" },
  "Node.js": { icon: FaNodeJs, className: "text-[#5FA04E]" },
  "Next.js": { icon: SiNextdotjs, className: "text-foreground" },
  "Express.js": { icon: SiExpress, className: "text-foreground" },
  jQuery: { icon: SiJquery, className: "text-[#0769AD] dark:text-[#0A93F5]" },
  Git: { icon: FaGitAlt, className: "text-[#F05032]" },
  Tailwind: { icon: SiTailwindcss, className: "text-[#06B6D4]" },
  Vue: { icon: FaVuejs, className: "text-[#4FC08D]" },
  MySQL: { icon: SiMysql, className: "text-[#4479A1] dark:text-[#6F9FC3]" },
  PostgreSQL: { icon: SiPostgresql, className: "text-[#4169E1]" },
  Golang: { icon: FaGolang, className: "text-[#00ADD8]" },
  Docker: { icon: FaDocker, className: "text-[#2496ED]" },
  PHP: { icon: FaPhp, className: "text-[#777BB4]" },
  Laravel: { icon: FaLaravel, className: "text-[#FF2D20]" },
  NestJS: { icon: SiNestjs, className: "text-[#E0234E]" },
  Linux: { icon: FaLinux, className: "text-foreground" },
  Gin: { icon: SiGin, className: "text-[#008ECF]" },
  "CI/CD": { icon: FaJenkins, className: "text-[#D24939]" },
  ChatGPT: { icon: RiOpenaiFill, className: "text-foreground" },
  Claude: { icon: SiClaude, className: "text-[#D97757]" },
};
