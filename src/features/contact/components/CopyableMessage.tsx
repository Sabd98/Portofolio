import { useRef, useState } from "react";
import { useLocale } from "@/common/i18n/useLocale";
import { Button } from "@/common/ui/button";
import { Label } from "@/common/ui/label";
import { Textarea } from "@/common/ui/textarea";
import { focusInView } from "../utils/focusInView";

type Props = {
  text: string;
  /** The primary action, shown before the copy button. */
  children: React.ReactNode;
};

export const CopyableMessage = ({ text, children }: Props) => {
  const { t } = useLocale();
  const previewRef = useRef<HTMLTextAreaElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "copyDenied">("idle");

  const copy = async () => {
    try {
      // `clipboard` is undefined without HTTPS. That error is handled like a refusal.
      await navigator.clipboard.writeText(text);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("copyDenied");
      focusInView(previewRef.current, "nearest");
      previewRef.current?.select();
    }
  };

  return (
    <>
      <Label htmlFor="contact-preview" className="mt-5 block">
        {t("contact:nextStep.preview")}
      </Label>
      <Textarea
        ref={previewRef}
        id="contact-preview"
        readOnly
        value={text}
        className="mt-2 block bg-muted scroll-mt-10"
      />
      <p role="status" className="mt-2 min-h-5 text-sm text-muted-foreground">
        {copyStatus !== "idle" && t(`contact:nextStep.${copyStatus}`)}
      </p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {children}
        <Button variant="outline" onClick={copy} className="w-full sm:w-fit">
          {t("contact:nextStep.copy")}
        </Button>
      </div>
    </>
  );
};
