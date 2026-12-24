"use client";

import { useState } from "react";
import { useLocale } from "@/common/i18n/useLocale";
import { parseTechstacks } from "@/common/lib/techstack";

type Props = {
  techstacks: string;
  /** How many to show before the "+N More" button. Omit to show all of them. */
  limit?: number;
};

export const TechStackList = ({ techstacks, limit }: Props) => {
  const { t } = useLocale();
  const [showAll, setShowAll] = useState(false);
  const stacks = parseTechstacks(techstacks);
  const hiddenCount = limit ? stacks.length - limit : 0;
  const visible = hiddenCount > 0 && !showAll ? stacks.slice(0, limit) : stacks;

  return (
    <ul className="flex flex-wrap gap-1.5">
      {visible.map((name) => (
        <li key={name} className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
          {name}
        </li>
      ))}
      {hiddenCount > 0 && (
        <li>
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((current) => !current)}
            className="relative rounded-full border border-input px-3 py-1 text-sm font-semibold transition-colors hover:bg-accent before:absolute before:inset-x-0 before:-inset-y-2"
          >
            {showAll ? t("common:ui.showLess") : `+${hiddenCount} ${t("common:ui.more")}`}
          </button>
        </li>
      )}
    </ul>
  );
};
