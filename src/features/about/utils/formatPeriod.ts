import type { CareerItem, Locale } from "@/common/types/content";

type Period = Pick<CareerItem, "startDate" | "endDate">;

/** `"2026-07"` with no end date becomes `"July 2026 - Present"`. */
export const formatPeriod = ({ startDate, endDate }: Period, locale: Locale, presentLabel: string) => {
  // A "YYYY-MM" date is parsed as UTC. Without `timeZone` it can show the previous month.
  const formatter = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const format = (date: string) => formatter.format(new Date(date));

  return `${format(startDate)} - ${endDate ? format(endDate) : presentLabel}`;
};
