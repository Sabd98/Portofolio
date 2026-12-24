"use client";

import { SectionHeading } from "@/common/components/SectionHeading";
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
import { TimelineProgress } from "./TimelineProgress";

export const CareerRoadmap = () => {
  const { t, locale } = useLocale();

  return (
    <div className="mt-20 md:mt-28">
      <SectionHeading
        title={t("home:about.career.title")}
        accent={t("home:about.career.accent")}
        as="h3"
      />
      <p className="mt-3 text-muted-foreground">{t("home:about.careerHint")}</p>

      <div className="relative mt-8 pl-6 md:pl-8">
        <TimelineProgress />
        {/* Several rows can stay open: closing one above the tapped row would move the page. */}
        <Accordion type="multiple" defaultValue={timelineInfo.slice(0, 1).map((item) => item.company)}>
          {timelineInfo.map((item) => (
            <AccordionItem key={item.company} value={item.company}>
              <AccordionTrigger headingAs="h4">
                <span className="grid gap-1 md:grid-cols-[14rem_1fr] md:items-baseline md:gap-6">
                  <span className="font-normal text-muted-foreground">
                    {formatPeriod(item, locale, t("home:about.present"))}
                  </span>
                  <span>
                    <span className="block text-title">{item.company}</span>
                    <span className="block font-normal text-muted-foreground">{item.position}</span>
                  </span>
                </span>
              </AccordionTrigger>
              {/* 62 = the period column plus its gap, so details line up with the company name. */}
              <AccordionContent className="md:pl-62">
                <CareerDetails item={item} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};
