"use client";

import { useRef } from "react";
import { SmartImage } from "@/common/components/SmartImage";
import { BaseInfo } from "@/common/data/profile";
import { gsap, useGSAP } from "@/common/lib/gsap";
import { cn } from "@/common/lib/utils";

const DESKTOP_WITH_MOTION = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";

/** Cutout portrait that stands on the bottom edge of the hero and sinks behind it while scrolling. */
export const HeroPortrait = ({ className }: { className?: string }) => {
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(DESKTOP_WITH_MOTION, () => {
      gsap.to(imageRef.current, {
        y: 80,
        ease: "none",
        scrollTrigger: { trigger: "#home", start: 0, end: "bottom top", scrub: true },
      });
    });
  });

  return (
    <div className={cn("pointer-events-none", className)}>
      <div ref={imageRef}>
        <SmartImage
          src={BaseInfo.profilePic}
          alt={BaseInfo.name}
          loading="preload"
          isCutout
          className="aspect-1200/966"
        />
      </div>
    </div>
  );
};
