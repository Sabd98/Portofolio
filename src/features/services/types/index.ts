import type { IconType } from "react-icons";
import type { Localized } from "@/common/types/content";

export type Service = {
  id: "fullstack" | "frontend" | "backend" | "ai";
  icon: IconType;
  title: Localized;
  description: Localized;
  /** Id of a featured project to show as an example of this service. */
  projectId?: number;
};
