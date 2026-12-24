"use client";

import { useRef } from "react";
import { SmartImage } from "@/common/components/SmartImage";
import { BaseInfo } from "@/common/data/profile";
import { gsap, useGSAP } from "@/common/lib/gsap";

const DESKTOP_WITH_MOTION = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export const HeroPortrait = () => {
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(DESKTOP_WITH_MOTION, () => {
      gsap.to(imageRef.current, {
        y: -24,
        ease: "none",
        scrollTrigger: { trigger: "#home", start: 0, end: "bottom top", scrub: true },
      });
    });
  });

  return (
    <div className="portrait-fade absolute inset-0 overflow-hidden">
      {/* On desktop the image is 24px taller than the mask, which leaves room for the parallax. */}
      <div ref={imageRef} className="absolute inset-0 lg:-bottom-6">
        <SmartImage
          src={BaseInfo.profilePic}
          alt={BaseInfo.name}
          loading="preload"
          className="size-full"
          imageClassName="object-[50%_20%]"
        />
      </div>
    </div>
  );
};
