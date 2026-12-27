"use client";

import { MotionConfig } from "framer-motion";
import { I18nProvider } from "@/common/i18n/I18nProvider";
import { useInstantHistoryScroll } from "../_hooks/useInstantHistoryScroll";
import { ThemeProvider } from "./ThemeContext";

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  useInstantHistoryScroll();

  return (
    <ThemeProvider>
      <I18nProvider>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </I18nProvider>
    </ThemeProvider>
  );
};
