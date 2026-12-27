import type { IconType } from "react-icons";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import type { Localized } from "@/common/types/content";

export const contactInfo = {
  phone: "+6285894189223",
  email: "sabdaavicennaa@gmail.com",
  address: { en: "South Tangerang, Banten", id: "Tangerang Selatan, Banten" } satisfies Localized,
};

export const whatsappUrl = `https://wa.me/${contactInfo.phone.replace(/\D/g, "")}`;

export const mailtoUrl = `mailto:${contactInfo.email}`;

export const socialLinks: Array<{ name: string; href: string; icon: IconType }> = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sabda-avicenna", icon: FaLinkedin },
  { name: "GitHub", href: "https://github.com/Sabd98", icon: FaGithub },
  { name: "Instagram", href: "https://www.instagram.com/sabdavii", icon: FaInstagram },
  { name: "Facebook", href: "https://www.facebook.com/sabda.avicenna.7", icon: FaFacebook },
];
