import { useEffect } from "react";
import { ScrollTrigger } from "@/common/lib/gsap";

const SETTLE_MS = 100;

/**
 * Recalculates scroll positions when the page changes height, for example when a career or FAQ row
 * opens, or when a skill filter leaves fewer rows.
 */
export const useRefreshOnPageResize = () => {
  useEffect(() => {
    const page = document.querySelector("main");
    if (!page) return;
    let timer: ReturnType<typeof setTimeout>;

    // Not `ScrollTrigger.refresh()`: that one scrolls the page to 0 and back, which stops a smooth
    // scroll that has just started.
    const refreshTriggers = () =>
      ScrollTrigger.getAll().forEach((trigger) => {
        trigger.refresh();
        trigger.update();
      });

    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(refreshTriggers, SETTLE_MS);
    });
    observer.observe(page);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);
};
