import { cn } from "@/common/lib/utils";

type Props = { children: React.ReactNode; className?: string };

export const Container = ({ children, className }: Props) => (
  <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>{children}</div>
);
