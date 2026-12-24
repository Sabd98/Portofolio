import { AboutSection } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { FaqSection } from "@/features/faq";
import { HeroSection } from "@/features/hero";
import { ServicesSection } from "@/features/services";
import { SkillsSection } from "@/features/skills";
import { StatsSection } from "@/features/stats";
import { WorkSection } from "@/features/projects";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <SkillsSection />
      <WorkSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
