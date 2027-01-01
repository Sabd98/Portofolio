import { FiBriefcase, FiCode, FiGithub, FiMapPin, FiZap } from "react-icons/fi";
import type { FaqItem } from "../types";

/** An empty array hides the whole section. */
export const faqItems: FaqItem[] = [
  {
    id: "stack",
    icon: FiCode,
    question: {
      en: "Which tech stack do you use most?",
      id: "Tech stack apa yang paling sering dipakai?",
    },
    answer: {
      en: "React and Next.js with TypeScript on the frontend, Node.js and Express.js on the backend, and PostgreSQL or MySQL for data.",
      id: "React dan Next.js dengan TypeScript di frontend, Node.js dan Express.js di backend, serta PostgreSQL atau MySQL untuk data.",
    },
  },
  {
    id: "scope",
    icon: FiBriefcase,
    question: {
      en: "Can you handle only the frontend or only the backend?",
      id: "Bisa mengerjakan frontend saja atau backend saja?",
    },
    answer: {
      en: "Yes. I work as a fullstack developer, and I also take on frontend or backend work on its own.",
      id: "Bisa. Saya bekerja sebagai fullstack developer, dan juga mengerjakan bagian frontend atau backend secara terpisah.",
    },
  },
  {
    id: "source",
    icon: FiGithub,
    question: {
      en: "Can I read the source code of your projects?",
      id: "Apakah source code proyek bisa dilihat?",
    },
    answer: {
      en: "Every personal project links to its GitHub repository. Company projects marked Private Only cannot be shared.",
      id: "Setiap proyek pribadi punya tautan ke repositori GitHub. Proyek perusahaan bertanda Privat tidak bisa dibagikan.",
    },
  },
  {
    id: "location",
    icon: FiMapPin,
    question: { en: "Where are you based?", id: "Domisili di mana?" },
    answer: {
      en: "South Tangerang, Banten, Indonesia.",
      id: "Tangerang Selatan, Banten, Indonesia.",
    },
  },
  {
    id: "contact",
    icon: FiZap,
    question: {
      en: "What is the best way to reach you?",
      id: "Cara paling mudah untuk menghubungi?",
    },
    answer: {
      en: "Use the form in the contact section below, or reach me directly by WhatsApp or email.",
      id: "Isi form di bagian kontak di bawah, atau hubungi saya langsung lewat WhatsApp atau email.",
    },
  },
];
