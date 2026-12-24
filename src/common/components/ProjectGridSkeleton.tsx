"use client";

import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Skeleton } from "@/common/ui/skeleton";
import { Container } from "./Container";
import { PageHeader } from "./PageHeader";

type Props = {
  /** Locale namespace that holds the page heading. */
  namespace: "projects" | "personal";
  cards: number;
  /** Number of filter pills. */
  pills: number;
};

/** The same columns and aspect ratios as on the pages. */
const LAYOUT = {
  projects: { grid: "md:grid-cols-2", card: "aspect-350/285 @lg:aspect-652/410" },
  personal: { grid: "md:grid-cols-2 xl:grid-cols-3", card: "aspect-350/230 xl:aspect-432/280" },
};

/** Route loading state for the project pages. Mirrors the header, filters, and card grid. */
export const ProjectGridSkeleton = ({ namespace, cards, pills }: Props) => {
  const { t } = useLocale();
  const layout = LAYOUT[namespace];

  return (
    <div role="status">
      <span className="sr-only">{t("common:ui.loading")}</span>
      <PageHeader
        title={t(`${namespace}:heading.title`)}
        accent={t(`${namespace}:heading.accent`)}
        ghost={t(`${namespace}:ghost`)}
      >
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: pills }, (_, index) => (
            <Skeleton key={index} className="h-11 w-24 rounded-full" />
          ))}
        </div>
      </PageHeader>
      <Container className="pt-12 pb-9.5 lg:pb-26">
        {/* The "Showing x-y of z" line. */}
        {namespace === "personal" && <Skeleton className="mb-4.5 h-6 w-36 rounded-full" />}
        <div className={cn("grid grid-cols-1 gap-4", layout.grid)}>
          {Array.from({ length: cards }, (_, index) => (
            <div key={index} className="@container">
              <Skeleton className={cn("rounded-card", layout.card)} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
