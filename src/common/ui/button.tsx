import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "@/common/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap transition-[color,background-color,border-color,scale] active:scale-[0.98] disabled:pointer-events-none disabled:border-border disabled:bg-muted disabled:text-muted-foreground aria-disabled:pointer-events-none aria-disabled:border-border aria-disabled:bg-muted aria-disabled:text-muted-foreground [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-muted-foreground",
        outline: "border border-input text-foreground hover:border-foreground hover:bg-accent",
        ghost: "text-foreground hover:bg-accent",
        link: "text-brand-ink underline-offset-4 hover:underline",
        toggle:
          "border border-input bg-card text-muted-foreground hover:bg-accent hover:text-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground",
      },
      size: {
        default: [
          "h-11 px-5 has-data-[slot=button-icon]:gap-3 has-data-[slot=button-icon]:pr-1",
          "large-text:h-auto large-text:min-h-11 large-text:text-center large-text:whitespace-normal large-text:has-data-[slot=button-icon]:pr-5",
        ],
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
      className="flex size-9 items-center justify-center rounded-full bg-brand text-brand-foreground transition-transform duration-250 group-hover/button:translate-x-0.5 large-text:hidden"
    >
      {children}
    </span>
  );
}

export { Button, ButtonIcon };
