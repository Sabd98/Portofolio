"use client";

import { timelineInfo } from "@/common/data/career";
import { useLocale } from "@/common/i18n/useLocale";

export const CurrentRole = () => {
  const { t } = useLocale();
  const [currentJob] = timelineInfo;

  if (!currentJob?.position) return null;
  return (
    <dl>
      <dt className="text-compact text-muted-foreground">{t("home:hero.currentRole")}</dt>
      <dd className="text-[1.0625rem] leading-snug font-semibold">
        {currentJob.position}, {currentJob.company}
      </dd>
    </dl>
  );
};
