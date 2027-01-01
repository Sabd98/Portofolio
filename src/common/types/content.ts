export type Locale = "en" | "id";

/** Content that is written in both languages. Resolve it with `pick()` from `useLocale()`. */
export type Localized<T = string> = Record<Locale, T>;

export type CareerItem = {
  company: string;
  position: string;
  /** Short badge on the career timeline. */
  industry: Localized;
  /** `"YYYY-MM"` */
  startDate: string;
  /** `"YYYY-MM"`, or `null` while the job is ongoing. */
  endDate: string | null;
  summary?: Localized;
  achievements?: Localized<Array<{ title: string; body: string }>>;
  responsibilities: Localized<string[]>;
  projects?: Localized<string[]>;
  /** `"Techstacks:Name1,Name2"`, parsed by `parseTechstacks`. */
  techstacks?: string;
};

type ProjectImage = {
  /** Empty string when there is no screenshot. */
  image: string;
  /** Part of a wide screenshot that stays visible in a card. Defaults to the left edge. */
  imageFocus?: "center";
};

export type FeaturedProject = ProjectImage & {
  id: number;
  /** Shown in the home carousel and in the footer. `/project` lists every project. */
  isFavorite?: true;
  /** Empty string when the project is private. */
  url: string;
  title: string;
  year: string;
  company: string;
  /** `"Techstacks:Name1,Name2"`, parsed by `parseTechstacks`. */
  techstacks: string;
  description: Localized;
};

export type PersonalProject = ProjectImage & {
  id: number;
  url: string;
  source: string;
  title: string;
  techstacks: string;
};

export type SkillCategory = "language" | "frontend" | "backend" | "other";
