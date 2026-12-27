"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { FiArrowUp } from "react-icons/fi";
import { useLocale } from "@/common/i18n/useLocale";
import { DURATION, EASE_STANDARD } from "@/common/lib/motion";
import { Button } from "@/common/ui/button";
import { useIsAtPageTop } from "../_hooks/useIsAtPageTop";
import { useSectionInView } from "../_hooks/useSectionInView";

export const ScrollToTop = () => {
  const { t } = useLocale();
  const pathname = usePathname();
  const firstScreenRef = useRef<HTMLDivElement>(null);
  const isFirstScreen = useIsAtPageTop(firstScreenRef);
  // Hidden there so the button never covers the contact form.
  const isContactInView = useSectionInView("contact", pathname === "/");

  const scrollToTop = () => {
    window.scrollTo({ top: 0 });
    // The button is about to disappear, so keyboard focus moves to the page content.
    document.getElementById("content")?.focus({ preventScroll: true });
  };

  return (
    <>
      <div
        ref={firstScreenRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-dvh w-px"
      />
      <AnimatePresence>
        {!isFirstScreen && !isContactInView && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: DURATION.base, ease: EASE_STANDARD }}
            className="fixed right-5 bottom-5 z-40"
          >
            <Button
              variant="outline"
              size="icon"
              aria-label={t("common:nav.scrollTop")}
              onClick={scrollToTop}
              className="border-input bg-card hover:bg-muted"
            >
              <FiArrowUp aria-hidden className="size-4.5" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
