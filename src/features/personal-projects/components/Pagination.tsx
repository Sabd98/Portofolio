"use client";

import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";

type Props = { page: number; totalPages: number; onChange: (page: number) => void };

export const Pagination = ({ page, totalPages, onChange }: Props) => {
  const { t } = useLocale();
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label={t("personal:pagination")}
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 && (
        <Button
          variant="soft"
          size="icon"
          aria-label={t("personal:previousPage")}
          onClick={() => onChange(page - 1)}
        >
          <FiArrowLeft aria-hidden className="size-4" />
        </Button>
      )}
      {pages.map((number) => (
        <Button
          key={number}
          variant="toggle"
          size="icon"
          aria-current={number === page ? "page" : undefined}
          onClick={() => onChange(number)}
        >
          {number}
        </Button>
      ))}
      {page < totalPages && (
        <Button
          variant="soft"
          size="icon"
          aria-label={t("personal:nextPage")}
          onClick={() => onChange(page + 1)}
        >
          <FiArrowRight aria-hidden className="size-4" />
        </Button>
      )}
    </nav>
  );
};
