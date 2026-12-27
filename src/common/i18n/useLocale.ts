"use client";

import { useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { writeStorage } from "@/common/lib/storage";
import type { Locale, Localized } from "@/common/types/content";
import { DEFAULT_LOCALE, i18n, LOCALE_STORAGE_KEY, NAMESPACES } from "./config";

const subscribeToLocale = (onChange: () => void) => {
  i18n.on("languageChanged", onChange);
  return () => i18n.off("languageChanged", onChange);
};

const readLocale = () => i18n.language as Locale;

/** Labels, bilingual content, and the language switch, all for the active language. */
export const useLocale = () => {
  // A route with `loading.tsx` hydrates after `I18nProvider` has applied the saved language.
  // `useTranslation` alone would read that language and not match the English server HTML.
  const locale = useSyncExternalStore(subscribeToLocale, readLocale, () => DEFAULT_LOCALE);
  const { t } = useTranslation(NAMESPACES, { lng: locale });

  /** Resolves content that is written in both languages, such as project descriptions. */
  const pick = <T>(content: Localized<T>): T => content[locale];

  const toggleLocale = () => {
    const next: Locale = locale === "en" ? "id" : "en";
    writeStorage(LOCALE_STORAGE_KEY, next);
    i18n.changeLanguage(next);
  };

  return { t, locale, pick, toggleLocale };
};
