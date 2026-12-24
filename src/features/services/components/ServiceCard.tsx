import { mainProjectData } from "@/common/data/featuredProjects";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import type { Service } from "../types";
import { ServiceShowcase } from "./ServiceShowcase";

export const ServiceCard = ({ service }: { service: Service }) => {
  const { pick } = useLocale();
  const { icon: Icon, title, description, projectId } = service;
  const project = mainProjectData.find(({ id }) => id === projectId);

  return (
    <article
      className={cn(
        "h-full rounded-card border bg-card p-6 md:p-8",
        project && "grid gap-6 md:grid-cols-2 md:gap-8",
      )}
    >
      <div>
        <Icon aria-hidden className="size-7 text-muted-foreground" />
        <h3 className="mt-5 text-title">{pick(title)}</h3>
        <p className="mt-2 max-w-prose text-muted-foreground">{pick(description)}</p>
      </div>
      {project && <ServiceShowcase project={project} />}
    </article>
  );
};
