"use client";

import { Container } from "@/common/components/Container";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/common/components/SectionHeader";
import { timelineInfo } from "@/common/data/career";
import { useLocale } from "@/common/i18n/useLocale";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/common/ui/accordion";
import { formatPeriod } from "../utils/formatPeriod";
import { CareerDetails } from "./CareerDetails";

export const CareerRoadmap = () => {
  const { t, pick, locale } = useLocale();

  return (
    <div id="career" className="bg-band py-9.5 lg:py-26">
      <Container>
        <SectionHeader
          title={t("home:about.career.title")}
          accent={t("home:about.career.accent")}
          as="h3"
        >
          <p className="max-w-100 text-muted-foreground">{t("home:about.careerHint")}</p>
        </SectionHeader>

        <Reveal from="left">
          <Accordion
            initialRow={timelineInfo[0].company}
            className="rounded-panel border bg-card px-4.5 py-2 lg:px-8 lg:py-4 dark:bg-background"
          >
            {timelineInfo.map((item) => (
              <AccordionItem
                key={item.company}
                value={item.company}
                // The line and the dot of the timeline.
                className="relative border-t-0 pl-7 before:absolute before:inset-y-0 before:left-1 before:w-px before:bg-rule after:absolute after:top-7 after:left-0 after:size-2.25 after:rounded-full after:bg-brand-ink first:before:top-7 last:before:bottom-auto last:before:h-7"
              >
                <AccordionTrigger headingAs="h4" className="py-4.5">
                  <span className="flex grow flex-col items-start gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                    <span className="grid gap-0.5">
                      <span className="text-title">{item.position}</span>
                      <span className="text-compact font-normal">{item.company}</span>
                      <span className="text-sm font-normal text-muted-foreground">
                        {formatPeriod(item, locale, t("home:about.present"))}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-band px-3 py-1 text-xs">
                      {pick(item.industry)}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pt-1">
                  <CareerDetails item={item} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </div>
  );
};
