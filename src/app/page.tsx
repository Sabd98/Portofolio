import { AboutSection, countExperienceYears } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { FaqSection } from "@/features/faq";
import { HeroSection } from "@/features/hero";
import { ServicesSection } from "@/features/services";
import { SkillsSection } from "@/features/skills";
import { WorkSection } from "@/features/projects";
import { QuoteSection } from "@/features/quote";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection experienceYears={countExperienceYears(new Date())} />
      <ServicesSection />
      <SkillsSection />
      <WorkSection />
      <FaqSection />
      <QuoteSection />
      <ContactSection />
    </>
  );
}
