import type { ContactDraft, ContactErrorCode, ContactField } from "../types";

export const MESSAGE_LIMIT = 1000;
export const MESSAGE_WARNING = 900;

export const validateField = (field: ContactField, draft: ContactDraft): ContactErrorCode | null => {
  if (field === "name") return draft.name.trim() ? null : "name_required";
  if (!draft.message.trim()) return "message_required";
  return draft.message.length > MESSAGE_LIMIT ? "message_too_long" : null;
};
