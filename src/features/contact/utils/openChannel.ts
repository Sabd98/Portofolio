import type { SendOutcome } from "../types";

/** Must run directly in the event handler, otherwise browsers block the new tab. */
export const openWhatsapp = (url: string): SendOutcome => {
  if (!navigator.onLine) return "offline";

  // With "noopener" the result is always null, which would look like a blocked tab.
  const tab = window.open(url, "_blank");
  if (!tab) return "blocked";

  tab.opener = null;
  return "opened";
};

export const openEmail = (url: string): SendOutcome => {
  window.location.href = url;
  return "email";
};
