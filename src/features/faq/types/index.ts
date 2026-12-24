import type { Localized } from "@/common/types/content";

export type FaqItem = {
  id: string;
  question: Localized;
  answer: Localized;
};
