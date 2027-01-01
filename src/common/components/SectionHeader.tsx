import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Props = Pick<React.ComponentProps<typeof SectionHeading>, "title" | "accent"> & {
  as?: "h2" | "h3";
  /** Shown at the end of the row on desktop, for example filters or a link. */
  children?: React.ReactNode;
};

/** Heading row above the content of a section. */
export const SectionHeader = ({ title, accent, as, children }: Props) => (
  <Reveal className="mb-7 flex flex-col items-start gap-4 lg:mb-11 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
    <SectionHeading title={title} accent={accent} as={as} />
    {children}
  </Reveal>
);
