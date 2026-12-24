import { useState, useSyncExternalStore } from "react";
import { useLocale } from "@/common/i18n/useLocale";
import type { ContactDraft, ContactErrorCode, ContactField, SendChannel, SendOutcome } from "../types";
import { buildEmailLink, buildMessage, buildWhatsappLink } from "../utils/contactLinks";
import { draftStore } from "../utils/draftStore";
import { focusInView } from "../utils/focusInView";
import { openEmail, openWhatsapp } from "../utils/openChannel";
import { validateField } from "../utils/validateDraft";

const FIELDS: ContactField[] = ["name", "message"];

/** `corrected` fields were wrong before, so they are checked again on blur. */
type FieldStatus = "untouched" | "invalid" | "corrected";

export const useContactForm = () => {
  const { t } = useLocale();
  const draft = useSyncExternalStore(draftStore.subscribe, draftStore.get, draftStore.getServer);
  const [statuses, setStatuses] = useState<Record<ContactField, FieldStatus>>({
    name: "untouched",
    message: "untouched",
  });
  const [outcome, setOutcome] = useState<SendOutcome | null>(null);
  const [attempts, setAttempts] = useState(0);

  const name = draft.name.trim();
  const text = buildMessage(t("contact:outgoing.greeting", { name }), draft.message);
  const links: Record<SendChannel, string> = {
    whatsapp: buildWhatsappLink(text),
    email: buildEmailLink(t("contact:outgoing.subject", { name }), text),
  };

  const getError = (field: ContactField): ContactErrorCode | null =>
    statuses[field] === "invalid" ? validateField(field, draft) : null;

  const setStatus = (field: ContactField, status: FieldStatus) =>
    setStatuses((previous) => ({ ...previous, [field]: status }));

  const changeField = (field: ContactField, value: string) => {
    const next: ContactDraft = { ...draft, [field]: value };
    draftStore.set(next);
    if (statuses[field] === "invalid" && !validateField(field, next)) setStatus(field, "corrected");
  };

  const blurField = (field: ContactField) => {
    if (statuses[field] === "corrected" && validateField(field, draft)) setStatus(field, "invalid");
  };

  const showOutcome = (next: SendOutcome) => {
    setOutcome(next);
    setAttempts((count) => count + 1);
  };

  const send = (channel: SendChannel) =>
    showOutcome(channel === "email" ? openEmail(links.email) : openWhatsapp(links.whatsapp));

  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const invalidFields = FIELDS.filter((field) => validateField(field, draft));
    if (invalidFields.length > 0) {
      invalidFields.forEach((field) => setStatus(field, "invalid"));
      const firstInvalid = event.currentTarget.elements.namedItem(invalidFields[0]);
      if (firstInvalid instanceof HTMLElement) focusInView(firstInvalid);
      return;
    }

    const submitter = event.nativeEvent.submitter as HTMLButtonElement | null;
    send(submitter?.value === "email" ? "email" : "whatsapp");
  };

  /** The panel link opens the app by itself. This stops WhatsApp when offline and updates the panel. */
  const reopen = (event: React.MouseEvent) => {
    if (outcome === "email") return showOutcome("email");
    if (!navigator.onLine) event.preventDefault();
    showOutcome(navigator.onLine ? "opened" : "offline");
  };

  return {
    draft,
    errors: { name: getError("name"), message: getError("message") },
    outcome,
    attempts,
    text,
    links,
    changeField,
    blurField,
    submit,
    send,
    reopen,
    edit: () => setOutcome(null),
  };
};
