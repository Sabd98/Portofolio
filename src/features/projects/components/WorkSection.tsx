"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Container } from "@/common/components/Container";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeading } from "@/common/components/SectionHeading";
import { mainProjectData } from "@/common/data/featuredProjects";
import { useLocale } from "@/common/i18n/useLocale";
import { Button, ButtonIcon } from "@/common/ui/button";
import { FeaturedProjectCard } from "./FeaturedProjectCard";

const [lead, ...others] = mainProjectData.filter((project) => project.image).slice(0, 3);

/** Home preview of `/project`: one large project and two smaller ones. */
export const WorkSection = () => {
  const { t } = useLocale();

  return (
    <section id="work" className="py-16 md:py-24">
      <Container>
        <SectionHeading title={t("projects:heading.title")} accent={t("projects:heading.accent")} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <FeaturedProjectCard
              project={lead}
              as="h3"
              imageClassName="aspect-2/1 md:aspect-21/9"
            />
          </Reveal>
          {others.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <FeaturedProjectCard project={project} as="h3" />
            </Reveal>
          ))}
        </div>
        <Button asChild className="mt-10">
          <Link href="/project">
            {t("common:ui.viewProjects")}
            <ButtonIcon>
              <FaArrowRight />
            </ButtonIcon>
          </Link>
        </Button>
      </Container>
    </section>
  );
};
