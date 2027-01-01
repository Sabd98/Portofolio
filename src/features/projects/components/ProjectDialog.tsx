"use client";

import { useRef } from "react";
import { TechStackList } from "@/common/components/TechStackList";
import { useLocale } from "@/common/i18n/useLocale";
import { parseTechstacks } from "@/common/lib/techstack";
import type { FeaturedProject } from "@/common/types/content";
import { Button } from "@/common/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/common/ui/dialog";

type Props = {
  project: FeaturedProject;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Set on the button, to take a repeated card out of the tab order. */
  tabIndex?: number;
};

/** "View Details" button together with its dialog. Focus returns to the button on close. */
export const ProjectDialog = ({ project, open, onOpenChange, tabIndex }: Props) => {
  const { t, pick } = useLocale();
  const { title, company, year, description, techstacks } = project;
  const hasTechstacks = parseTechstacks(techstacks).length > 0;
  const triggerRef = useRef<HTMLButtonElement>(null);

  /** The button can be off screen when the image opened the dialog, so focus must not scroll to it. */
  const returnFocus = (event: Event) => {
    event.preventDefault();
    triggerRef.current?.focus({ preventScroll: true });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger ref={triggerRef} asChild>
        <Button variant="brand" size="pill" tabIndex={tabIndex}>
          {t("common:ui.viewDetails")}
          <span className="sr-only">: {title}</span>
        </Button>
      </DialogTrigger>
      <DialogContent closeLabel={t("common:ui.close")} onCloseAutoFocus={returnFocus}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <p className="text-sm text-muted-foreground">
            {company}, {year}
          </p>
        </DialogHeader>
        <div className="space-y-2">
          <h3 className="font-semibold">{t("projects:description")}</h3>
          <DialogDescription>{pick(description)}</DialogDescription>
        </div>
        {hasTechstacks && (
          <div className="space-y-3">
            <h3 className="font-semibold">{t("projects:techstacks")}</h3>
            <TechStackList techstacks={techstacks} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
