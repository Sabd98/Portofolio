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
      className="flex h-full min-h-11 items-center gap-2.75 rounded-field border bg-card px-4 py-2 text-sm transition-colors hover:border-input max-[389px]:gap-1.5 max-[389px]:px-2.5 md:min-h-15 md:rounded-2xl md:text-compact dark:bg-background"
    >
      <Icon aria-hidden className={cn("size-6 shrink-0", className)} />
      <span className="font-semibold">{skill.title}</span>
      <span className="sr-only">({t("common:ui.newTab")})</span>
    </a>
  );
};
