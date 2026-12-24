import type { IconType } from "react-icons";
import type { Localized } from "@/common/types/content";

export type Service = {
  id: string;
  icon: IconType;
  title: Localized;
  description: Localized;
};
