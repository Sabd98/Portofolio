"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Container } from "@/common/components/Container";
import { SectionHeading } from "@/common/components/SectionHeading";
import { useLocale } from "@/common/i18n/useLocale";
import { Button, ButtonIcon } from "@/common/ui/button";

export const NotFoundMessage = () => {
  const { t } = useLocale();

  return (
    <Container className="min-h-svh pt-32 pb-16 md:pt-40 md:pb-24">
      <SectionHeading
        as="h1"
        title={t("common:notFound.heading.title")}
        accent={t("common:notFound.heading.accent")}
      />
      <p className="mt-4 text-lead text-muted-foreground">{t("common:notFound.body")}</p>
      <Button asChild className="mt-8">
        <Link href="/">
          {t("common:notFound.backHome")}
          <ButtonIcon>
            <FaArrowRight />
          </ButtonIcon>
        </Link>
      </Button>
    </Container>
  );
};
