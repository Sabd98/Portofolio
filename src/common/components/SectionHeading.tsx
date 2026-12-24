import { cn } from "@/common/lib/utils";

type Props = {
  title: string;
  /** Second part of the heading, set in the brand colour. */
  accent: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Takes up the same space, but is invisible and not a heading. For loading states. */
  placeholder?: boolean;
};

const sizes = { h1: "text-h1", h2: "text-h2", h3: "text-h3" };

export const SectionHeading = ({ title, accent, as = "h2", className, placeholder }: Props) => {
  const Tag = placeholder ? "div" : as;

  return (
    <Tag
      className={cn("tracking-tight text-balance", sizes[as], placeholder && "invisible", className)}
    >
      {title} <span className="text-brand-ink">{accent}</span>
    </Tag>
  );
};
