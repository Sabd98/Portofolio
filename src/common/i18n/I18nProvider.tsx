"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import { readStorage } from "@/common/lib/storage";
import { i18n, LOCALE_STORAGE_KEY } from "./config";

const syncDocumentLanguage = (locale: string) => {
  document.documentElement.lang = locale;
};

/** The first render is always English to match the server. A saved language is applied after mount. */
export const I18nProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    i18n.on("languageChanged", syncDocumentLanguage);
    if (readStorage(LOCALE_STORAGE_KEY) === "id") i18n.changeLanguage("id");
    return () => i18n.off("languageChanged", syncDocumentLanguage);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};
