"use client";

import { Container } from "@/common/components/Container";
import { SectionHeading } from "@/common/components/SectionHeading";
import { useLocale } from "@/common/i18n/useLocale";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/common/ui/accordion";
import { faqItems } from "../data/faq";

export const FaqSection = () => {
  const { t, pick } = useLocale();

  if (faqItems.length === 0) return null;

  return (
    <section id="faq" className="py-9.5 lg:pt-15 lg:pb-26">
      <Container className="grid grid-cols-1 gap-6.5 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <SectionHeading
            title={t("home:faq.heading.title")}
            accent={t("home:faq.heading.accent")}
            className="lg:sticky lg:top-28"
          />
        </div>
        <Accordion initialRow={faqItems[0].id}>
          {faqItems.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="mb-2.5 rounded-card border-t-0 bg-band px-4.5 last:mb-0 lg:px-6"
            >
              <AccordionTrigger className="py-4 text-title large-text:text-base lg:py-5.25">
                {pick(item.question)}
              </AccordionTrigger>
              <AccordionContent className="pr-12 text-muted-foreground">
                {pick(item.answer)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};
