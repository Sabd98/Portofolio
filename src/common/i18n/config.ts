import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import enCommon from "@locales/en/common.json";
import enContact from "@locales/en/contact.json";
import enHome from "@locales/en/home.json";
import enPersonal from "@locales/en/personal.json";
import enProjects from "@locales/en/projects.json";
import idCommon from "@locales/id/common.json";
import idContact from "@locales/id/contact.json";
import idHome from "@locales/id/home.json";
import idPersonal from "@locales/id/personal.json";
import idProjects from "@locales/id/projects.json";
import type { Locale } from "@/common/types/content";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "locale";
export const NAMESPACES = ["common", "home", "contact", "projects", "personal"] as const;

const en = {
  common: enCommon,
  home: enHome,
  contact: enContact,
  projects: enProjects,
  personal: enPersonal,
};

const id = {
  common: idCommon,
  home: idHome,
  contact: idContact,
  projects: idProjects,
  personal: idPersonal,
};

// Checked in both directions: a key that exists in only one language is a type error.
const resources = {
  en: en satisfies typeof id,
  id: id satisfies typeof en,
};

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: typeof en;
  }
}

export const i18n = createInstance();

i18n.use(initReactI18next).init({
  resources,
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  ns: NAMESPACES,
  defaultNS: "common",
  // Labels are bundled, so they are ready for the first render on the server and in the browser.
  initAsync: false,
  interpolation: { escapeValue: false },
});
