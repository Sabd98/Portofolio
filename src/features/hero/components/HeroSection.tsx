"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { TypewriterText } from "@/common/components/TypewriterText";
import { BaseInfo } from "@/common/data/profile";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Button, ButtonIcon } from "@/common/ui/button";
import { CurrentRole } from "./CurrentRole";
import { HeroPortrait } from "./HeroPortrait";

const ENTRANCE =
  "animate-in fade-in slide-in-from-bottom-3 fill-mode-backwards duration-500 ease-standard motion-reduce:animate-none";

export const HeroSection = () => {
  const { t, pick } = useLocale();

  return (
    <section id="home" className="px-3 pt-3">
      <div className="relative mx-auto grid grid-cols-1 max-w-[1400px] overflow-hidden rounded-panel bg-muted lg:min-h-[min(46rem,calc(100dvh-1.5rem))] lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center px-6 pt-28 md:px-12 lg:py-28 xl:pl-16">
          <h1 className={cn("text-display tracking-tighter", ENTRANCE)}>{BaseInfo.name}</h1>
          <p className={cn("mt-4 text-h3 tracking-tight delay-100", ENTRANCE)}>
            <TypewriterText texts={pick(BaseInfo.roles)} />
          </p>
          <p className={cn("mt-5 max-w-md text-lead delay-200", ENTRANCE)}>
            {pick(BaseInfo.description)}
          </p>
          <div className={cn("mt-8 flex flex-wrap gap-3 delay-300", ENTRANCE)}>
            <Button asChild>
              <Link href="/project">
                {t("common:ui.viewProjects")}
                <ButtonIcon>
                  <FaArrowRight className="size-3.5" />
                </ButtonIcon>
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href={BaseInfo.cv.href} download={BaseInfo.cv.fileName}>
                {t("home:hero.downloadCv")}
              </a>
            </Button>
          </div>
        </div>

        <div className="relative h-96 sm:h-120 lg:mt-14 lg:h-auto">
          <HeroPortrait />
          <CurrentRole />
        </div>
      </div>
    </section>
  );
};
