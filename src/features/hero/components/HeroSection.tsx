"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { Container } from "@/common/components/Container";
import { GhostText } from "@/common/components/GhostText";
import { SocialLinks } from "@/common/components/SocialLinks";
import { TypewriterText } from "@/common/components/TypewriterText";
import { BaseInfo } from "@/common/data/profile";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Button, ButtonIcon } from "@/common/ui/button";
import { CurrentRole } from "./CurrentRole";
import { HeroPortrait } from "./HeroPortrait";

const ENTRANCE =
  "animate-in fade-in slide-in-from-bottom-3 fill-mode-backwards duration-500 ease-standard motion-reduce:animate-none";

const [firstName, ...otherNames] = BaseInfo.name.split(" ");

/**
 * One column on phones. On desktop the text sits in the four corners around the portrait, and the
 * column widths follow the viewport so that they never touch it.
 */
export const HeroSection = () => {
  const { t, pick } = useLocale();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-linear-to-b from-background from-20% to-shade"
    >
      <GhostText
        text={t("home:hero.ghost")}
        className="bottom-37.5 text-[8.125rem] lg:top-50 lg:bottom-auto lg:text-[14.75rem]"
      />
      <Container className="isolate flex flex-col pt-24 lg:grid lg:min-h-[clamp(41.75rem,100svh,48.75rem)] lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_auto_1fr] lg:pt-23">
        <h1 className={cn("text-display lg:mt-6.5 lg:text-[min(6.75rem,7.5vw)]", ENTRANCE)}>
          <span className="block font-normal italic">{firstName} </span>
          {otherNames.join(" ")}
        </h1>
        <p
          className={cn(
            "mt-4 text-role delay-100 lg:col-start-2 lg:row-start-3 lg:mt-0 lg:mb-12 lg:w-[min(18.5rem,20.5vw)] lg:self-end",
            ENTRANCE,
          )}
        >
          <TypewriterText texts={pick(BaseInfo.roles)} />
        </p>
        <p
          className={cn(
            "mt-3.5 text-[1.0625rem] leading-normal delay-200 md:max-w-lg lg:col-start-1 lg:row-start-3 lg:mt-0 lg:mb-13 lg:w-[min(20.625rem,22.9vw)] lg:self-end lg:text-[1.1875rem]",
            ENTRANCE,
          )}
        >
          {pick(BaseInfo.description)}
        </p>
        <div
          className={cn(
            "mt-5.5 flex flex-wrap gap-2.5 delay-300 lg:col-start-1 lg:row-start-2 lg:mt-7.5",
            ENTRANCE,
          )}
        >
          <Button asChild>
            <Link href="/project">
              {t("common:ui.viewProjects")}
              <ButtonIcon>
                <FiArrowRight />
              </ButtonIcon>
            </Link>
          </Button>
          <Button asChild variant="outline">
            <a href={BaseInfo.cv.href} download={BaseInfo.cv.fileName}>
              {t("home:hero.downloadCv")}
            </a>
          </Button>
        </div>
        <div
          className={cn(
            "mt-5.5 flex flex-col-reverse gap-3.5 delay-300 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-10 lg:w-[min(18.5rem,20.5vw)] lg:flex-col lg:justify-start lg:gap-4.5",
            ENTRANCE,
          )}
        >
          <SocialLinks />
          <CurrentRole />
        </div>
        <HeroPortrait className="relative left-1/2 -z-10 mt-2.5 w-[112vw] max-w-175 -translate-x-1/2 lg:absolute lg:bottom-0 lg:mt-0 lg:w-[min(46.375rem,51.5vw,92svh)] lg:max-w-none lg:-translate-x-[52.56%]" />
      </Container>
    </section>
  );
};
