import { useLocale } from "@/common/i18n/useLocale";
import { cn } from "@/common/lib/utils";
import { contactChannels } from "../data/channels";
import type { ContactChannel } from "../types";

const ChannelContent = ({ id, icon: Icon, value, href }: ContactChannel) => {
  const { t } = useLocale();

  return (
    <>
      <Icon aria-hidden className="size-6 shrink-0 text-muted-foreground" />
      <span className="min-w-0">
        <span className="block text-sm text-muted-foreground">{t(`contact:${id}`)} </span>
        <span
          className={cn(
            "block font-semibold",
            href && "text-brand-ink underline-offset-4 group-hover:underline",
          )}
        >
          {value}
        </span>
      </span>
    </>
  );
};

export const ContactChannels = () => {
  const { t } = useLocale();

  return (
    <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-[repeat(5,auto)] xl:grid-cols-5">
      {contactChannels.map((channel) => (
        <li key={channel.id}>
          {channel.href ? (
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-11 w-fit items-center gap-3 rounded-field"
            >
              <ChannelContent {...channel} />
              <span className="sr-only">({t("common:ui.newTab")})</span>
            </a>
          ) : (
            <div className="flex min-h-11 items-center gap-3">
              <ChannelContent {...channel} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};
