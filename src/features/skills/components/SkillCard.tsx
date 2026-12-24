import type { Skill } from "@/common/data/skills";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { skillIcons } from "../utils/skillIcons";

export const SkillCard = ({ skill }: { skill: Skill }) => {
  const { t } = useLocale();
  const { icon: Icon, className } = skillIcons[skill.title];

  return (
    <a
      href={skill.source}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full min-h-14 items-center gap-3 rounded-card border bg-card px-4 py-3 transition-colors hover:border-input hover:bg-accent max-[389px]:gap-1.5 max-[389px]:px-2.5 max-[389px]:text-sm"
    >
      <Icon aria-hidden className={cn("size-6 shrink-0", className)} />
      <span className="font-semibold">{skill.title}</span>
      <span className="sr-only">({t("common:ui.newTab")})</span>
    </a>
  );
};
