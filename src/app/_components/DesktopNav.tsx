"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useLocale } from "@/common/i18n/useLocale";
import { DURATION, EASE_STANDARD } from "@/common/lib/motion";
import { cn } from "@/common/lib/utils";
import { getAriaCurrent, navLinks } from "./navLinks";

type Props = { pathname: string; activeSectionId: string | null };

export const DesktopNav = ({ pathname, activeSectionId }: Props) => {
  const { t } = useLocale();
  const activeKey = navLinks.find((link) => getAriaCurrent(link, pathname, activeSectionId))?.key;

  // Some sections have no link. The pill fades out there but stays mounted on the last link, so it
  // can slide from it to the next one.
  const [pillKey, setPillKey] = useState(activeKey);
  if (activeKey && activeKey !== pillKey) setPillKey(activeKey);

  return (
    <nav aria-label={t("common:nav.main")} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {navLinks.map((link) => (
          <li key={link.key}>
            <Link
              href={link.href}
              aria-current={getAriaCurrent(link, pathname, activeSectionId)}
              className={cn(
                "relative flex h-11 items-center rounded-full px-4 text-sm font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground",
                link.key === activeKey && "text-foreground",
              )}
            >
              {link.key === pillKey && (
                <motion.span
                  layoutId="active-nav-pill"
                  initial={false}
                  animate={{ opacity: activeKey ? 1 : 0 }}
                  transition={{ duration: DURATION.base, ease: EASE_STANDARD }}
                  className="absolute inset-0 rounded-full bg-muted"
                />
              )}
              <span className="relative">{t(`common:nav.${link.key}`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
