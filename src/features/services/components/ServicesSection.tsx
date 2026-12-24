"use client";

import { Container } from "@/common/components/Container";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/common/components/SectionHeader";
import { useLocale } from "@/common/i18n/useLocale";
import { services } from "../data/services";
import { ServiceCard } from "./ServiceCard";

export const ServicesSection = () => {
  const { t } = useLocale();

  return (
    <section id="services" className="py-9.5 lg:py-26">
      <Container>
        <SectionHeader
          title={t("home:services.heading.title")}
          accent={t("home:services.heading.accent")}
        />
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3.5 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
