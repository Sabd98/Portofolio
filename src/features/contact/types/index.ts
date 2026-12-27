export type ContactDraft = { name: string; message: string };

export type ContactField = keyof ContactDraft;

/** Codes, not texts, so a visible error follows the active language. */
export type ContactErrorCode = "name_required" | "message_required" | "message_too_long";

export type SendChannel = "whatsapp" | "email";

/** Email goes to Gmail on computers and to the visitor's email app on phones and tablets. */
export type SendApp = "whatsapp" | "gmail" | "emailApp";

/** Why the app did not open. Without an error, the site still cannot know if the message was sent. */
export type SendError = "blocked" | "offline";
