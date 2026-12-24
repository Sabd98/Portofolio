"use client";

import { Container } from "@/common/components/Container";
import { SectionHeading } from "@/common/components/SectionHeading";
import { useLocale } from "@/common/i18n/useLocale";
import { contactData, mailtoUrl } from "../data/channels";
import { ContactCard } from "./ContactCard";
import { ContactChannels } from "./ContactChannels";

const TITLE_ID = "contact-title";
const [emailUser, emailDomain] = contactData.email.split("@");

export const ContactSection = () => {
  const { t } = useLocale();

  return (
    <section id="contact" className="py-16 md:py-24">
      <Container className="px-3 md:px-8">
        <div className="rounded-panel bg-muted px-4 py-10 md:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div id={TITLE_ID}>
                <SectionHeading
                  title={t("contact:heading.title")}
                  accent={t("contact:heading.accent")}
                />
              </div>
              <p className="mt-4 max-w-prose text-lead text-muted-foreground">
                {t("contact:description")}
              </p>
              <a
                href={mailtoUrl}
                className="mt-6 inline-block py-2 text-h3 wrap-anywhere text-brand-ink underline-offset-4 hover:underline"
              >
                {/* On narrow screens the address breaks at the @ sign. */}
                {emailUser}@<wbr />
                {emailDomain}
              </a>
            </div>
            <ContactCard titleId={TITLE_ID} />
          </div>
          <div className="mt-12">
            <ContactChannels />
          </div>
        </div>
      </Container>
    </section>
  );
};
