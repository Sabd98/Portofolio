"use client";

import { motion, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";

/** Reading progress for the long home page. Other routes do not need it. */
export const ScrollProgress = () => {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

  if (pathname !== "/") return null;
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-60 h-1 origin-left bg-brand-ink"
    />
  );
};
