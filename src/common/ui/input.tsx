import * as React from "react";
import { cn } from "@/common/lib/utils";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-field border border-input bg-background px-3.5 text-base text-foreground transition-colors placeholder:text-muted-foreground aria-invalid:border-destructive dark:bg-card",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
