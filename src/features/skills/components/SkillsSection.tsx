"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Container } from "@/common/components/Container";
import { FilterPills } from "@/common/components/FilterPills";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/common/components/SectionHeader";
import { skillsData } from "@/common/data/skills";
import { useLocale } from "@/common/i18n/useLocale";
import { DURATION, EASE_STANDARD } from "@/common/lib/motion";
import { SkillCard } from "./SkillCard";

const CATEGORIES = ["all", "language", "frontend", "backend", "other"] as const;

export const SkillsSection = () => {
  const { t } = useLocale();
  const [category, setCategory] = useState("all");
  const options = CATEGORIES.map((value) => ({ value, label: t(`home:skills.${value}`) }));
  const skills = skillsData.filter((skill) => category === "all" || skill.category === category);

  return (
    <section id="skills" className="bg-band py-9.5 lg:py-26">
      <Container>
        <SectionHeader
          title={t("home:skills.heading.title")}
          accent={t("home:skills.heading.accent")}
        >
          <FilterPills
            label={t("home:skills.filterLabel")}
            options={options}
            selected={[category]}
            onToggle={setCategory}
          />
        </SectionHeader>
        <p aria-live="polite" className="sr-only">
          {t("home:skills.results", {
            filter: options.find(({ value }) => value === category)?.label,
            count: skills.length,
          })}
        </p>
        <Reveal>
          <ul className="grid grid-cols-2 gap-1.5 large-text:grid-cols-1 md:grid-cols-4 md:gap-2.5 xl:grid-cols-6">
            {skills.map((skill) => (
              <motion.li
                key={skill.id}
                layout="position"
                transition={{ duration: DURATION.base, ease: EASE_STANDARD }}
              >
                <SkillCard skill={skill} />
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
};
