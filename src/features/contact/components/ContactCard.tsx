import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { DURATION, EASE_STANDARD } from "@/common/lib/motion";
import { useContactForm } from "../hooks/useContactForm";
import { ContactForm } from "./ContactForm";
import { ContactNextStep } from "./ContactNextStep";

type Props = { titleId: string };

/** The second click of a double click would land on whatever replaced the first button. */
const ignoreRepeatedClick = (event: React.MouseEvent) => {
  if (event.detail < 2) return;
  event.preventDefault();
  event.stopPropagation();
};

/** Holds the form and the next-step panel, and grows or shrinks when one replaces the other. */
export const ContactCard = ({ titleId }: Props) => {
  const form = useContactForm();
  const reducedMotion = useReducedMotion();
  const contentRef = useRef<HTMLDivElement>(null);
  /** Height of the replaced content. `null` until the first swap. */
  const [previousHeight, setPreviousHeight] = useState<number | null>(null);

  const rememberHeight = () => setPreviousHeight(contentRef.current?.offsetHeight ?? 0);

  return (
    <div
      onClickCapture={ignoreRepeatedClick}
      className="rounded-card bg-card p-4 text-card-foreground md:p-8"
    >
      <motion.div
        key={form.outcome ? "next-step" : "form"}
        ref={contentRef}
        // `clip` and not `hidden`: focusing a field must not scroll inside the animated box.
        // The padding leaves room for focus outlines.
        className="-m-1 overflow-clip p-1"
        initial={previousHeight === null ? false : { opacity: 0, height: previousHeight }}
        animate={{ opacity: 1, height: "auto" }}
        transition={{ duration: reducedMotion ? 0 : DURATION.base, ease: EASE_STANDARD }}
      >
        {form.outcome ? (
          <ContactNextStep
            outcome={form.outcome}
            attempts={form.attempts}
            text={form.text}
            links={form.links}
            onReopen={form.reopen}
            onSend={form.send}
            onEdit={() => {
              rememberHeight();
              form.edit();
            }}
          />
        ) : (
          <ContactForm
            titleId={titleId}
            draft={form.draft}
            errors={form.errors}
            autoFocusMessage={form.attempts > 0}
            onChange={form.changeField}
            onBlur={form.blurField}
            onSubmit={(event) => {
              rememberHeight();
              form.submit(event);
            }}
          />
        )}
      </motion.div>
    </div>
  );
};
