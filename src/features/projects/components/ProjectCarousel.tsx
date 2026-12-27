import { motion, type MotionValue, useTransform, wrap } from "framer-motion";
import { useRef } from "react";
import { useLocale } from "@/common/i18n/useLocale";
import type { FeaturedProject } from "@/common/types/content";
import { useCarousel } from "../hooks/useCarousel";
import { FeaturedProjectCard } from "./FeaturedProjectCard";

/** Slides from the left edge. A slide that leaves on the left comes back on the right. */
const getOffset = (index: number, position: number, count: number) =>
  wrap(-1, count - 1, index - position);

/** Two cards side by side, one on phones. Needs at least three projects, so the loop has no gap. */
export const ProjectCarousel = ({ projects }: { projects: FeaturedProject[] }) => {
  const { t } = useLocale();
  const trackRef = useRef<HTMLDivElement>(null);
  const { position, holdAt, swipeHandlers } = useCarousel(trackRef);

  /** Brings a card into view when the keyboard reaches it. Its dialog also sends focus events here. */
  const showFocusedSlide = (event: React.FocusEvent, index: number) => {
    if (!event.currentTarget.contains(event.target) || !event.target.matches(":focus-visible")) return;
    holdAt(position.get() + getOffset(index, position.get(), projects.length));
  };

  return (
    <motion.div
      ref={trackRef}
      role="group"
      aria-label={t("projects:carousel")}
      className="flex touch-pan-y gap-4 overflow-x-clip"
      {...swipeHandlers}
    >
      {projects.map((project, index) => (
        <Slide
          key={project.id}
          index={index}
          count={projects.length}
          position={position}
          onFocus={(event) => showFocusedSlide(event, index)}
        >
          <FeaturedProjectCard project={project} as="h3" />
        </Slide>
      ))}
    </motion.div>
  );
};

type SlideProps = {
  index: number;
  count: number;
  position: MotionValue<number>;
  onFocus: React.FocusEventHandler;
  children: React.ReactNode;
};

const Slide = ({ index, count, position, onFocus, children }: SlideProps) => {
  // `1rem` is the gap of the track.
  const transform = useTransform(
    position,
    (value) => `translateX(calc(${getOffset(index, value, count) - index} * (100% + 1rem)))`,
  );

  return (
    <motion.div
      style={{ transform }}
      onFocus={onFocus}
      className="w-full shrink-0 will-change-transform md:w-[calc((100%-1rem)/2)]"
    >
      {children}
    </motion.div>
  );
};
