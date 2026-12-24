import type { IconType } from "react-icons";

export type ContactChannel = {
  id: "whatsapp" | "address" | "instagram" | "facebook" | "github";
  icon: IconType;
  value: string;
  /** Omitted when the channel is plain information, such as the address. */
  href?: string;
};

export type ContactDraft = { name: string; message: string };

export type ContactField = keyof ContactDraft;

/** Codes, not texts, so a visible error follows the active language. */
export type ContactErrorCode = "name_required" | "message_required" | "message_too_long";

export type SendChannel = "whatsapp" | "email";

/** What happened after a send attempt. None of these mean that the message was delivered. */
export type SendOutcome = "opened" | "blocked" | "offline" | "email";
