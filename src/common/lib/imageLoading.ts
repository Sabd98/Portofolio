import type { ImageLoading } from "@/common/components/SmartImage";

/** Loading for a card grid. Only the first image is preloaded, so on a phone it has no competition. */
export const rowLoading = (index: number, columns: number): ImageLoading => {
  if (index === 0) return "preload";
  return index < columns ? "eager" : "lazy";
};
