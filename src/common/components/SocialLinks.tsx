"use client";

import { socialLinks } from "@/common/data/contact";
import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { Button } from "@/common/ui/button";

export const SocialLinks = ({ className }: { className?: string }) => {
  const { t } = useLocale();

  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {socialLinks.map(({ name, href, icon: Icon }) => (
        <li key={name}>
          <Button asChild variant="soft" size="icon">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} (${t("common:ui.newTab")})`}
            >
              <Icon aria-hidden className="size-4.25" />
            </a>
          </Button>
        </li>
      ))}
    </ul>
  );
};
