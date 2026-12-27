"use client";

import { type RefObject, useEffect, useState } from "react";

/**
 * True while the marker at the top of the page is on screen. The marker's height sets how far
 * the visitor can scroll before it turns false.
 * Unlike `useInView`, it also reports a page that loads already scrolled, as after a refresh.
 */
export const useIsAtPageTop = (markerRef: RefObject<HTMLElement | null>) => {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    // An observer always reports once when it starts. The last entry is the newest.
    const observer = new IntersectionObserver((entries) =>
      setIsAtTop(entries[entries.length - 1].isIntersecting),
    );
    observer.observe(marker);
    return () => observer.disconnect();
  }, [markerRef]);

  return isAtTop;
};
