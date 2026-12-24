import { cn } from "@/common/lib/utils";

type Props = {
  text: string;
  /** Must set the position and the text size. */
  className?: string;
};

/** Oversized decorative text that slides behind a page header. Stands still when motion is reduced. */
export const GhostText = ({ text, className }: Props) => (
  <div
    aria-hidden
    className={cn(
      "pointer-events-none absolute left-0 w-max animate-marquee font-semibold tracking-[-0.04em] whitespace-pre text-ghost select-none",
      className,
      // After `className`: a text size there would remove it.
      "leading-none",
    )}
  >
    {/* The animation moves by half of the width, so both halves must be the same. */}
    {`${text} — `.repeat(4)}
  </div>
);
