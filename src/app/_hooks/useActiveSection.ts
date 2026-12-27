"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section that crosses a line 35% from the top of the viewport.
 * Returns null when no section is there, for example on other routes.
 * `sectionIds` must be a stable reference.
 */
export const useActiveSection = (sectionIds: readonly string[], enabled: boolean) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const { id } = entry.target;
          if (entry.isIntersecting) setActiveId(id);
          else setActiveId((current) => (current === id ? null : current));
        });
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => {
      observer.disconnect();
      setActiveId(null);
    };
  }, [sectionIds, enabled]);

  return activeId;
};
