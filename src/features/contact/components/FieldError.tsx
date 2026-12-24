import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaExclamationCircle } from "react-icons/fa";
import { DURATION, EASE_STANDARD } from "@/common/lib/motion";

type Props = { id: string; message: string | null };

export const FieldError = ({ id, message }: Props) => {
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.div
          className="overflow-hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: reducedMotion ? 0 : DURATION.base, ease: EASE_STANDARD }}
        >
          <p id={id} className="flex gap-2 pt-2 text-sm text-destructive">
            <FaExclamationCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            {message}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
