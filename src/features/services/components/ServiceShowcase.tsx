import { FaExternalLinkAlt } from "react-icons/fa";
import { SmartImage } from "@/common/components/SmartImage";
import { useLocale } from "@/common/i18n/useLocale";
import type { FeaturedProject } from "@/common/types/content";
import { Button } from "@/common/ui/button";

export const ServiceShowcase = ({ project }: { project: FeaturedProject }) => {
  const { t } = useLocale();

  return (
    <div>
      {/* The link below already names the project. */}
      <SmartImage
        src={project.image}
        alt=""
        className="aspect-2/1 rounded-field border"
        imageClassName="object-left-top"
      />
      <Button asChild variant="link" className="mt-2">
        <a href={project.url} target="_blank" rel="noopener noreferrer">
          {project.title}
          <span className="sr-only">({t("common:ui.newTab")})</span>
          <FaExternalLinkAlt aria-hidden />
        </a>
      </Button>
    </div>
  );
};
