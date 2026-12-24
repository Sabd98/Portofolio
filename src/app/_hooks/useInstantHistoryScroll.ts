import { useEffect } from "react";

/**
 * Back and Forward jump straight to the saved position. Without this, the browser follows
 * `scroll-behavior: smooth` and scrolls there from the top. The next click makes scrolling smooth again.
 */
export const useInstantHistoryScroll = () => {
  useEffect(() => {
    const { style } = document.documentElement;
    const setInstant = () => {
      style.scrollBehavior = "auto";
    };
    const resetToStylesheet = () => {
      style.scrollBehavior = "";
    };

    window.addEventListener("popstate", setInstant);
    window.addEventListener("click", resetToStylesheet, true);
    return () => {
      window.removeEventListener("popstate", setInstant);
      window.removeEventListener("click", resetToStylesheet, true);
    };
  }, []);
};
