"use client";

import { FiArrowRight } from "react-icons/fi";
import { Container } from "@/common/components/Container";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeading } from "@/common/components/SectionHeading";
import { TypewriterText } from "@/common/components/TypewriterText";
import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";
import { aboutInfo } from "../data/about";
import { CareerRoadmap } from "./CareerRoadmap";
import { Stats } from "./Stats";

/** `experienceYears` comes from the server, so it matches the page that was built. */
export const AboutSection = ({ experienceYears }: { experienceYears: number }) => {
  const { t, pick } = useLocale();

  return (
    <section id="about" className="overflow-x-clip">
      <Container className="py-9.5 lg:py-26">
        <div className="grid grid-cols-1 gap-7.5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-10">
          <Reveal
            from="left"
            className="flex flex-col justify-center rounded-panel bg-band p-6 lg:p-10"
          >
            <SectionHeading
              title={t("home:about.heading.title")}
              accent={t("home:about.heading.accent")}
            />
            <p className="mt-2 text-title font-normal text-muted-foreground">
              <TypewriterText texts={aboutInfo.titles} />
            </p>
            <p className="mt-5 text-pretty">{pick(aboutInfo.description)}</p>
            <Button asChild variant="link" className="mt-3">
              <a href="#career">
                {t("home:about.learnMore")}
                <FiArrowRight aria-hidden className="size-4" />
              </a>
            </Button>
          </Reveal>
          <Stats experienceYears={experienceYears} />
        </div>
      </Container>
      <CareerRoadmap />
    </section>
  );
};
