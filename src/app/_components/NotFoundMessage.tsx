"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { PageHeader } from "@/common/components/PageHeader";
import { useLocale } from "@/common/i18n/useLocale";
import { Button, ButtonIcon } from "@/common/ui/button";

export const NotFoundMessage = () => {
  const { t } = useLocale();

  return (
    <PageHeader
      title={t("common:notFound.heading.title")}
      accent={t("common:notFound.heading.accent")}
      ghost="404"
      className="min-h-[80svh]"
    >
      <p className="text-lead text-muted-foreground">{t("common:notFound.body")}</p>
      <Button asChild className="mt-7.5">
        <Link href="/">
          {t("common:notFound.backHome")}
          <ButtonIcon>
            <FiArrowRight />
          </ButtonIcon>
        </Link>
      </Button>
    </PageHeader>
  );
};
