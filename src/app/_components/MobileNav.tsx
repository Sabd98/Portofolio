"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars } from "react-icons/fa";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Button } from "@/common/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/common/ui/sheet";
import { LinkedInButton } from "./LinkedInButton";
import { getAriaCurrent, navLinks } from "./navLinks";

type Props = { pathname: string; activeSectionId: string | null };

export const MobileNav = ({ pathname, activeSectionId }: Props) => {
  const { t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t("common:nav.open")} className="size-[44px] lg:hidden">
          <FaBars aria-hidden className="size-4.5" />
        </Button>
      </SheetTrigger>
      <SheetContent closeLabel={t("common:nav.close")} aria-describedby={undefined}>
        <SheetTitle className="sr-only">{t("common:nav.menu")}</SheetTitle>
        <nav aria-label={t("common:nav.main")} className="my-6">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const ariaCurrent = getAriaCurrent(link, pathname, activeSectionId);
              return (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={ariaCurrent}
                    className={cn(
                      "block rounded-full px-5 py-3 text-base font-semibold transition-colors hover:text-foreground",
                      ariaCurrent ? "bg-muted text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {t(`common:nav.${link.key}`)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <LinkedInButton className="mt-auto w-full" />
      </SheetContent>
    </Sheet>
  );
};
