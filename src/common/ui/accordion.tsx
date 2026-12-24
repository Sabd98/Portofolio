"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import * as React from "react";
import { FaChevronDown } from "react-icons/fa";
import { cn } from "@/common/lib/utils";

function Accordion(props: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b last:border-b-0", className)}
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
            "flex w-full items-center justify-between gap-4 rounded-field py-5 text-left font-semibold [&[data-state=open]>svg]:rotate-180",
            className,
          )}
          {...props}
        >
          {children}
          <FaChevronDown aria-hidden className="size-4 shrink-0 transition-transform duration-250" />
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
        isHydrated && "data-[state=open]:animate-accordion-down",
      )}
      {...props}
    >
      <div className={cn("pt-2 pb-6", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
