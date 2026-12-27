"use client";

import { useState } from "react";
import { FiArrowUpRight, FiLock } from "react-icons/fi";
import { MediaCard } from "@/common/components/MediaCard";
import type { ImageLoading } from "@/common/components/SmartImage";
import { useLocale } from "@/common/i18n/useLocale";
import type { FeaturedProject } from "@/common/types/content";
import { Button } from "@/common/ui/button";
import { ProjectDialog } from "./ProjectDialog";

type Props = { project: FeaturedProject; as?: "h2" | "h3"; loading?: ImageLoading };

/** The caption is stacked in a narrow card and takes two rows in a wide one. */
export const FeaturedProjectCard = ({ project, as: Title = "h2", loading }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const { title, company, year, url, image, imageFocus } = project;

  return (
    <article id={`project-${project.id}`} className="@container scroll-mt-4">
      <MediaCard
        image={image}
        loading={loading}
        className="aspect-350/285 [--fade:7.5rem] @lg:aspect-652/410"
        imageFocus={imageFocus}
        shortcut={
          // For pointers only. Keyboards and screen readers use "View Details".
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() => setIsOpen(true)}
            className="absolute inset-0"
          />
        }
      >
        <div className="px-4.5 pb-3 @lg:px-6 @lg:pb-4">
          <div className="flex items-baseline justify-between gap-2 @lg:gap-4">
            <Title className="text-title tracking-tight @lg:text-h3">{title}</Title>
            <p className="text-compact text-brand @lg:text-title @lg:font-normal">{year}</p>
          </div>
          <div className="@lg:mt-0.5 @lg:flex @lg:items-center @lg:justify-between @lg:gap-4">
            <p className="text-sm @lg:text-compact">{company}</p>
            <div className="pointer-events-auto mt-1.5 flex w-fit shrink-0 flex-wrap items-center gap-x-2.5 @xs:gap-x-4.5 @lg:mt-0">
              <ProjectDialog project={project} open={isOpen} onOpenChange={setIsOpen} />
              {url ? <ProjectLink url={url} title={title} /> : <PrivateStatus />}
            </div>
          </div>
        </div>
      </MediaCard>
    </article>
  );
};

const ProjectLink = ({ url, title }: { url: string; title: string }) => {
  const { t } = useLocale();

  return (
    <Button asChild variant="link" className="text-white">
      <a href={url} target="_blank" rel="noopener noreferrer">
        {t("common:ui.viewProject")}
        <span className="sr-only">
          : {title} ({t("common:ui.newTab")})
        </span>
        <FiArrowUpRight aria-hidden className="size-4" />
      </a>
    </Button>
  );
};

const PrivateStatus = () => {
  const { t } = useLocale();

  return (
    <span className="inline-flex min-h-11 items-center gap-1.75 text-sm">
      <FiLock aria-hidden className="size-3.75" />
      {t("common:ui.privateOnly")}
    </span>
  );
};
