import * as React from "react";
import { cn } from "@/common/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-28 w-full rounded-field border border-input bg-background px-3.5 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground aria-invalid:border-destructive lg:min-h-32 dark:bg-card",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
