import type { SendApp, SendChannel, SendError } from "../types";

/** An iPad reports itself as a Mac, but no Mac has a touch screen. */
const isMobile = () =>
  /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/** On mobile a Gmail link opens the inbox and drops the message, so those use the email app. */
export const getApp = (channel: SendChannel): SendApp => {
  if (channel === "whatsapp") return "whatsapp";
  return isMobile() ? "emailApp" : "gmail";
};

/** Must run directly in the event handler, otherwise browsers block the new tab. */
export const openApp = (app: SendApp, url: string): SendError | null => {
  if (app === "emailApp") {
    window.location.href = url;
    return null;
  }
  if (!navigator.onLine) return "offline";

  // With "noopener" the result is always null, which would look like a blocked tab.
  const tab = window.open(url, "_blank");
  if (!tab) return "blocked";

  tab.opener = null;
  return null;
};
