"use client";

import { TechStackList } from "@/common/components/TechStackList";
import { useLocale } from "@/common/i18n/useLocale";
import type { CareerItem } from "@/common/types/content";

type GroupProps = { title: string; children: React.ReactNode };

const DetailGroup = ({ title, children }: GroupProps) => (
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

/** A single item reads better as a paragraph than as a list with one entry. */
const DetailList = ({ items }: { items: React.ReactNode[] }) =>
  items.length === 1 ? (
    <p className="text-muted-foreground">{items[0]}</p>
  ) : (
    <ul className="space-y-2.5 text-muted-foreground">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );

/** Two columns on desktop. The longest list gets its own column. */
export const CareerDetails = ({ item }: { item: CareerItem }) => {
  const { t, pick } = useLocale();
  const { summary, achievements, responsibilities, projects, techstacks } = item;
  const hasFirstColumn = Boolean(summary || achievements || projects);

  const achievementGroup = achievements && (
    <DetailGroup title={t("home:about.details.achievements")}>
      <DetailList
        items={pick(achievements).map((achievement) => (
          <AchievementText key={achievement.title} {...achievement} />
        ))}
      />
    </DetailGroup>
  );
  const responsibilityGroup = (
    <DetailGroup title={t("home:about.details.responsibilities")}>
      <DetailList items={pick(responsibilities)} />
    </DetailGroup>
  );

  return (
    <div className="grid gap-x-12 gap-y-5 text-compact wrap-break-word lg:grid-cols-2">
      {hasFirstColumn && (
        <div className="space-y-5">
          {summary && <p>{pick(summary)}</p>}
          {summary ? responsibilityGroup : achievementGroup}
          {projects && (
            <DetailGroup title={t("home:about.details.projects")}>
              <DetailList items={pick(projects)} />
            </DetailGroup>
          )}
        </div>
      )}
      {summary ? achievementGroup : responsibilityGroup}
      {techstacks && (
        <div className="lg:col-span-2">
          <DetailGroup title={t("home:about.details.techstacks")}>
            <TechStackList techstacks={techstacks} chipClassName="bg-background" />
          </DetailGroup>
        </div>
      )}
    </div>
  );
};
