import { FaWhatsapp } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { contactInfo, whatsappUrl } from "@/common/data/contact";
import { useLocale } from "@/common/i18n/useLocale";

const ROW = "flex min-h-11 w-fit items-center gap-3";

export const ContactChannels = () => {
  const { t, pick } = useLocale();

  return (
    <ul className="mt-4 grid gap-1">
      <li>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${ROW} underline-offset-4 hover:underline`}
        >
          <FaWhatsapp aria-hidden className="size-5" />
          <span className="sr-only">{t("contact:whatsapp")}</span>
          {contactInfo.phone}
          <span className="sr-only">({t("common:ui.newTab")})</span>
        </a>
      </li>
      <li className={ROW}>
        <FiMapPin aria-hidden className="size-5" />
        <span className="sr-only">{t("contact:address")}</span>
        {pick(contactInfo.address)}
      </li>
    </ul>
  );
};
