import { cn } from "@/common/lib/utils";

type Props = {
  title: string;
  /** Second part of the heading, set in the brand colour. */
  accent: string;
  /** Only the page title is larger. `h3` is for a section inside another one. */
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export const SectionHeading = ({ title, accent, as: Tag = "h2", className }: Props) => (
  <Tag className={cn(Tag === "h1" ? "text-h1" : "text-h2", className)}>
    {title} <span className="text-brand-ink">{accent}</span>
  </Tag>
);
