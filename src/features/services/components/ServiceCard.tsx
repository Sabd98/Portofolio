import { useLocale } from "@/common/i18n/useLocale";
import type { Service } from "../types";

/** Compact tile: icon, title, then a short description. */
export const ServiceCard = ({ service }: { service: Service }) => {
  const { pick } = useLocale();
  const { icon: Icon, title, description } = service;

  return (
    <article className="h-full rounded-card bg-band p-5 lg:p-6">
      <Icon aria-hidden className="size-7" />
      <h3 className="mt-5 text-title">{pick(title)}</h3>
      <p className="mt-2 text-compact text-muted-foreground">{pick(description)}</p>
    </article>
  );
};
