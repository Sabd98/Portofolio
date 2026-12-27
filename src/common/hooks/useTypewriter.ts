import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const TYPING_MS = 80;
const DELETING_MS = 40;
const HOLD_MS = 1800;

/** Returns the visible part of the texts while they are typed and deleted in a loop. */
export const useTypewriter = (texts: string[]) => {
  const reducedMotion = useReducedMotion();
  // Starts with the full first text, so it is in the server HTML and does not flash on load.
  const [state, setState] = useState({ index: 0, length: texts[0].length, isDeleting: false });
  const { index, length, isDeleting } = state;
  const text = texts[index];

  useEffect(() => {
    if (reducedMotion) return;
    const isComplete = !isDeleting && length === text.length;

    const step = () => {
      if (!isDeleting && !isComplete) {
        setState({ index, length: length + 1, isDeleting: false });
      } else if (length > 1) {
        setState({ index, length: length - 1, isDeleting: true });
      } else {
        setState({ index: (index + 1) % texts.length, length: 0, isDeleting: false });
      }
    };

    const delay = isComplete ? HOLD_MS : isDeleting ? DELETING_MS : TYPING_MS;
    const timer = setTimeout(step, delay);
    return () => clearTimeout(timer);
  }, [index, length, isDeleting, text, texts.length, reducedMotion]);

  return reducedMotion ? texts[0] : text.slice(0, length);
};
