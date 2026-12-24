"use client";

import { useState } from "react";
import { FaExternalLinkAlt, FaLock } from "react-icons/fa";
import { SmartImage, type ImageLoading } from "@/common/components/SmartImage";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import type { FeaturedProject } from "@/common/types/content";
import { Button } from "@/common/ui/button";
import { ProjectDialog } from "./ProjectDialog";

type Props = {
  project: FeaturedProject;
  as?: "h2" | "h3";
  /** Aspect ratio of the screenshot. */
  imageClassName?: string;
  loading?: ImageLoading;
};

export const FeaturedProjectCard = ({
  project,
  as: Title = "h2",
  imageClassName = "aspect-2/1",
  loading,
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const { title, company, year, url, image } = project;

  return (
    <article className="group @container flex h-full flex-col rounded-card border bg-card p-2">
      {/* Pointer shortcut only. Keyboards and screen readers use "View Details". */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={() => setIsOpen(true)}
        className="block w-full"
      >
        <SmartImage
          src={image}
          alt={title}
          loading={loading}
          className={cn("rounded-field border", imageClassName)}
          imageClassName="object-left-top motion-safe:group-focus-within:scale-[1.02] motion-safe:group-hover:scale-[1.02]"
        />
      </button>
      {/* Stacked in a narrow card, side by side in a wide one. */}
      <div className="flex grow flex-col justify-between gap-4 p-3 pt-4 @2xl:flex-row @2xl:items-center">
        <div>
          <Title className="text-title">{title}</Title>
          <p className="mt-1 text-sm text-muted-foreground">
            {company}, {year}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1">
          <ProjectDialog project={project} open={isOpen} onOpenChange={setIsOpen} />
          {url ? <ProjectLink url={url} title={title} /> : <PrivateStatus />}
        </div>
      </div>
    </article>
  );
};

const ProjectLink = ({ url, title }: { url: string; title: string }) => {
  const { t } = useLocale();

  return (
    <Button asChild variant="link">
      <a href={url} target="_blank" rel="noopener noreferrer">
        {t("common:ui.viewProject")}
        <span className="sr-only">
          : {title} ({t("common:ui.newTab")})
        </span>
        <FaExternalLinkAlt
          aria-hidden
          className="transition-transform duration-250 motion-safe:group-hover/button:translate-x-1"
        />
      </a>
    </Button>
  );
};

const PrivateStatus = () => {
  const { t } = useLocale();

  return (
    <span className="inline-flex h-11 items-center gap-2 text-sm text-muted-foreground">
      <FaLock aria-hidden />
      {t("common:ui.privateOnly")}
    </span>
  );
};
