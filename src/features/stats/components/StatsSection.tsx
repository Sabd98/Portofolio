"use client";

import { Container } from "@/common/components/Container";
import { timelineInfo } from "@/common/data/career";
import { mainProjectData } from "@/common/data/featuredProjects";
import { projectData } from "@/common/data/personalProjects";
import { skillsData } from "@/common/data/skills";
import { useLocale } from "@/common/i18n/useLocale";

const firstYear = timelineInfo.map((item) => item.startDate.slice(0, 4)).sort()[0];

/** Every number is counted from the site data, so it stays correct when content changes. */
export const StatsSection = () => {
  const { t } = useLocale();
  const stats = [
    { label: t("home:stats.company"), value: mainProjectData.length },
    { label: t("home:stats.personal"), value: projectData.length },
    { label: t("home:stats.skills"), value: skillsData.length },
    { label: t("home:stats.since"), value: firstYear },
  ];

  return (
    <section aria-label={t("home:stats.label")} className="py-12 md:pt-14 md:pb-20">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 large-text:grid-cols-1 lg:grid-cols-4">
          {stats.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="max-w-48 text-muted-foreground">{label}</dt>
              <dd className="text-h1 tracking-tight">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
};
