import type { IconType } from "react-icons";
import type { Localized } from "@/common/types/content";

export type FaqItem = {
  id: string;
  icon: IconType;
  question: Localized;
  answer: Localized;
};
