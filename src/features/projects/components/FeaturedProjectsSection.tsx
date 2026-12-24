"use client";

import { useAnimate, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { Container } from "@/common/components/Container";
import { EmptyState } from "@/common/components/EmptyState";
import { FilterPills } from "@/common/components/FilterPills";
import { SectionHeading } from "@/common/components/SectionHeading";
import { useLocale } from "@/common/i18n/useLocale";
import { rowLoading } from "@/common/lib/imageLoading";
import { DURATION } from "@/common/lib/motion";
import { filterProjectsByYear, projectYears } from "../utils/filterByYear";
import { FeaturedProjectCard } from "./FeaturedProjectCard";

/** Content of `/project`. */
export const FeaturedProjectsSection = () => {
  const { t } = useLocale();
  const [year, setYear] = useState("all");
  const filtersRef = useRef<HTMLDivElement>(null);
  const [resultsRef, animate] = useAnimate<HTMLDivElement>();
  const prefersReducedMotion = useReducedMotion();
  const projects = filterProjectsByYear(year);

  const changeYear = (nextYear: string) => {
    if (nextYear === year) return;
    setYear(nextYear);
    // Fading the wrapper keeps the cards mounted, so loaded images do not flash.
    if (!prefersReducedMotion) {
      animate(resultsRef.current, { opacity: [0, 1] }, { duration: DURATION.base });
    }
  };

  // "Show All" disappears with the empty state, so focus moves to the first pill, "All".
  const showAll = () => {
    changeYear("all");
    filtersRef.current?.querySelector("button")?.focus();
  };

  return (
    <section className="pb-16 pt-32 md:pt-40">
      <Container>
        <SectionHeading
          title={t("projects:heading.title")}
          accent={t("projects:heading.accent")}
          as="h1"
        />
        <div ref={filtersRef} className="mt-6">
          <FilterPills
            label={t("projects:filterLabel")}
            options={[
              { value: "all", label: t("projects:all") },
              ...projectYears.map((value) => ({ value, label: value })),
            ]}
            selected={[year]}
            onToggle={changeYear}
          />
        </div>
        {/* Names the filter too: two years with the same count would otherwise not be announced. */}
        <p aria-live="polite" className="sr-only">
          {t("projects:results", {
            count: projects.length,
            filter: year === "all" ? t("projects:all") : year,
          })}
        </p>
        <div ref={resultsRef} className="mt-10">
          {projects.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <li key={project.id}>
                  <FeaturedProjectCard project={project} loading={rowLoading(index, 2)} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title={t("projects:emptyTitle")}
              body={t("projects:emptyBody")}
              actionLabel={t("common:ui.showAll")}
              onAction={showAll}
            />
          )}
        </div>
      </Container>
    </section>
  );
};
