import { useEffect, useRef } from "react";
import { FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { useLocale } from "@/common/i18n/useLocale";
import { Button, ButtonIcon } from "@/common/ui/button";
import { contactData } from "../data/channels";
import type { SendChannel, SendOutcome } from "../types";
import { focusInView } from "../utils/focusInView";
import { CopyableMessage } from "./CopyableMessage";

type Props = {
  outcome: SendOutcome;
  /** Number of send attempts. Each one moves focus to the title, even if the outcome is the same. */
  attempts: number;
  text: string;
  links: Record<SendChannel, string>;
  onReopen: React.MouseEventHandler;
  onSend: (channel: SendChannel) => void;
  onEdit: () => void;
};

/** Replaces the form after a send attempt. It never claims that the message was sent. */
export const ContactNextStep = ({
  outcome,
  attempts,
  text,
  links,
  onReopen,
  onSend,
  onEdit,
}: Props) => {
  const { t } = useLocale();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isEmail = outcome === "email";

  useEffect(() => {
    focusInView(titleRef.current, "nearest");
  }, [attempts]);

  return (
    <div>
      <h3 ref={titleRef} tabIndex={-1} className="scroll-mt-4 text-h3 text-balance">
        {t(`contact:nextStep.${outcome}.title`)}
      </h3>
      <p className="mt-2 wrap-anywhere text-muted-foreground">
        {t(`contact:nextStep.${outcome}.body`, { email: contactData.email })}
      </p>

      <CopyableMessage text={text}>
        <Button asChild className="w-full sm:w-fit">
          {isEmail ? (
            <a href={links.email} onClick={onReopen}>
              {t("contact:nextStep.openEmail")}
              <ButtonIcon>
                <FaEnvelope />
              </ButtonIcon>
            </a>
          ) : (
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onReopen}
            >
              {t("contact:nextStep.openWhatsapp")}
              <span className="sr-only">({t("common:ui.newTab")})</span>
              <ButtonIcon>
                <FaWhatsapp />
              </ButtonIcon>
            </a>
          )}
        </Button>
      </CopyableMessage>

      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
        <Button variant="ghost" onClick={() => onSend(isEmail ? "whatsapp" : "email")}>
          {t(isEmail ? "contact:nextStep.useWhatsapp" : "contact:nextStep.useEmail")}
        </Button>
        <Button variant="ghost" onClick={onEdit}>
          {t("contact:nextStep.edit")}
        </Button>
      </div>
    </div>
  );
};
