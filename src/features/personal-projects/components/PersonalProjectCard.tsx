"use client";

import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { SmartImage, type ImageLoading } from "@/common/components/SmartImage";
import { TechStackList } from "@/common/components/TechStackList";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import type { PersonalProject } from "@/common/types/content";
import { Button } from "@/common/ui/button";

type Props = { project: PersonalProject; loading?: ImageLoading };

export const PersonalProjectCard = ({ project, loading }: Props) => {
  const { t } = useLocale();
  const { title, url, image, source, techstacks } = project;
  const hasLiveSite = url !== source;

  return (
    <article className="flex h-full flex-col rounded-card border bg-card p-2">
      {/* Only the live site link moves the image, so a GitHub-only card stays still. */}
      <div className={cn("relative", hasLiveSite && "group")}>
        <SmartImage
          src={image}
          alt=""
          loading={loading}
          className="aspect-2/1 rounded-field border"
          imageClassName="object-left-top motion-safe:group-focus-within:scale-[1.02] motion-safe:group-hover:scale-[1.02]"
        />
        <h2 className="px-3 pt-4 text-title">
          {hasLiveSite ? <LiveSiteLink url={url} title={title} /> : title}
        </h2>
      </div>
      <div className="flex grow flex-col justify-between gap-5 p-3">
        <TechStackList techstacks={techstacks} limit={4} />
        <Button asChild variant="outline" className="w-full">
          <a href={source} target="_blank" rel="noopener noreferrer">
            <FaGithub aria-hidden className="size-4" />
            {t("common:ui.viewSource")}
            <span className="sr-only">
              : {title} ({t("common:ui.newTab")})
            </span>
          </a>
        </Button>
      </div>
    </article>
  );
};

/** The `after` layer makes the screenshot clickable too, without a second link. */
const LiveSiteLink = ({ url, title }: { url: string; title: string }) => {
  const { t } = useLocale();

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between gap-3 after:absolute after:inset-0"
    >
      {title}
      <span className="sr-only">({t("common:ui.newTab")})</span>
      <FaExternalLinkAlt
        aria-hidden
        className="size-4 shrink-0 text-brand-ink transition-transform duration-250 motion-safe:group-focus-within:translate-x-1 motion-safe:group-hover:translate-x-1"
      />
    </a>
  );
};
