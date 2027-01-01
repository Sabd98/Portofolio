import { useState } from "react";
import { FiArrowUpRight, FiLock } from "react-icons/fi";
import { SmartImage } from "@/common/components/SmartImage";
import { useLocale } from "@/common/i18n/useLocale";
import { parseTechstacks } from "@/common/lib/techstack";
import { cn } from "@/common/lib/utils";
import type { FeaturedProject } from "@/common/types/content";
import { Button } from "@/common/ui/button";
import { ProjectDialog } from "./ProjectDialog";

type Props = {
  project: FeaturedProject;
  /** A second copy in the carousel: no id, and skipped by the keyboard. */
  isRepeat: boolean;
};

/** Screenshot on top, then the name, a few technologies, and the actions. */
export const CarouselProjectCard = ({ project, isRepeat }: Props) => {
  const { t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const { id, title, company, year, url, image, imageFocus, techstacks } = project;
  const tabIndex = isRepeat ? -1 : undefined;

  return (
    <article
      id={isRepeat ? undefined : `project-${id}`}
      className="group flex h-full scroll-mt-4 flex-col rounded-card border bg-card p-2.5"
    >
      <div className="relative aspect-16/10 overflow-hidden rounded-field">
        <SmartImage
          src={image}
          alt=""
          className="absolute inset-0"
          imageClassName={cn(
            "motion-safe:group-hover:scale-[1.02]",
            imageFocus !== "center" && "object-left-top",
          )}
        />
        {/* For pointers only. Keyboards and screen readers use "View Details". */}
        <button
          type="button"
          data-shortcut
          tabIndex={-1}
          aria-hidden
          onClick={() => setIsOpen(true)}
          className="absolute inset-0"
        />
      </div>
      <div className="flex grow flex-col px-2 pt-4 pb-1">
        <h3 className="text-title">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {company}, {year}
        </p>
        <p className="mt-2 mb-4 text-xs text-muted-foreground">
          {parseTechstacks(techstacks).slice(0, 3).join(" • ")}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3">
          <ProjectDialog
            project={project}
            open={isOpen}
            onOpenChange={setIsOpen}
            tabIndex={tabIndex}
          />
          {url ? (
            <Button asChild variant="ghost" size="icon">
              <a href={url} target="_blank" rel="noopener noreferrer" tabIndex={tabIndex}>
                <span className="sr-only">
                  {t("common:ui.viewProject")}: {title} ({t("common:ui.newTab")})
                </span>
                <FiArrowUpRight aria-hidden className="size-5" />
              </a>
            </Button>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-1.75 text-sm">
              <FiLock aria-hidden className="size-3.75" />
              {t("common:ui.privateOnly")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
