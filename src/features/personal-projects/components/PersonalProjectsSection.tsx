"use client";

import { useAnimate, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { Container } from "@/common/components/Container";
import { EmptyState } from "@/common/components/EmptyState";
import { FilterPills } from "@/common/components/FilterPills";
import { PageHeader } from "@/common/components/PageHeader";
import { Reveal } from "@/common/components/Reveal";
import { useLocale } from "@/common/i18n/useLocale";
import { rowLoading } from "@/common/lib/imageLoading";
import { DURATION } from "@/common/lib/motion";
import { usePersonalProjects } from "../hooks/usePersonalProjects";
import { getVisibleSkills } from "../utils/filterBySkill";
import { Pagination } from "./Pagination";
import { PersonalProjectCard } from "./PersonalProjectCard";

const ALL = "all";
const skillOptions = getVisibleSkills().map(({ title }) => ({ value: title, label: title }));

/** Content of `/personal`. */
export const PersonalProjectsSection = () => {
  const { t } = useLocale();
  const {
    selectedSkills,
    toggleSkill,
    clearSkills,
    visibleProjects,
    start,
    end,
    total,
    page,
    totalPages,
    setPage,
  } = usePersonalProjects();
  const rangeRef = useRef<HTMLParagraphElement>(null);
  const [resultsRef, animate] = useAnimate<HTMLDivElement>();
  const prefersReducedMotion = useReducedMotion();

  // Fading the wrapper keeps cards that stay visible mounted, so their images do not flash.
  const fadeResults = () => {
    if (prefersReducedMotion) return;
    animate(resultsRef.current, { opacity: [0, 1] }, { duration: DURATION.base });
  };

  const handleToggleSkill = (skill: string) => {
    toggleSkill(skill);
    fadeResults();
  };

  const handleClearSkills = () => {
    if (selectedSkills.length === 0) return;
    clearSkills();
    fadeResults();
  };

  const goToPage = (nextPage: number) => {
    if (nextPage === page) return;
    // Update the text before it gets focus, so screen readers read the new range.
    flushSync(() => setPage(nextPage));
    rangeRef.current?.focus({ preventScroll: true });
    rangeRef.current?.scrollIntoView();
    fadeResults();
  };

  return (
    <>
      <PageHeader
        title={t("personal:heading.title")}
        accent={t("personal:heading.accent")}
        ghost={t("personal:ghost")}
      >
        <FilterPills
          label={t("personal:filterLabel")}
          options={[{ value: ALL, label: t("personal:all") }, ...skillOptions]}
          selected={selectedSkills.length > 0 ? selectedSkills : [ALL]}
          onToggle={(value) => (value === ALL ? handleClearSkills() : handleToggleSkill(value))}
        />
      </PageHeader>
      <Container className="pt-12 pb-9.5 lg:pb-26">
        {/* Separate from the visible range: page changes move focus there and must not be read twice. */}
        <p aria-live="polite" className="sr-only">
          {t("personal:results", {
            count: total,
            filter: selectedSkills.join(", ") || t("personal:all"),
          })}
        </p>
        <Reveal>
          <div ref={resultsRef}>
            {total > 0 ? (
              <>
                <p ref={rangeRef} tabIndex={-1} className="mb-4.5 w-fit scroll-mt-4 text-compact text-muted-foreground">
                  {t("personal:showing", { start, end, total })}
                </p>
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {visibleProjects.map((project, index) => (
                    <li key={project.id}>
                      <PersonalProjectCard
                        project={project}
                        selectedSkills={selectedSkills}
                        loading={rowLoading(index, 3)}
                      />
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <EmptyState
                title={t("personal:emptyTitle")}
                body={t("personal:emptyBody")}
                actionLabel={t("common:ui.showAll")}
                onAction={handleClearSkills}
              />
            )}
          </div>
        </Reveal>
        {totalPages > 1 && (
          <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
        )}
      </Container>
    </>
  );
};
