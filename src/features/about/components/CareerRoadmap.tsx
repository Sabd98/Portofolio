"use client";

import { Container } from "@/common/components/Container";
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
  const { t, locale } = useLocale();

  return (
    <div className="bg-band py-9.5 lg:py-26">
      <Container>
        <SectionHeader
          title={t("home:about.career.title")}
          accent={t("home:about.career.accent")}
          as="h3"
        >
          <p className="max-w-100 text-muted-foreground">{t("home:about.careerHint")}</p>
        </SectionHeader>

        <Accordion initialRow={timelineInfo[0].company}>
          {timelineInfo.map((item) => (
            <AccordionItem key={item.company} value={item.company} className="border-rule">
              <AccordionTrigger headingAs="h4" className="py-5 lg:gap-6 lg:py-6">
                <span className="grid grow gap-0.5 lg:grid-cols-[13.125rem_1fr_auto] lg:items-center lg:gap-6">
                  <span className="text-compact font-normal text-muted-foreground">
                    {formatPeriod(item, locale, t("home:about.present"))}
                  </span>
                  <span className="text-h3">{item.position}</span>
                  <span className="text-title font-normal">{item.company}</span>
                </span>
              </AccordionTrigger>
              {/* 58.5 = the period column plus its gap, so details line up with the position. */}
              <AccordionContent className="pb-7 lg:pt-1 lg:pb-9 lg:pl-58.5">
                <CareerDetails item={item} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </div>
  );
};
