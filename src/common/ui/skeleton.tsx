import * as React from "react";
import { cn } from "@/common/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="skeleton"
      className={cn("animate-pulse rounded-field bg-muted", className)}
      {...props}
    />
  );
}

export { Skeleton };
