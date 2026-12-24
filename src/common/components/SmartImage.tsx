"use client";

import Image from "next/image";
import { useState } from "react";
import { FaImage } from "react-icons/fa";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Skeleton } from "@/common/ui/skeleton";

/** `preload`: the main image of the first screen. `eager`: others in the first row. */
export type ImageLoading = "preload" | "eager" | "lazy";

type Props = {
  /** An empty string shows the "no image" fallback. */
  src: string;
  alt: string;
  /** Must set the size, for example an aspect ratio. */
  className?: string;
  imageClassName?: string;
  loading?: ImageLoading;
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
}: Props) => {
  const { t } = useLocale();
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const isPreloaded = loading === "preload";
  const isMissing = !src || status === "error";

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {isMissing ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-muted text-muted-foreground">
          <FaImage aria-hidden className="size-8" />
          <span className="text-sm">{t("common:ui.noImage")}</span>
        </div>
      ) : (
        <>
          {status === "loading" && <Skeleton className="absolute inset-0 rounded-none" />}
          <Image
            src={src}
            alt={alt}
            fill
            preload={isPreloaded}
            fetchPriority={isPreloaded ? "high" : undefined}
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
