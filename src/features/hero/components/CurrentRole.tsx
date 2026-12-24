"use client";

import { timelineInfo } from "@/common/data/career";
import { useLocale } from "@/common/i18n/useLocale";

export const CurrentRole = () => {
  const { t } = useLocale();
  const [currentJob] = timelineInfo;

  if (!currentJob?.position) return null;
  return (
    <dl className="absolute right-5 bottom-5 left-5 w-fit rounded-card border bg-card px-5 py-3 text-sm lg:right-8 lg:bottom-8 lg:left-auto">
      <dt className="text-muted-foreground">{t("home:hero.currentRole")}</dt>
      <dd className="font-semibold">
        {currentJob.position}, {currentJob.company}
      </dd>
    </dl>
  );
};
