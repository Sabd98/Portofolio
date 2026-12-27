"use client";

import Image from "next/image";
import { useState } from "react";
import { FiImage } from "react-icons/fi";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Skeleton } from "@/common/ui/skeleton";

/** `preload`: the main image of the first screen. `eager`: others in the first row. */
export type ImageLoading = "preload" | "eager" | "lazy";

/** `low` also stops React from preloading the image, so it does not compete with the main one. */
const PRIORITY = { preload: "high", eager: "low", lazy: undefined } as const;

type Props = {
  /** An empty string shows the "no image" fallback. */
  src: string;
  alt: string;
  /** Must set the size, for example an aspect ratio. */
  className?: string;
  imageClassName?: string;
  loading?: ImageLoading;
  /** For an image with a transparent background: no box behind it while it loads. */
  isCutout?: boolean;
};

/**
 * Fills its box, shows a skeleton while loading, and falls back when the image is missing.
 * The skeleton sits behind the image, so the image is visible before hydration.
 */
export const SmartImage = ({
  src,
  alt,
  className,
  imageClassName,
  loading = "lazy",
  isCutout = false,
}: Props) => {
  const { t } = useLocale();
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const isPreloaded = loading === "preload";
  const isMissing = !src || status === "error";

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {isMissing ? (
        // The lower part stays free for the caption of `MediaCard`. On the smallest phones that leaves
        // room for the icon only.
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-media pb-[26%] text-white">
          <FiImage aria-hidden className="size-9" />
          <span className="text-compact max-[22rem]:sr-only">{t("common:ui.noImage")}</span>
        </div>
      ) : (
        <>
          {status === "loading" && !isCutout && <Skeleton className="absolute inset-0 rounded-none" />}
          <Image
            src={src}
            alt={alt}
            fill
            preload={isPreloaded}
            fetchPriority={PRIORITY[loading]}
            loading={isPreloaded ? undefined : loading}
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
            className={cn(
              "object-cover object-top transition-[scale] duration-500",
              imageClassName,
            )}
          />
        </>
      )}
    </div>
  );
};
