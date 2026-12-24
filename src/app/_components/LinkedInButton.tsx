"use client";

import { FaLinkedin } from "react-icons/fa";
import { BaseInfo } from "@/common/data/profile";
import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";

export const LinkedInButton = ({ className }: { className?: string }) => {
  const { t } = useLocale();

  return (
    <Button asChild variant="outline" className={className}>
      <a href={BaseInfo.linkedin} target="_blank" rel="noopener noreferrer">
        <FaLinkedin aria-hidden className="size-4.5" />
        {t("common:nav.linkedin")}
        <span className="sr-only">({t("common:ui.newTab")})</span>
      </a>
    </Button>
  );
};
