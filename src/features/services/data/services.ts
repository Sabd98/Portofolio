import { FiCpu, FiDatabase, FiLayers, FiMonitor } from "react-icons/fi";
import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "fullstack",
    icon: FiLayers,
    title: { en: "Fullstack web apps", id: "Aplikasi web fullstack" },
    description: {
      en: "From database tables to the screens people use, built and deployed as one product.",
      id: "Dari tabel database sampai layar yang dipakai pengguna, dibangun dan di-deploy sebagai satu produk.",
    },
  },
  {
    id: "frontend",
    icon: FiMonitor,
    title: { en: "Frontend interfaces", id: "Antarmuka frontend" },
    description: {
      en: "Reusable React and Next.js components, clear states, and layouts that hold up on mobile.",
      id: "Komponen React dan Next.js yang bisa dipakai ulang, state yang jelas, dan tata letak yang rapi di mobile.",
    },
  },
  {
    id: "backend",
    icon: FiDatabase,
    title: { en: "APIs and databases", id: "API dan database" },
    description: {
      en: "Structured Express.js APIs with MySQL or PostgreSQL behind them.",
      id: "API Express.js yang terstruktur dengan MySQL atau PostgreSQL di belakangnya.",
    },
  },
  {
    id: "ai",
    icon: FiCpu,
    title: { en: "AI integration", id: "Integrasi AI" },
    description: {
      en: "AI features placed inside business tools, such as the FMRI-AI Research Suite for marketing research.",
      id: "Fitur AI yang ditanam di dalam alat bisnis, seperti FMRI-AI Research Suite untuk riset pemasaran.",
    },
  },
];
