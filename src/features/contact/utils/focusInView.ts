/** Plain `focus()` does not scroll reliably while the page uses `scroll-behavior: smooth`. */
export const focusInView = (element: HTMLElement | null, block: ScrollLogicalPosition = "center") => {
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block, behavior: "instant" });
};
