"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/common/ui/popover";
import { getAriaCurrent, navLinks } from "./navLinks";

/** `xl`, where `DesktopNav` takes over. */
const DESKTOP_NAV = "(min-width: 80rem)";

type Props = { pathname: string; activeSectionId: string | null };

export const MobileNav = ({ pathname, activeSectionId }: Props) => {
  const { t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  // An open menu that is only hidden would come back when the window gets narrower again.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_NAV);
    const close = () => setIsOpen(false);
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, []);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("common:nav.menu")}
          className="size-[44px] xl:hidden"
        >
          {isOpen ? (
            <FiX aria-hidden className="size-5.25" />
          ) : (
            <FiMenu aria-hidden className="size-5.25" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label={t("common:nav.menu")}
        className="w-(--radix-popover-content-available-width) max-w-md xl:hidden"
      >
        <nav aria-label={t("common:nav.main")}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={getAriaCurrent(link, pathname, activeSectionId)}
                  className="block rounded-xl px-4 py-3 font-semibold transition-colors hover:bg-accent aria-[current]:text-brand-ink"
                >
                  {t(`common:nav.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PopoverContent>
    </Popover>
  );
};
