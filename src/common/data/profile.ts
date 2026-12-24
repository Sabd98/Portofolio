import type { Localized } from "@/common/types/content";

export const BaseInfo = {
  name: "Sabda Avicenna",
  roles: {
    en: [
      "Fullstack Web Developer",
      "Also a Frontend Developer",
      "Also a Backend Developer",
      "Or a Software Engineer",
      "Or a Freelancer",
    ],
    id: [
      "Fullstack Web Developer",
      "Juga Frontend Developer",
      "Juga Backend Developer",
      "Atau Software Engineer",
      "Atau Freelancer",
    ],
  } satisfies Localized<string[]>,
  description: {
    en: "I build fullstack web apps, from the database to the interface. Based in South Tangerang, Indonesia.",
    id: "Saya membangun aplikasi web fullstack, dari database sampai antarmuka. Berdomisili di Tangerang Selatan.",
  } satisfies Localized,
  profilePic: "/images/myself-1000.webp",
  logo: "/images/logo-128.webp",
  cv: { href: "/myCV.pdf", fileName: "Sabda_Avicenna_CV_Eng.pdf" },
  linkedin: "https://www.linkedin.com/in/sabda-avicenna",
};
