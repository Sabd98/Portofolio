"use client";

import { Container } from "@/common/components/Container";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeading } from "@/common/components/SectionHeading";
import { useLocale } from "@/common/i18n/useLocale";
import { services } from "../data/services";
import type { Service } from "../types";
import { ServiceCard } from "./ServiceCard";

const cardSpans: Record<Service["id"], string> = {
  fullstack: "lg:col-span-7",
  frontend: "lg:col-span-5",
  backend: "md:col-span-2 lg:col-span-4",
  ai: "md:col-span-2 lg:col-span-8",
};

export const ServicesSection = () => {
  const { t } = useLocale();

  return (
    <section id="services" className="py-16 md:py-24">
      <Container>
        <SectionHeading
          title={t("home:services.heading.title")}
          accent={t("home:services.heading.accent")}
        />
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service) => (
            <Reveal key={service.id} className={cardSpans[service.id]}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
