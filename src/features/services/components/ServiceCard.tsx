import { useLocale } from "@/common/i18n/useLocale";
import type { Service } from "../types";

/** Icon next to the text on phones, above it from tablets up. */
export const ServiceCard = ({ service }: { service: Service }) => {
  const { pick } = useLocale();
  const { icon: Icon, title, description } = service;

  return (
    <article className="grid h-full grid-cols-[auto_minmax(0,1fr)] gap-x-4 rounded-card border bg-card p-4.5 large-text:grid-cols-1 md:flex md:min-h-72.5 md:flex-col md:p-7">
      <span className="row-span-2 flex size-11 items-center justify-center rounded-full bg-brand text-brand-foreground large-text:mb-3 md:mb-auto md:size-13">
        <Icon aria-hidden className="size-5.5" />
      </span>
      <h3 className="text-xl leading-tight font-semibold tracking-tight md:mt-10 md:text-h3">{pick(title)}</h3>
      {/* The minimum height lines up the rules of cards in one row. */}
      <p className="mt-1 text-compact text-muted-foreground md:mt-3 md:min-h-24 md:border-t md:border-rule md:pt-3.5">
        {pick(description)}
      </p>
    </article>
  );
};
