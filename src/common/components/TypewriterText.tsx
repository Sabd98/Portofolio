"use client";

import { useTypewriter } from "@/common/hooks/useTypewriter";
import { cn } from "@/common/lib/utils";

type Props = { texts: string[] };

const Line = ({ text, className }: { text: string; className?: string }) => (
  <span className={cn("col-start-1 row-start-1", className)}>
    {text}
    <span className="ml-[0.08em] inline-block h-[0.85em] w-[max(0.06em,2px)] animate-caret-blink bg-current align-[-0.08em] motion-reduce:hidden" />
  </span>
);

const AnimatedLine = ({ texts }: Props) => <Line text={useTypewriter(texts)} />;

/** Types the texts one after another, forever. Screen readers get the whole list once. */
export const TypewriterText = ({ texts }: Props) => (
  <>
    <span className="sr-only">{texts.join(", ")}</span>
    <span aria-hidden className="grid">
      {/* Invisible copies in the same grid cell reserve the height of the tallest text. */}
      {texts.map((text) => (
        <Line key={text} text={text} className="invisible" />
      ))}
      {/* The key restarts the animation when the language changes. */}
      <AnimatedLine key={texts.join()} texts={texts} />
    </span>
  </>
);
