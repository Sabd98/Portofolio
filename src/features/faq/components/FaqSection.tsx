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
    <section id="faq" className="py-16 md:py-24">
      <Container className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <SectionHeading
            title={t("home:faq.heading.title")}
            accent={t("home:faq.heading.accent")}
            className="lg:sticky lg:top-28"
          />
        </div>
        <Accordion type="multiple" defaultValue={[faqItems[0].id]} className="lg:col-span-3">
          {faqItems.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-title large-text:text-base">
                {pick(item.question)}
              </AccordionTrigger>
              <AccordionContent className="max-w-prose text-muted-foreground">
                {pick(item.answer)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};
