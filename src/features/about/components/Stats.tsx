"use client";

import { Reveal } from "@/common/components/Reveal";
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
    <section aria-label={t("home:stats.label")} className="flex items-center">
      {/* A vertical timeline: the line runs behind the dot of every number. */}
      <Reveal from="right" className="w-full">
        <dl className="grid grid-cols-1">
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="relative flex flex-col-reverse gap-1 border-b border-rule py-4 pl-8 before:absolute before:inset-y-0 before:left-1 before:w-px before:bg-rule after:absolute after:top-9 after:left-0 after:size-2.25 after:rounded-full after:bg-brand-ink first:before:top-9 last:border-b-0 last:before:bottom-auto last:before:h-9"
            >
              <dt className="text-compact text-muted-foreground">{label}</dt>
              <dd className="text-h2">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
};
