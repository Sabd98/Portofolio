"use client";

import { FaMoon, FaSun } from "react-icons/fa";
import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";
import { useTheme } from "../_providers/ThemeContext";

const icon = "absolute size-4.5 transition-[rotate,opacity] duration-250";

export const ThemeToggle = () => {
  const { t } = useLocale();
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={t("common:nav.toggleTheme")}
      aria-pressed={theme === "dark"}
      className="relative size-[44px]"
    >
      <FaMoon aria-hidden className={`${icon} dark:rotate-90 dark:opacity-0`} />
      <FaSun aria-hidden className={`${icon} -rotate-90 opacity-0 dark:rotate-0 dark:opacity-100`} />
    </Button>
  );
};
