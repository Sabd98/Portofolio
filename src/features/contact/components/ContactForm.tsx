import { useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useLocale } from "@/common/i18n/useLocale";
import { Button, ButtonIcon } from "@/common/ui/button";
import { Input } from "@/common/ui/input";
import { Label } from "@/common/ui/label";
import { Textarea } from "@/common/ui/textarea";
import type { ContactDraft, ContactErrorCode, ContactField } from "../types";
import { focusInView } from "../utils/focusInView";
import { MESSAGE_LIMIT } from "../utils/validateDraft";
import { FieldError } from "./FieldError";
import { MessageCounter } from "./MessageCounter";

type Props = {
  /** Id of the section heading, which names the form. */
  titleId: string;
  draft: ContactDraft;
  errors: Record<ContactField, ContactErrorCode | null>;
  /** Moves focus to the message when the form comes back after "Edit message". */
  autoFocusMessage: boolean;
  onChange: (field: ContactField, value: string) => void;
  onBlur: (field: ContactField) => void;
  onSubmit: React.SubmitEventHandler<HTMLFormElement>;
};

export const ContactForm = ({
  titleId,
  draft,
  errors,
  autoFocusMessage,
  onChange,
  onBlur,
  onSubmit,
}: Props) => {
  const { t, locale } = useLocale();
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const isMessageEmpty = !draft.message.trim();
  const excess = new Intl.NumberFormat(locale).format(draft.message.length - MESSAGE_LIMIT);

  useEffect(() => {
    if (autoFocusMessage) focusInView(messageRef.current);
  }, [autoFocusMessage]);

  const getErrorText = (code: ContactErrorCode | null) =>
    code && t(`contact:error.${code}`, { excess });

  /** Enter goes on to the message while it is empty. After that, it submits the form as usual. */
  const handleNameKeyDown = (event: React.KeyboardEvent) => {
    // During composition, Enter only confirms the typed characters.
    if (event.key !== "Enter" || event.nativeEvent.isComposing || !isMessageEmpty) return;
    event.preventDefault();
    focusInView(messageRef.current);
  };

  return (
    <form noValidate aria-labelledby={titleId} onSubmit={onSubmit}>
      <p className="text-sm text-muted-foreground">{t("contact:form.required")}</p>

      <div className="mt-5">
        <Label htmlFor="contact-name">{t("contact:form.name")}</Label>
        <Input
          id="contact-name"
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          enterKeyHint={isMessageEmpty ? "next" : "go"}
          value={draft.name}
          onChange={(event) => onChange("name", event.target.value)}
          onKeyDown={handleNameKeyDown}
          onBlur={() => onBlur("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="mt-2 scroll-mt-10"
        />
        <FieldError id="contact-name-error" message={getErrorText(errors.name)} />
      </div>

      <div className="mt-5">
        <Label htmlFor="contact-message">{t("contact:form.message")}</Label>
        <Textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          required
          value={draft.message}
          onChange={(event) => onChange("message", event.target.value)}
          onBlur={() => onBlur("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-help contact-message-error" : "contact-message-help"
          }
          className="mt-2 block scroll-mt-10"
        />
        <div className="mt-2 flex items-start justify-between gap-4 text-sm text-muted-foreground">
          <p id="contact-message-help">{t("contact:form.messageHelp")}</p>
          <MessageCounter length={draft.message.length} />
        </div>
        <FieldError id="contact-message-error" message={getErrorText(errors.message)} />
      </div>

      {/* WhatsApp stays first: Enter in the name field uses the first submit button. */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button type="submit" name="channel" value="whatsapp" className="w-full sm:w-fit">
          {t("contact:form.submitWhatsapp")}
          <ButtonIcon>
            <FaWhatsapp />
          </ButtonIcon>
        </Button>
        <Button
          type="submit"
          name="channel"
          value="email"
          variant="outline"
          className="w-full sm:w-fit"
        >
          {t("contact:form.submitEmail")}
        </Button>
      </div>
    </form>
  );
};
