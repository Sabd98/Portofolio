"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { Container } from "@/common/components/Container";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/common/components/SectionHeader";
import { favoriteProjects } from "@/common/data/featuredProjects";
import { useLocale } from "@/common/i18n/useLocale";
import { Button, ButtonIcon } from "@/common/ui/button";
import { FeaturedProjectCard } from "./FeaturedProjectCard";

/** Home preview of `/project`. */
export const WorkSection = () => {
  const { t } = useLocale();

  return (
    <section id="work" className="py-9.5 lg:py-26">
      <Container>
        <SectionHeader title={t("projects:heading.title")} accent={t("projects:heading.accent")}>
          <Button asChild>
            <Link href="/project">
              {t("common:ui.viewProjects")}
              <ButtonIcon>
                <FiArrowRight />
              </ButtonIcon>
            </Link>
          </Button>
        </SectionHeader>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {favoriteProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 0.08}>
              <FeaturedProjectCard project={project} as="h3" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
