/** Sections rendered on `/`, in page order. */
export const HOME_IDS = [
  "home",
  "about",
  "services",
  "skills",
  "work",
  "faq",
  "contact",
] as const;

type HomeSectionId = (typeof HOME_IDS)[number];

type NavLink = {
  /** Key into `nav` in `locales/<language>/common.json`. */
  key: "home" | "about" | "skills" | "contact" | "projects" | "personal";
  href: string;
  /** Set for links that point at a section of the home page. */
  sectionId?: HomeSectionId;
};

export const navLinks: NavLink[] = [
  { key: "home", href: "/#home", sectionId: "home" },
  { key: "about", href: "/#about", sectionId: "about" },
  { key: "skills", href: "/#skills", sectionId: "skills" },
  { key: "contact", href: "/#contact", sectionId: "contact" },
  { key: "projects", href: "/project" },
  // { key: "personal", href: "/personal" },
];

/** Value for `aria-current`. Undefined when the link is not the active one. */
export const getAriaCurrent = (link: NavLink, pathname: string, activeSectionId: string | null) => {
  if (link.sectionId) {
    return pathname === "/" && activeSectionId === link.sectionId ? "location" : undefined;
  }
  return pathname === link.href ? "page" : undefined;
};
