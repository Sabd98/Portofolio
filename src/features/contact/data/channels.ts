import { FaFacebook, FaGithub, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import type { ContactChannel } from "../types";

export const contactData = {
  phone: "+6285894189223",
  email: "sabdaavicennaa@gmail.com",
  address: "South Tangerang, Banten",
  instagram: "@sabdavii",
  facebook: "Sabda Avicenna",
  github: "Sabd98",
};

export const whatsappUrl = `https://wa.me/${contactData.phone.replace(/\D/g, "")}`;

export const mailtoUrl = `mailto:${contactData.email}`;

export const contactChannels: ContactChannel[] = [
  { id: "whatsapp", icon: FaWhatsapp, value: contactData.phone, href: whatsappUrl },
  {
    id: "instagram",
    icon: FaInstagram,
    value: contactData.instagram,
    href: "https://www.instagram.com/sabdavii",
  },
  {
    id: "facebook",
    icon: FaFacebook,
    value: contactData.facebook,
    href: "https://www.facebook.com/sabda.avicenna.7",
  },
  {
    id: "github",
    icon: FaGithub,
    value: contactData.github,
    href: "https://github.com/Sabd98",
  },
  { id: "address", icon: FaMapMarkerAlt, value: contactData.address },
];
