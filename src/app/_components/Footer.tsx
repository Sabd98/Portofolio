"use client";

import Link from "next/link";
import { Container } from "@/common/components/Container";
import { BaseInfo } from "@/common/data/profile";
import { useLocale } from "@/common/i18n/useLocale";
import { navLinks } from "./navLinks";

export const Footer = ({ year }: { year: number }) => {
  const { t } = useLocale();

  return (
    <footer className="mt-16 border-t py-8">
      <Container className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label={t("common:footer.nav")}>
          <ul className="flex flex-wrap gap-x-6">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t(`common:nav.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-muted-foreground lg:pr-10">
          © {year} {BaseInfo.name}. {t("common:footer.rights")}
        </p>
      </Container>
    </footer>
  );
};
