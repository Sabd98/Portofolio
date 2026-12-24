"use client";

import { useLocale } from "@/common/i18n/useLocale";

export const SkipLink = () => {
  const { t } = useLocale();
  return (
    <a
      href="#content"
      className="fixed top-4 left-4 z-70 -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
    >
      {t("common:nav.skip")}
    </a>
  );
};
