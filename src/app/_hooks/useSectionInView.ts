"use client";

import { useEffect, useState } from "react";

/** True while any part of the section with this id is on screen. */
export const useSectionInView = (sectionId: string, enabled: boolean) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const section = enabled ? document.getElementById(sectionId) : null;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting));
    observer.observe(section);
    return () => {
      observer.disconnect();
      setIsInView(false);
    };
  }, [sectionId, enabled]);

  return isInView;
};
