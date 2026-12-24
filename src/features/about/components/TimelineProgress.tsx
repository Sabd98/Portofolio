"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/common/lib/gsap";

/** Vertical line that fills while its parent scrolls past. Full when motion is reduced. */
export const TimelineProgress = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(fillRef.current, {
        scaleY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top 60%",
          end: "bottom 60%",
          scrub: true,
        },
      });
    });
  });

  return (
    <div
      ref={trackRef}
      aria-hidden
      className="absolute inset-y-0 left-0 w-0.5 overflow-hidden rounded-full bg-border"
    >
      <div ref={fillRef} className="size-full origin-top bg-brand-ink" />
    </div>
  );
};
