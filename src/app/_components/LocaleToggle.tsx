"use client";

import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";

export const LocaleToggle = () => {
  const { t, locale, toggleLocale } = useLocale();
  const code = locale.toUpperCase();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-[44px]"
      onClick={toggleLocale}
      aria-label={`${code}, ${t("common:nav.switchLocale")}`}
    >
      {code}
    </Button>
  );
};
