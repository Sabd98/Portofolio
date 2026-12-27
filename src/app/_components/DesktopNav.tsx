"use client";

import Link from "next/link";
import { useLocale } from "@/common/i18n/useLocale";
import { getAriaCurrent, navLinks } from "./navLinks";

type Props = { pathname: string; activeSectionId: string | null };

export const DesktopNav = ({ pathname, activeSectionId }: Props) => {
  const { t } = useLocale();

  return (
    <nav aria-label={t("common:nav.main")} className="mx-auto hidden xl:block">
      <ul className="flex items-center gap-1">
        {navLinks.map((link) => (
          <li key={link.key}>
            <Link
              href={link.href}
              aria-current={getAriaCurrent(link, pathname, activeSectionId)}
              className="grid h-11 place-items-center rounded-full px-3.25 text-compact whitespace-nowrap transition-colors *:col-start-1 *:row-start-1 hover:text-brand-ink aria-[current]:font-semibold aria-[current]:text-brand-ink"
            >
              <span>{t(`common:nav.${link.key}`)}</span>
              {/* Keeps the width of the bold text, so the row does not move when a link turns active. */}
              <span aria-hidden className="invisible font-semibold">
                {t(`common:nav.${link.key}`)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
