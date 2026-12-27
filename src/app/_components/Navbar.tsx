"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Container } from "@/common/components/Container";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Button, ButtonIcon } from "@/common/ui/button";
import { useActiveSection } from "../_hooks/useActiveSection";
import { useIsAtPageTop } from "../_hooks/useIsAtPageTop";
import { DesktopNav } from "./DesktopNav";
import { LocaleToggle } from "./LocaleToggle";
import { MobileNav } from "./MobileNav";
import { HOME_IDS } from "./navLinks";
import { ThemeToggle } from "./ThemeToggle";
import { Wordmark } from "./Wordmark";

/**
 * Part of the page header at the top of the page, and a slimmer solid bar after that.
 * Layer order: scroll-to-top 40, navbar and its menu 50, scroll progress 60, skip link 70, dialog 80.
 */
export const Navbar = () => {
  const { t } = useLocale();
  const pathname = usePathname();
  const activeSectionId = useActiveSection(HOME_IDS, pathname === "/");
  const pageTopRef = useRef<HTMLDivElement>(null);
  const isAtTop = useIsAtPageTop(pageTopRef);

  return (
    <>
      <div
        ref={pageTopRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-4 w-px"
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow]",
          !isAtTop && "bg-background/92 shadow-[0_1px_0_var(--border)] backdrop-blur-md",
        )}
      >
        <Container
          className={cn(
            "flex items-center gap-2 transition-[height] duration-250 lg:gap-6",
            isAtTop ? "h-19 lg:h-23" : "h-18",
          )}
        >
          <Wordmark isCompact />
          <DesktopNav pathname={pathname} activeSectionId={activeSectionId} />
          <div className="ml-auto flex shrink-0 items-center gap-1 xl:ml-0">
            <LocaleToggle />
            <ThemeToggle />
            <Button asChild className="ml-2 hidden lg:inline-flex">
              <Link href="/#contact">
                {t("common:nav.contact")}
                <ButtonIcon>
                  <FiArrowRight />
                </ButtonIcon>
              </Link>
            </Button>
            <MobileNav pathname={pathname} activeSectionId={activeSectionId} />
          </div>
        </Container>
      </header>
    </>
  );
};
