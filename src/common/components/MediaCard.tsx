import { cn } from "@/common/lib/utils";
import { type ImageLoading, SmartImage } from "./SmartImage";

type Props = {
  /** An empty string shows the "no image" fallback. */
  image: string;
  /** Must set the aspect ratio. `[--fade:7.5rem]` makes the fade above the caption longer. */
  className?: string;
  imageFocus?: "center";
  loading?: ImageLoading;
  /** Link or button that covers the card, behind the caption. Position it with `absolute inset-0`. */
  shortcut: React.ReactNode;
  /**
   * The caption. It names the project, so the screenshot itself has no alternative text.
   * Clicks go through it to the shortcut, so its own controls need `pointer-events-auto`.
   */
  children: React.ReactNode;
};

/**
 * Screenshot card with a white caption at the bottom. The image blurs and darkens behind the caption,
 * however many lines that takes. The focus ring is tan in both themes, to stand out on the dark part.
 */
export const MediaCard = ({ image, className, imageFocus, loading, shortcut, children }: Props) => (
  <div
    className={cn(
      "group relative isolate flex flex-col justify-end overflow-hidden rounded-card text-white [--fade:5rem] [--ring:var(--brand)] large-text:aspect-auto large-text:pt-(--fade)",
      className,
    )}
  >
    <SmartImage
      src={image}
      alt=""
      loading={loading}
      className="absolute inset-0"
      imageClassName={cn(
        "motion-safe:group-focus-within:scale-[1.02] motion-safe:group-hover:scale-[1.02]",
        imageFocus !== "center" && "object-left-top",
      )}
    />
    {shortcut}
    <div className="pointer-events-none relative">
      <div className="absolute inset-x-0 bottom-0 -top-(--fade) mask-[linear-gradient(transparent,black_calc(var(--fade)*0.8))] backdrop-blur-[1.5px]" />
      <div className="absolute inset-x-0 bottom-0 -top-(--fade) mask-[linear-gradient(transparent_calc(var(--fade)*0.73),black_calc(var(--fade)*1.1))] backdrop-blur-lg" />
      <div className="absolute inset-x-0 bottom-0 -top-(--fade) scrim" />
      <div className="relative">{children}</div>
    </div>
  </div>
);
