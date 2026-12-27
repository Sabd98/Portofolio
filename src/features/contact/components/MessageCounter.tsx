import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { MESSAGE_LIMIT, MESSAGE_WARNING } from "../utils/validateDraft";

type Props = { length: number };

export const MessageCounter = ({ length }: Props) => {
  const { t, locale } = useLocale();
  const { format } = new Intl.NumberFormat(locale);
  const isOver = length > MESSAGE_LIMIT;

  // Fixed texts, so screen readers speak once per threshold and not on every keystroke.
  const announcement = isOver
    ? t("contact:form.overLimit")
    : length >= MESSAGE_WARNING
      ? t("contact:form.nearLimit")
      : "";

  return (
    <>
      <span aria-hidden className={cn("shrink-0 tabular-nums", isOver && "text-destructive")}>
        {format(length)}/{format(MESSAGE_LIMIT)}
      </span>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </>
  );
};
