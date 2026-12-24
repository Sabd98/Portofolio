"use client";

import { TechStackList } from "@/common/components/TechStackList";
import { useLocale } from "@/common/i18n/useLocale";
import type { CareerItem } from "@/common/types/content";

const DetailGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h5 className="mb-2 font-semibold">{title}</h5>
    {children}
  </div>
);

const AchievementText = ({ title, body }: { title: string; body: string }) => (
  <>
    <span className="font-semibold text-foreground">{title}:</span> {body}
  </>
);

/** A single item reads better as a paragraph than as a list with one bullet. */
const DetailList = ({ items }: { items: React.ReactNode[] }) =>
  items.length === 1 ? (
    <p className="text-muted-foreground">{items[0]}</p>
  ) : (
    <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );

export const CareerDetails = ({ item }: { item: CareerItem }) => {
  const { t, pick } = useLocale();
  const { summary, achievements, responsibilities, projects, techstacks } = item;

  return (
    <div className="max-w-prose space-y-6 wrap-break-word">
      {summary && <p>{pick(summary)}</p>}
      {achievements && (
        <DetailGroup title={t("home:about.details.achievements")}>
          <DetailList
            items={pick(achievements).map((achievement) => (
              <AchievementText key={achievement.title} {...achievement} />
            ))}
          />
        </DetailGroup>
      )}
      <DetailGroup title={t("home:about.details.responsibilities")}>
        <DetailList items={pick(responsibilities)} />
      </DetailGroup>
      {projects && (
        <DetailGroup title={t("home:about.details.projects")}>
          <DetailList items={pick(projects)} />
        </DetailGroup>
      )}
      {techstacks && (
        <DetailGroup title={t("home:about.details.techstacks")}>
          <TechStackList techstacks={techstacks} />
        </DetailGroup>
      )}
    </div>
  );
};
