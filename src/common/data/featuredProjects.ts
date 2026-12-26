import type { FeaturedProject } from "@/common/types/content";

export const mainProjectData: FeaturedProject[] = [
  {
    id: 5,
    isFavorite: true,
    url: "https://esppa.asuransijasindo.co.id/",
    image: "/images/esppa.webp",
    title: "ESPPA",
    year: "2026",
    company: "PT Asuransi Jasa Indonesia",
    techstacks:
      "Techstacks:Javascript,TypeScript,React.js,Vite,Tailwind CSS, Material UI,TanStack Query,React Hook Form,Yup,i18next,Vitest,Docker,Git",
    description: {
      en: "Electronic Sales Platform for Personal & Property Insurance. A web platform for buying general insurance at retail, covering Personal Accident, Travel, Property, and Motor Vehicle Insurance.",
      id: "Electronic Sales Platform for Personal & Property Insurance. Platform berbasis web untuk pembelian produk asuransi umum secara ritel, mencakup Asuransi Kecelakaan Diri, Perjalanan (Travel), Properti, dan Kendaraan Bermotor (KBM).",
    },
  },
  {
    id: 6,
    isFavorite: true,
    url: "https://klaimkbm.asuransijasindo.co.id/login",
    image: "/images/easy-claim.webp",
    title: "Easy Claim (Klaim KBM)",
    year: "2026",
    company: "PT Asuransi Jasa Indonesia",
    techstacks:
      "Techstacks:JavaScript,TypeScript,React.js,Vite,Material UI,Redux Toolkit,React Hook Form,Zod,Axios,Docker,Git",
    description: {
      en: "A CMS (Claim Management System) for motor vehicle insurance (KBM), covering claim tracking, the claim workflow, and claim administration.",
      id: "CMS (Claim Management System) untuk produk asuransi Kendaraan Bermotor (KBM), mulai dari pelacakan hingga tata kelola alur dan proses administrasi klaim.",
    },
  },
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
      en: "A marketing research web app integrated with an AI system as the main tool for researching market data.",
      id: "Aplikasi web riset pemasaran (marketing research) yang terintegrasi dengan sistem AI sebagai alat utama dalam melakukan riset data pasar.",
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
