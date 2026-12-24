/** Plain `focus()` does not scroll reliably while the page uses `scroll-behavior: smooth`. */
export const focusInView = (element: HTMLElement | null) => {
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block: "center", behavior: "instant" });
};
