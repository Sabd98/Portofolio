"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import * as React from "react";
import { FiChevronDown } from "react-icons/fi";
import { cn } from "@/common/lib/utils";

const DESKTOP = "(min-width: 64rem)";

const subscribeToDesktop = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

type AccordionProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "dir"
> & {
  /** Value of the row that starts open on desktop. On phones every row starts closed. */
  initialRow: string;
};

/** Several rows can stay open: closing one above the tapped row would move the page. */
function Accordion({ initialRow, className, ...props }: AccordionProps) {
  const isDesktop = React.useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => true,
  );
  /** `null` until the visitor opens or closes a row. */
  const [openRows, setOpenRows] = React.useState<string[] | null>(null);

  return (
    <AccordionPrimitive.Root
      type="multiple"
      data-slot="accordion"
      data-pristine={openRows === null || undefined}
      value={openRows ?? (isDesktop ? [initialRow] : [])}
      onValueChange={setOpenRows}
      className={cn("group/accordion", className)}
      {...props}
    />
  );
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-t", className)}
      {...props}
    />
  );
}

type AccordionTriggerProps = React.ComponentProps<typeof AccordionPrimitive.Trigger> & {
  /** Heading level around the trigger. Pick the one that fits the page outline. */
  headingAs?: "h3" | "h4";
};

function AccordionTrigger({
  className,
  children,
  headingAs: Heading = "h3",
  ...props
}: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header asChild>
      <Heading>
        <AccordionPrimitive.Trigger
          data-slot="accordion-trigger"
          className={cn(
            "flex w-full items-center justify-between gap-5 rounded-field text-left font-semibold [&[data-state=open]>svg]:rotate-180",
            className,
          )}
          {...props}
        >
          {children}
          {/* Before hydration a phone already shows the first row as closed, see `AccordionContent`. */}
          <FiChevronDown
            aria-hidden
            className="size-5 shrink-0 transition-transform duration-250 max-lg:group-data-pristine/accordion:rotate-0!"
          />
        </AccordionPrimitive.Trigger>
      </Heading>
    </AccordionPrimitive.Header>
  );
}

const subscribeToNothing = () => () => {};

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  // In the server HTML an open row has no measured height yet, so the animation would start from 0
  // and move everything below it, including the target of a hash link.
  const isHydrated = React.useSyncExternalStore(subscribeToNothing, () => true, () => false);

  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className={cn(
        "overflow-hidden data-[state=closed]:animate-accordion-up",
        // The server HTML has the first row open. Hidden here, it never flashes or moves a phone page.
        "max-lg:group-data-pristine/accordion:hidden",
        isHydrated && "data-[state=open]:animate-accordion-down",
      )}
      {...props}
    >
      <div className={cn("pb-6", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
