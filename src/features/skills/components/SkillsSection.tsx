"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Container } from "@/common/components/Container";
import { FilterPills } from "@/common/components/FilterPills";
import { SectionHeading } from "@/common/components/SectionHeading";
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
    <section id="skills" className="py-16 md:py-24">
      <Container>
        <SectionHeading
          title={t("home:skills.heading.title")}
          accent={t("home:skills.heading.accent")}
        />
        <FilterPills
          label={t("home:skills.filterLabel")}
          options={options}
          selected={[category]}
          onToggle={setCategory}
          className="mt-6"
        />
        <p aria-live="polite" className="sr-only">
          {t("home:skills.results", {
            filter: options.find(({ value }) => value === category)?.label,
            count: skills.length,
          })}
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 large-text:grid-cols-1 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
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
      </Container>
    </section>
  );
};
