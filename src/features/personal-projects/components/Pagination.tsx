"use client";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";

type Props = { page: number; totalPages: number; onChange: (page: number) => void };

export const Pagination = ({ page, totalPages, onChange }: Props) => {
  const { t } = useLocale();
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label={t("personal:pagination")}
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      <Button
        variant="outline"
        size="icon"
        aria-label={t("personal:previousPage")}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        <FaChevronLeft aria-hidden />
      </Button>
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
      <Button
        variant="outline"
        size="icon"
        aria-label={t("personal:nextPage")}
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        <FaChevronRight aria-hidden />
      </Button>
    </nav>
  );
};
