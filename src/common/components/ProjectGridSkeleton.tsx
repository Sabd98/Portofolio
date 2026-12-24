"use client";

import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Skeleton } from "@/common/ui/skeleton";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

type Props = {
  /** Locale namespace that holds the page heading. */
  namespace: "projects" | "personal";
  cards: number;
  columns: 2 | 3;
  /** Number of filter pills. */
  pills?: number;
  /** Adds the "Showing x-y of z" line above the grid. */
  hasRange?: boolean;
};

/** Route loading state for the project pages. Mirrors heading, filters, and card grid. */
export const ProjectGridSkeleton = ({ namespace, cards, columns, pills = 5, hasRange }: Props) => {
  const { t } = useLocale();

  return (
    <div role="status" className="pb-16 pt-32 md:pt-40">
      <span className="sr-only">{t("common:ui.loading")}</span>
      <Container>
        {/* The real heading text gives the exact height, also when it wraps on mobile. */}
        <Skeleton className="w-fit">
          <SectionHeading
            title={t(`${namespace}:heading.title`)}
            accent={t(`${namespace}:heading.accent`)}
            as="h1"
            placeholder
          />
        </Skeleton>
        <div className="mt-6 flex flex-wrap gap-2">
          {Array.from({ length: pills }, (_, index) => (
            <Skeleton key={index} className="h-11 w-24 rounded-full max-md:nth-[n+8]:hidden" />
          ))}
        </div>
        {hasRange && <Skeleton className="mt-6 h-5.25 w-36 rounded-full" />}
        <div
          className={cn(
            "grid gap-6 md:grid-cols-2",
            hasRange ? "mt-4" : "mt-10",
            columns === 3 && "lg:grid-cols-3",
          )}
        >
          {Array.from({ length: cards }, (_, index) => (
            <div key={index} className="rounded-card border bg-card p-2">
              <Skeleton className="aspect-2/1 rounded-field" />
              <div className="p-3 pt-4">
                <Skeleton className="h-6 w-2/3 rounded-full" />
                <Skeleton className="mt-2 h-4 w-1/2 rounded-full" />
                <Skeleton className="mt-5 h-11 w-32 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
