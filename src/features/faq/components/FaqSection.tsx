"use client";

import { FiArrowRight, FiHelpCircle, FiInfo } from "react-icons/fi";
import { Container } from "@/common/components/Container";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeading } from "@/common/components/SectionHeading";
import { useLocale } from "@/common/i18n/useLocale";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/common/ui/accordion";
import { Button } from "@/common/ui/button";
import { faqItems } from "../data/faq";

export const FaqSection = () => {
  const { t, pick } = useLocale();

  if (faqItems.length === 0) return null;

  return (
    <section id="faq" className="overflow-x-clip py-9.5 lg:pt-15 lg:pb-26">
      <Container className="grid grid-cols-1 gap-7.5 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-28">
            <Reveal from="left">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-band px-3.5 py-1.5 text-sm font-semibold">
                <FiHelpCircle aria-hidden className="size-4.5" />
                {t("home:faq.badge")}
              </p>
              <SectionHeading
                title={t("home:faq.heading.title")}
                accent={t("home:faq.heading.accent")}
              />
              <p className="mt-4 max-w-100 text-lg text-muted-foreground">
                {t("home:faq.description")}
              </p>
              <div className="relative mt-6 flex flex-wrap items-center gap-x-3 pt-4 text-sm before:absolute before:top-0 before:left-0 before:h-px before:w-24 before:bg-rule lg:mt-8">
                <FiInfo aria-hidden className="size-5" />
                <span className="text-muted-foreground">{t("home:faq.more")}</span>
                <Button asChild variant="link">
                  <a href="#contact">
                    {t("home:faq.reachOut")}
                    <FiArrowRight aria-hidden className="size-4" />
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
        <Accordion initialRow={faqItems[0].id} className="grid grid-cols-1 content-start gap-2.5">
          {faqItems.map(({ id, icon: Icon, question, answer }, index) => (
            <Reveal key={id} delay={index * 0.06}>
              <AccordionItem
                value={id}
                className="rounded-card border border-transparent bg-band px-4.5 transition-colors data-[state=open]:border-brand-ink max-lg:group-data-pristine/accordion:border-transparent lg:px-6"
              >
                <AccordionTrigger className="py-4 text-title large-text:text-base lg:py-5.25">
                  <span className="flex items-center gap-4 lg:gap-6">
                    <Icon aria-hidden className="size-5.5 shrink-0" />
                    {pick(question)}
                  </span>
                </AccordionTrigger>
                {/* The left padding is the icon plus its gap, so the answer lines up with the question. */}
                <AccordionContent className="pl-9.5 text-muted-foreground lg:pr-12 lg:pl-11.5">
                  {pick(answer)}
                </AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};
