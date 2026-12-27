import { useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useLocale } from "@/common/i18n/useLocale";
import { Button, ButtonIcon } from "@/common/ui/button";
import { Input } from "@/common/ui/input";
import { Label } from "@/common/ui/label";
import { Textarea } from "@/common/ui/textarea";
import { useContactForm } from "../hooks/useContactForm";
import type { ContactErrorCode } from "../types";
import { focusInView } from "../utils/focusInView";
import { MESSAGE_LIMIT } from "../utils/validateDraft";
import { FieldError } from "./FieldError";
import { MessageCounter } from "./MessageCounter";

type Props = {
  /** Id of the section heading, which names the form. */
  titleId: string;
};

/** A double click must not open the app twice. */
const ignoreRepeatedClick = (event: React.MouseEvent) => {
  if (event.detail > 1) event.preventDefault();
};

export const ContactForm = ({ titleId }: Props) => {
  const { t, locale } = useLocale();
  const { draft, errors, sendError, changeField, blurField, submit } = useContactForm();
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const isMessageEmpty = !draft.message.trim();
  const excess = new Intl.NumberFormat(locale).format(draft.message.length - MESSAGE_LIMIT);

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
    <form
      noValidate
      aria-labelledby={titleId}
      onSubmit={submit}
      className="rounded-3xl bg-card p-5 text-card-foreground lg:p-7 dark:bg-background"
    >
      <p className="text-xs text-muted-foreground">{t("contact:form.required")}</p>

      <div className="mt-3.5">
        <Label htmlFor="contact-name">{t("contact:form.name")}</Label>
        <Input
          id="contact-name"
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          enterKeyHint={isMessageEmpty ? "next" : "go"}
          value={draft.name}
          onChange={(event) => changeField("name", event.target.value)}
          onKeyDown={handleNameKeyDown}
          onBlur={() => blurField("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="mt-2 scroll-mt-10"
        />
        <FieldError id="contact-name-error" message={getErrorText(errors.name)} />
      </div>

      <div className="mt-3.5">
        <Label htmlFor="contact-message">{t("contact:form.message")}</Label>
        <Textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          required
          value={draft.message}
          onChange={(event) => changeField("message", event.target.value)}
          onBlur={() => blurField("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-help contact-message-error" : "contact-message-help"
          }
          className="mt-2 block scroll-mt-10"
        />
        <div className="mt-2 flex items-start justify-between gap-4 text-xs text-muted-foreground">
          <p id="contact-message-help">{t("contact:form.messageHelp")}</p>
          <MessageCounter length={draft.message.length} />
        </div>
        <FieldError id="contact-message-error" message={getErrorText(errors.message)} />
      </div>

      {/* WhatsApp stays first: Enter in the name field uses the first submit button. */}
      <div onClickCapture={ignoreRepeatedClick} className="mt-5 flex flex-wrap gap-2.5">
        <Button type="submit" name="channel" value="whatsapp">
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
        >
          {t("contact:form.submitEmail")}
        </Button>
      </div>
      <div role="alert">
        <FieldError
          id="contact-send-error"
          message={sendError && t(`contact:error.${sendError}`)}
        />
      </div>
    </form>
  );
};
