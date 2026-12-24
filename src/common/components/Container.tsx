import { cn } from "@/common/lib/utils";

type Props = { children: React.ReactNode; className?: string };

export const Container = ({ children, className }: Props) => (
  <div className={cn("relative mx-auto w-full max-w-360 px-5 lg:px-15", className)}>{children}</div>
);
