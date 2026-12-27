"use client";

import type { IconType } from "react-icons";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { MediaCard } from "@/common/components/MediaCard";
import type { ImageLoading } from "@/common/components/SmartImage";
import { useLocale } from "@/common/i18n/useLocale";
import type { PersonalProject } from "@/common/types/content";
import { Button } from "@/common/ui/button";
import { sortTechstacks } from "../utils/filterBySkill";

const TECH_LIMIT = 3;

type Props = {
  project: PersonalProject;
  /** Active filters. They come first, so the card shows why it is in the results. */
  selectedSkills: string[];
  loading?: ImageLoading;
};

export const PersonalProjectCard = ({ project, selectedSkills, loading }: Props) => {
  const { t } = useLocale();
  const { title, url, image, imageFocus, source, techstacks } = project;
  const hasLiveSite = url !== source;

  return (
    <article>
      <MediaCard
        image={image}
        imageFocus={imageFocus}
        loading={loading}
        className="aspect-350/230 xl:aspect-432/280"
        shortcut={
          // For pointers only. Keyboards and screen readers use the icon links.
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden
            className="absolute inset-0"
          />
        }
      >
        <div className="flex items-center justify-between gap-3 pr-3 pb-3 pl-4.5 large-text:flex-col large-text:items-start xl:pr-3.5 xl:pl-5">
          <div className="min-w-0">
            <h2 className="text-title tracking-tight">{title}</h2>
            <p className="text-sm">
              {sortTechstacks(techstacks, selectedSkills).slice(0, TECH_LIMIT).join(", ")}
            </p>
          </div>
          <div className="pointer-events-auto flex shrink-0 gap-1.5">
            <CardLink href={source} label={`${t("common:ui.viewSource")}: ${title}`} icon={FaGithub} />
            {hasLiveSite && (
              <CardLink
                href={url}
                label={`${t("common:ui.viewProject")}: ${title}`}
                icon={FiArrowUpRight}
              />
            )}
          </div>
        </div>
      </MediaCard>
    </article>
  );
};

const CardLink = ({ href, label, icon: Icon }: { href: string; label: string; icon: IconType }) => {
  const { t } = useLocale();

  return (
    <Button asChild variant="glass" size="icon">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} (${t("common:ui.newTab")})`}
      >
        <Icon aria-hidden className="size-4.75" />
      </a>
    </Button>
  );
};
