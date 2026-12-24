export type Locale = "en" | "id";

/** Content that is written in both languages. Resolve it with `pick()` from `useLocale()`. */
export type Localized<T = string> = Record<Locale, T>;

export type CareerItem = {
  company: string;
  position: string;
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

export type FeaturedProject = {
  id: number;
  /** Empty string when the project is private. */
  url: string;
  /** Empty string when there is no screenshot. */
  image: string;
  title: string;
  year: string;
  company: string;
  /** `"Techstacks:Name1,Name2"`, parsed by `parseTechstacks`. */
  techstacks: string;
  description: Localized;
};

export type PersonalProject = {
  id: number;
  image: string;
  url: string;
  source: string;
  title: string;
  techstacks: string;
};

export type SkillCategory = "language" | "frontend" | "backend" | "other";
