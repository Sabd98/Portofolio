"use client";

import { timelineInfo } from "@/common/data/career";
import { mainProjectData } from "@/common/data/featuredProjects";
// import { projectData } from "@/common/data/personalProjects";
import { skillsData } from "@/common/data/skills";
import { useLocale } from "@/common/i18n/useLocale";

const firstYear = timelineInfo.map((item) => item.startDate.slice(0, 4)).sort()[0];

/** Every number is counted from the site data, so it stays correct when content changes. */
export const Stats = ({ experienceYears }: { experienceYears: number }) => {
  const { t } = useLocale();
  const stats = [
    { label: t("home:stats.company"), value: mainProjectData.length },
    // { label: t("home:stats.personal"), value: projectData.length },
    { label: t("home:stats.experience"), value: experienceYears },
    { label: t("home:stats.skills"), value: skillsData.length },
    { label: t("home:stats.since"), value: firstYear },
  ];

  return (
    <section aria-label={t("home:stats.label")}>
      <dl className="mt-12 grid grid-cols-2 gap-x-4 gap-y-7.5 border-t border-rule pt-9 large-text:grid-cols-1 lg:mt-19 lg:grid-cols-4 lg:gap-x-6">
        {stats.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse justify-end gap-3">
            <dt className="text-compact text-muted-foreground">{label}</dt>
            <dd className="text-figure">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
