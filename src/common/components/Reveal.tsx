"use client";

import { motion } from "framer-motion";
import { DURATION, EASE_STANDARD } from "@/common/lib/motion";
import { cn } from "@/common/lib/utils";

type Props = { children: React.ReactNode; delay?: number; className?: string };

/**
 * Fades content up once when it enters the viewport.
 * With reduced motion, CSS shows it right away: MotionConfig would still run the fade.
 */
export const Reveal = ({ children, delay = 0, className }: Props) => (
  <motion.div
    data-reveal
    className={cn("motion-reduce:transform-none! motion-reduce:opacity-100!", className)}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -80px 0px" }}
    transition={{ duration: DURATION.slow, delay, ease: EASE_STANDARD }}
  >
    {children}
  </motion.div>
);
