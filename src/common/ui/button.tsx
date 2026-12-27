import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "@/common/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap transition-[color,background-color,border-color,scale] active:scale-[0.98] disabled:pointer-events-none disabled:border-border disabled:bg-muted disabled:text-muted-foreground aria-disabled:pointer-events-none aria-disabled:border-border aria-disabled:bg-muted aria-disabled:text-muted-foreground [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/88",
        brand: "bg-brand text-brand-foreground hover:bg-brand/88",
        outline: "border border-foreground text-foreground hover:bg-foreground/8",
        ghost: "text-foreground hover:bg-brand hover:text-brand-foreground",
        /** Round icon links on a gradient or a band. */
        soft: "bg-card text-foreground hover:bg-brand hover:text-brand-foreground dark:bg-foreground/10 dark:hover:bg-brand",
        /** Controls on top of an image. */
        glass: "bg-white/16 text-white hover:bg-brand hover:text-brand-foreground",
        link: "text-brand-ink underline-offset-4 hover:underline",
        toggle:
          "border border-input bg-card text-foreground hover:border-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground",
      },
      size: {
        default: [
          "h-11.5 px-5 has-data-[slot=button-icon]:gap-2.5 has-data-[slot=button-icon]:pr-1.25",
          "large-text:h-auto large-text:min-h-11.5 large-text:text-center large-text:whitespace-normal large-text:has-data-[slot=button-icon]:pr-5",
        ],
        pill: "h-11 px-4.75",
        icon: "size-11",
      },
    },
    compoundVariants: [{ variant: "link", size: "default", className: "px-0" }],
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Renders the child element, for example a link, with the button styles. */
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      type={asChild ? type : (type ?? "button")}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

/** Tan circle at the end of a `default` button. */
function ButtonIcon({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      data-slot="button-icon"
      className="flex size-9 items-center justify-center rounded-full bg-brand text-brand-foreground transition-transform duration-250 group-hover/button:translate-x-0.5 large-text:hidden [&_svg]:size-4"
    >
      {children}
    </span>
  );
}

export { Button, ButtonIcon };
