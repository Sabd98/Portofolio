"use client";

import Link from "next/link";
import { Container } from "@/common/components/Container";
import { EmailLink } from "@/common/components/EmailLink";
import { SocialLinks } from "@/common/components/SocialLinks";
import { contactInfo, mailtoUrl, whatsappUrl } from "@/common/data/contact";
import { favoriteProjects } from "@/common/data/featuredProjects";
import { BaseInfo } from "@/common/data/profile";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { navLinks } from "./navLinks";
import { Wordmark } from "./Wordmark";

const LINK = "inline-block py-1 underline-offset-4 hover:underline";

type ColumnProps = {
  title: string;
  /** Takes the full width on phones, with the links in two columns. */
  isWide?: boolean;
  children: React.ReactNode;
};

const Column = ({ title, isWide, children }: ColumnProps) => (
  <div className={cn(isWide && "max-lg:col-span-2")}>
    <h2 className="mb-2 text-sm font-semibold text-brand-ink">{title}</h2>
    <ul className={cn("text-sm lg:text-compact", isWide && "max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-5")}>
      {children}
    </ul>
  </div>
);

export const Footer = ({ year }: { year: number }) => {
  const { t, pick } = useLocale();

  return (
    <footer className="overflow-hidden border-t bg-band">
      <Container>
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 pt-10 pb-6.5 lg:grid-cols-[minmax(0,1.7fr)_1fr_1.25fr_1.25fr] lg:gap-10 lg:pt-13 lg:pb-9">
          <div className="col-span-2 lg:col-span-1">
            <Wordmark />
            <EmailLink className="mt-3.5" />
            <SocialLinks className="mt-3" />
          </div>
          <Column title={t("common:footer.navigation")}>
            {navLinks
              .filter((link) => link.key !== "contact")
              .map((link) => (
                <li key={link.key}>
                  <Link href={link.href} className={LINK}>
                    {t(`common:nav.${link.key}`)}
                  </Link>
                </li>
              ))}
          </Column>
          <Column title={t("common:nav.projects")}>
            {favoriteProjects.map((project) => (
              <li key={project.id}>
                <Link href={`/project#project-${project.id}`} className={LINK}>
                  {project.title}
                </Link>
              </li>
            ))}
          </Column>
          <Column title={t("common:nav.contact")} isWide>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                {t("contact:whatsapp")}
                <span className="sr-only"> ({t("common:ui.newTab")})</span>
              </a>
            </li>
            <li>
              <a href={mailtoUrl} className={LINK}>
                {t("contact:email")}
              </a>
            </li>
            <li>
              <a href={BaseInfo.cv.href} download={BaseInfo.cv.fileName} className={LINK}>
                {t("home:hero.downloadCv")}
              </a>
            </li>
            <li className="py-1">{pick(contactInfo.address)}</li>
          </Column>
        </div>
        <div className="flex justify-between gap-4 border-t border-rule py-4.5 text-sm text-muted-foreground">
          <p>
            © {year} {BaseInfo.name}. {t("common:footer.rights")}
          </p>
          <p className="max-lg:hidden">{pick(BaseInfo.roles)[0]}</p>
        </div>
      </Container>
      {/* Cut off at the bottom on purpose. */}
      <div
        aria-hidden
        className="h-[9.2vw] overflow-hidden pt-[1.4vw] text-center text-[13.4vw] leading-[0.8] font-semibold tracking-[-0.055em] whitespace-nowrap text-ghost select-none"
      >
        {BaseInfo.name}
      </div>
    </footer>
  );
};
