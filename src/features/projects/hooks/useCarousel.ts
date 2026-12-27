import {
  animate,
  cancelFrame,
  frame,
  type FrameData,
  type PanInfo,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { type RefObject, useEffect, useEffectEvent, useRef } from "react";
import { DURATION, EASE_STANDARD } from "@/common/lib/motion";

/** Pixels per second, from right to left. */
const SPEED = 80;
/** How gently the carousel stops, starts, and slows down after a swipe. */
const EASING_MS = 300;

/** Buttons and links of the cards, without the invisible shortcut that covers each image. */
const CONTROLS = ":is(a, button:not([tabindex='-1']))";

/** True while the visitor points at a button or link, or has a dialog open. */
const isInUse = (track: HTMLElement) =>
  track.querySelector("[aria-expanded='true']") !== null ||
  // On touch screens `:hover` stays on after a tap.
  (matchMedia("(hover: hover)").matches && track.querySelector(`${CONTROLS}:hover`) !== null);

/**
 * Keeps an endless carousel moving, and lets touch screens swipe it.
 * `position` is the slide at the left edge. It keeps counting past the last slide.
 */
export const useCarousel = (trackRef: RefObject<HTMLElement | null>) => {
  const position = useMotionValue(0);
  const speed = useRef(0);
  const swipeStart = useRef<number | null>(null);
  const isHeldByKeyboard = useRef(false);
  const isInView = useInView(trackRef);
  const reducedMotion = useReducedMotion();

  /** Width of one slide plus the gap. */
  const getStep = () => {
    const [first, second] = Array.from(trackRef.current?.children ?? []) as HTMLElement[];
    return second.offsetLeft - first.offsetLeft;
  };

  const move = useEffectEvent(({ delta }: FrameData) => {
    const track = trackRef.current;
    if (!track || swipeStart.current !== null || position.isAnimating()) return;
    const isHeld = isHeldByKeyboard.current && track.querySelector(":focus-visible") !== null;
    const goal = isHeld || isInUse(track) ? 0 : SPEED;
    speed.current += (goal - speed.current) * (1 - Math.exp(-delta / EASING_MS));
    position.set(position.get() + (speed.current * delta) / 1000 / getStep());
  });

  useEffect(() => {
    if (!isInView || reducedMotion) return;
    const onFrame = (data: FrameData) => move(data);
    // Closing a dialog with Escape leaves the focus on its button, also for people who use a mouse.
    const onPointerMove = () => {
      isHeldByKeyboard.current = false;
    };
    frame.update(onFrame, true);
    window.addEventListener("pointermove", onPointerMove);
    return () => {
      cancelFrame(onFrame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [isInView, reducedMotion]);

  const goTo = (slide: number) => {
    speed.current = 0;
    animate(position, slide, { duration: reducedMotion ? 0 : DURATION.slow, ease: EASE_STANDARD });
  };

  /** Stops at a slide for as long as the keyboard stays in the carousel. */
  const holdAt = (slide: number) => {
    isHeldByKeyboard.current = true;
    goTo(slide);
  };

  const swipeHandlers = {
    onPanStart: (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      position.stop();
      swipeStart.current = position.get();
    },
    onPan: (_event: PointerEvent, { offset }: PanInfo) => {
      if (swipeStart.current !== null) position.set(swipeStart.current - offset.x / getStep());
    },
    onPanEnd: (_event: PointerEvent, { velocity }: PanInfo) => {
      if (swipeStart.current === null) return;
      swipeStart.current = null;
      // Nothing moves on by itself with reduced motion, so the swipe has to end on a whole slide.
      if (reducedMotion) goTo(Math.round(position.get()));
      else speed.current = -velocity.x;
    },
  };

  return { position, holdAt, swipeHandlers };
};
