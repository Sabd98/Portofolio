"use client";

import { useRef } from "react";
import { Container } from "@/common/components/Container";
import { SectionHeading } from "@/common/components/SectionHeading";
import { TypewriterText } from "@/common/components/TypewriterText";
import { useLocale } from "@/common/i18n/useLocale";
import { aboutInfo } from "../data/about";
import { useRefreshScrollTrigger } from "../hooks/useRefreshScrollTrigger";
import { CareerRoadmap } from "./CareerRoadmap";
import { Quote } from "./Quote";

export const AboutSection = () => {
  const { t, pick } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  useRefreshScrollTrigger(sectionRef);

  return (
    <section ref={sectionRef} id="about" className="py-16 md:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <SectionHeading
              title={t("home:about.heading.title")}
              accent={t("home:about.heading.accent")}
            />
            <p className="mt-3 text-muted-foreground">
              <TypewriterText texts={aboutInfo.titles} />
            </p>
          </div>
          <p className="text-lead text-pretty">{pick(aboutInfo.description)}</p>
        </div>

        <CareerRoadmap />
        <Quote />
      </Container>
    </section>
  );
};
