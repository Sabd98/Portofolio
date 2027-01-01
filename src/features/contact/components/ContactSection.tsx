"use client";

import { Container } from "@/common/components/Container";
import { EmailLink } from "@/common/components/EmailLink";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeading } from "@/common/components/SectionHeading";
import { useLocale } from "@/common/i18n/useLocale";
import { ContactChannels } from "./ContactChannels";
import { ContactForm } from "./ContactForm";

const TITLE_ID = "contact-title";

export const ContactSection = () => {
  const { t } = useLocale();

  return (
    <section id="contact" className="overflow-x-clip pb-11 lg:pb-22">
      <Container className="px-3">
        <div className="grid grid-cols-1 gap-6.5 rounded-panel bg-band px-5 py-8 lg:grid-cols-2 lg:gap-16 lg:p-15">
          <div>
            {/* Follows the scroll until it is level with the bottom of the form. */}
            <div className="lg:sticky lg:top-28">
              <Reveal from="left">
                <div id={TITLE_ID}>
                  <SectionHeading
                    title={t("contact:heading.title")}
                    accent={t("contact:heading.accent")}
                  />
                </div>
                <p className="mt-4 max-w-105 text-lg text-muted-foreground">
                  {t("contact:description")}
                </p>
                <EmailLink className="mt-5 lg:mt-6.5" />
                <ContactChannels />
              </Reveal>
            </div>
          </div>
          <Reveal from="right">
            <ContactForm titleId={TITLE_ID} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
