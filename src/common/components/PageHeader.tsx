import { cn } from "@/common/lib/utils";
import { Container } from "./Container";
import { GhostText } from "./GhostText";
import { SectionHeading } from "./SectionHeading";

type Props = Pick<React.ComponentProps<typeof SectionHeading>, "title" | "accent"> & {
  /** Text that slides behind the heading. */
  ghost: string;
  className?: string;
  children?: React.ReactNode;
};

/** Top band of every page except the home page. The navbar lies on top of it. */
export const PageHeader = ({ title, accent, ghost, className, children }: Props) => (
  <div className={cn("relative overflow-hidden bg-linear-to-b from-background to-shade", className)}>
    <GhostText text={ghost} className="top-24 text-[7.5rem] lg:top-26 lg:text-[13.75rem]" />
    <Container className="relative pt-25.5 pb-10 lg:pt-37.5 lg:pb-16">
      <SectionHeading as="h1" title={title} accent={accent} />
      <div className="mt-8.5">{children}</div>
    </Container>
  </div>
);
