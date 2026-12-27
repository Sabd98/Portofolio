import { timelineInfo } from "@/common/data/career";

/** "2026-07" as a count of months, so two dates can be subtracted. */
const toMonths = (date: string) => {
  const [year, month] = date.split("-").map(Number);
  return year * 12 + month;
};

/**
 * Time spent in the career entries, to the nearest whole year. Gaps between them do not count,
 * and the current job runs until `today`. The entries must not overlap.
 */
export const countExperienceYears = (today: Date) => {
  const thisMonth = today.getFullYear() * 12 + today.getMonth() + 1;
  const months = timelineInfo.reduce(
    (total, { startDate, endDate }) =>
      total + (endDate ? toMonths(endDate) : thisMonth) - toMonths(startDate) + 1,
    0,
  );
  return Math.round(months / 12);
};
