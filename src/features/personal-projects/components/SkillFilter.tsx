"use client";

import { useState } from "react";
import { FilterPills } from "@/common/components/FilterPills";
import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";
import { getVisibleSkills } from "../utils/filterBySkill";

const ALL = "all";
const MOBILE_LIMIT = 6;
// Hides unselected pills from the 7th on (MOBILE_LIMIT + 1). CSS only, so server and browser
// render the same HTML.
const COLLAPSED = "max-md:[&>[aria-pressed=false]:nth-child(n+7)]:hidden";

const skills = getVisibleSkills().map(({ title }) => title);

type Props = {
  selected: string[];
  onToggle: (skill: string) => void;
  onClear: () => void;
};

export const SkillFilter = ({ selected, onToggle, onClear }: Props) => {
  const { t } = useLocale();
  const [expanded, setExpanded] = useState(false);

  const options = [
    { value: ALL, label: t("personal:all") },
    ...skills.map((skill) => ({ value: skill, label: skill })),
  ];
  const hiddenCount = options
    .slice(MOBILE_LIMIT)
    .filter(({ value }) => !selected.includes(value)).length;

  return (
    <FilterPills
      label={t("personal:filterLabel")}
      options={options}
      selected={selected.length > 0 ? selected : [ALL]}
      onToggle={(value) => (value === ALL ? onClear() : onToggle(value))}
      className={expanded ? "mt-6" : `mt-6 ${COLLAPSED}`}
    >
      {hiddenCount > 0 && (
        <Button
          variant="outline"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="md:hidden"
        >
          {expanded ? t("common:ui.showLess") : `+${hiddenCount} ${t("common:ui.more")}`}
        </Button>
      )}
    </FilterPills>
  );
};
