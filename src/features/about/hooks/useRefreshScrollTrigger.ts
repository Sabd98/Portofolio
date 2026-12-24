import { type RefObject, useEffect } from "react";
import { ScrollTrigger } from "@/common/lib/gsap";

const SETTLE_MS = 100;

/** Recalculates scroll positions after the element changes height, for example when a row opens. */
export const useRefreshScrollTrigger = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!ref.current) return;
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
    observer.observe(ref.current);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ref]);
};
