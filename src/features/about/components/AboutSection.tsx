"use client";

import { Container } from "@/common/components/Container";
import { SectionHeading } from "@/common/components/SectionHeading";
import { TypewriterText } from "@/common/components/TypewriterText";
import { useLocale } from "@/common/i18n/useLocale";
import { aboutInfo } from "../data/about";
import { CareerRoadmap } from "./CareerRoadmap";
import { Stats } from "./Stats";

/** `experienceYears` comes from the server, so it matches the page that was built. */
export const AboutSection = ({ experienceYears }: { experienceYears: number }) => {
  const { t, pick } = useLocale();

  return (
    <section id="about">
      <Container className="py-9.5 lg:py-26">
        <div className="grid grid-cols-1 gap-6.5 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                title={t("home:about.heading.title")}
                accent={t("home:about.heading.accent")}
              />
              <p className="mt-3.5 text-[1.1875rem] text-muted-foreground">
                <TypewriterText texts={aboutInfo.titles} />
              </p>
            </div>
          </div>
          <p className="text-lead text-pretty">{pick(aboutInfo.description)}</p>
        </div>
        <Stats experienceYears={experienceYears} />
      </Container>
      <CareerRoadmap />
    </section>
  );
};
