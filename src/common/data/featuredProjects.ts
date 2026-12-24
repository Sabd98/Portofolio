import type { FeaturedProject } from "@/common/types/content";

export const mainProjectData: FeaturedProject[] = [
  {
    id: 1,
    isFavorite: true,
    url: "https://fmri-ai.com/",
    image: "/images/ai-erp-tools.webp",
    title: "FMRI-AI Research Suite",
    year: "2025",
    company: "FMRI Research and Analytics",
    techstacks:
      "Techstacks:TypeScript,React.js,Next.js,Ant Design,MobX,Zod,TanStack Query,Node.js,PostgreSQL,Sequelize,AI SDK,MinIO,AWS,Docker,Git",
    description: {
      en: "Enterprise-level AI integration tools that improve efficiency and productivity for marketing research businesses.",
      id: "Perangkat berbasis integrasi AI tingkat enterprise untuk bisnis riset pemasaran, guna meningkatkan efisiensi dan produktivitas.",
    },
  },
  {
    id: 2,
    url: "",
    image: "/images/MonitoringIncubator.jpg",
    title: "Monitoring Incubator",
    year: "2025",
    company: "PT Poly Jaya Medical",
    techstacks:
      "Techstacks:JavaScript,React.js,Vite,Material UI,Redux Toolkit,Zod,Axios,Node.js,Express.js,MySQL,Sequelize,Git",
    description: {
      en: "A web application for monitoring incubator devices that makes displaying and visualizing their data more efficient and flexible.",
      id: "Aplikasi web untuk memantau data perangkat inkubator, agar penyajian dan visualisasi datanya lebih efisien dan fleksibel.",
    },
  },
  {
    id: 3,
    isFavorite: true,
    url: "",
    image: "/images/HIS.jpg",
    imageFocus: "center",
    title: "HIS (Hospital Information System)",
    year: "2023",
    company: "PT Poly Jaya Medical",
    techstacks:
      "Techstacks:TypeScript,React.js,Next.js,Material UI,Redux Toolkit,Zod,Axios,Node.js,Express.js,PostgreSQL,Prisma,Git",
    description: {
      en: "A web application for hospital outpatient management that improves the efficiency and productivity of clinic and hospital services.",
      id: "Aplikasi web sistem manajemen rawat jalan rumah sakit untuk meningkatkan efisiensi dan produktivitas layanan klinik dan rumah sakit.",
    },
  },
  {
    id: 4,
    url: "",
    image: "",
    title: "Racing and Plane Simulator",
    year: "2023",
    company: "PT Poly Jaya Medical",
    techstacks: "Techstacks:C#,Windows Forms,WPF",
    description: {
      en: "A desktop application for racing and plane simulators that improves the efficiency and productivity of simulator services.",
      id: "Aplikasi desktop simulator balap dan pesawat untuk meningkatkan efisiensi dan produktivitas layanan simulator.",
    },
  },
];

export const favoriteProjects = mainProjectData.filter((project) => project.isFavorite);
