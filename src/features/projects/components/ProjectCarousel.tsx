import { motion, type MotionValue, useTransform, wrap } from "framer-motion";
import { useRef } from "react";
import { useLocale } from "@/common/i18n/useLocale";
import type { FeaturedProject } from "@/common/types/content";
import { useCarousel } from "../hooks/useCarousel";
import { CarouselProjectCard } from "./CarouselProjectCard";

/** Slides from the left edge. A slide that leaves on the left comes back on the right. */
const getOffset = (index: number, position: number, count: number) =>
  wrap(-1, count - 1, index - position);

/**
 * Three cards side by side, two on tablets, one on phones. Needs at least three projects.
 * Exactly three are repeated once, so the loop has no gap.
 */
export const ProjectCarousel = ({ projects }: { projects: FeaturedProject[] }) => {
  const { t } = useLocale();
  const trackRef = useRef<HTMLDivElement>(null);
  const { position, holdAt, swipeHandlers } = useCarousel(trackRef);
  const slides = projects.length < 4 ? [...projects, ...projects] : projects;

  /** Brings a card into view when the keyboard reaches it. Its dialog also sends focus events here. */
  const showFocusedSlide = (event: React.FocusEvent, index: number) => {
    if (!event.currentTarget.contains(event.target) || !event.target.matches(":focus-visible")) return;
    holdAt(position.get() + getOffset(index, position.get(), slides.length));
  };

  return (
    <motion.div
      ref={trackRef}
      role="group"
      aria-label={t("projects:carousel")}
      className="flex touch-pan-y gap-4 overflow-x-clip"
      {...swipeHandlers}
    >
      {slides.map((project, index) => {
        const isRepeat = index >= projects.length;

        return (
          <Slide
            key={`${project.id}-${isRepeat}`}
            index={index}
            count={slides.length}
            position={position}
            isRepeat={isRepeat}
            onFocus={(event) => showFocusedSlide(event, index)}
          >
            <CarouselProjectCard project={project} isRepeat={isRepeat} />
          </Slide>
        );
      })}
    </motion.div>
  );
};

type SlideProps = {
  index: number;
  count: number;
  position: MotionValue<number>;
  /** A second copy of a card, hidden from screen readers. */
  isRepeat: boolean;
  onFocus: React.FocusEventHandler;
  children: React.ReactNode;
};

const Slide = ({ index, count, position, isRepeat, onFocus, children }: SlideProps) => {
  // `1rem` is the gap of the track.
  const transform = useTransform(
    position,
    (value) => `translateX(calc(${getOffset(index, value, count) - index} * (100% + 1rem)))`,
  );

  return (
    <motion.div
      style={{ transform }}
      onFocus={onFocus}
      aria-hidden={isRepeat || undefined}
      className="w-full shrink-0 will-change-transform md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
    >
      {children}
    </motion.div>
  );
};
