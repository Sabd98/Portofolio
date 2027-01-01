"use client";

import { motion } from "framer-motion";
import { cn } from "@/common/lib/utils";

/** Pixels, from where the content slides in. */
const OFFSET = { left: { x: -50 }, right: { x: 50 }, bottom: { y: 50 } } as const;

type Props = {
  children: React.ReactNode;
  /** With `left` or `right`, the section needs `overflow-x-clip`, or phones can scroll sideways. */
  from?: keyof typeof OFFSET;
  delay?: number;
  className?: string;
};

/**
 * Fades and slides content in once, when it enters the viewport.
 * With reduced motion, CSS shows it right away: MotionConfig would still run the fade.
 */
export const Reveal = ({ children, from = "bottom", delay = 0, className }: Props) => (
  <motion.div
    data-reveal
    className={cn("motion-reduce:transform-none! motion-reduce:opacity-100!", className)}
    initial={{ opacity: 0, ...OFFSET[from] }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -80px 0px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);
