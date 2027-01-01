import type { CareerItem } from "@/common/types/content";

/**
 * Newest first. The first entry is also shown as the current role in the hero.
 * `\u00a0` keeps each metric on one line.
 */
export const timelineInfo: CareerItem[] = [
  {
    company: "PT Asuransi Jasa Indonesia",
    position: "Frontend Developer",
    industry: { en: "Insurance", id: "Asuransi" },
    startDate: "2026-07",
    endDate: null,
    summary: {
      en: "Responsible for building, developing, maintaining, and enhancing enterprise insurance web applications, including ESPPA and Easy Claim, a CMS (Claim Management System) for motor vehicle insurance (KBM). Focused on translating business requirements and user requests into reliable frontend solutions, delivering accurate features and improvements within agreed project timelines.",
      id: "Bertanggung jawab membangun, mengembangkan, memelihara, dan menyempurnakan aplikasi web asuransi enterprise, termasuk ESPPA dan Easy Claim, yaitu CMS (Claim Management System) untuk produk asuransi Kendaraan Bermotor (KBM). Berfokus menerjemahkan kebutuhan bisnis dan permintaan pengguna menjadi solusi frontend yang andal, serta menghadirkan fitur dan peningkatan yang akurat sesuai jadwal proyek yang disepakati.",
    },
    achievements: {
      en: [
        {
          title: "Architecture & Code Optimization",
          body: "Restructured codebases into FDA architecture and reduced complex files from 1,000-2,000 lines to approximately 200-500 lines or fewer.",
        },
        {
          title: "UI/UX & Engineering Efficiency",
          body: "Modernized insurance application interfaces and developed reusable UI components and UX function boilerplates.",
        },
        {
          title: "State Management",
          body: "Migrated API data-fetching and server-state management from Redux Toolkit to TanStack Query.",
        },
        {
          title: "Performance Optimization",
          body: "Improved ESPPA Lighthouse metrics: FCP\u00a06.78s\u00a0→\u00a01.6s, SI\u00a018.73s\u00a0→\u00a04.2s, LCP\u00a08.50s\u00a0→\u00a02.6s, and TBT\u00a0158ms\u00a0→\u00a014ms.",
        },
      ],
      id: [
        {
          title: "Arsitektur & Optimasi Kode",
          body: "Menata ulang codebase ke arsitektur FDA dan memangkas file kompleks dari 1.000-2.000 baris menjadi sekitar 200-500 baris atau kurang.",
        },
        {
          title: "UI/UX & Efisiensi Engineering",
          body: "Memodernisasi antarmuka aplikasi asuransi serta mengembangkan komponen UI dan boilerplate fungsi UX yang dapat dipakai ulang.",
        },
        {
          title: "State Management",
          body: "Memigrasikan pengambilan data API dan pengelolaan server state dari Redux Toolkit ke TanStack Query.",
        },
        {
          title: "Optimasi Performa",
          body: "Meningkatkan metrik Lighthouse ESPPA: FCP\u00a06,78s\u00a0→\u00a01,6s, SI\u00a018,73s\u00a0→\u00a04,2s, LCP\u00a08,50s\u00a0→\u00a02,6s, dan TBT\u00a0158ms\u00a0→\u00a014ms.",
        },
      ],
    },
    responsibilities: {
      en: [
        "My responsibilities also include frontend architecture development, reusable UI/UX engineering, API integration, code refactoring, performance optimization, debugging, testing, and deployment to ensure scalable, maintainable, and high-quality application deliverables.",
      ],
      id: [
        "Tanggung jawab saya juga mencakup pengembangan arsitektur frontend, pembuatan UI/UX yang dapat dipakai ulang, integrasi API, refactoring kode, optimasi performa, debugging, pengujian, dan deployment agar aplikasi yang dihasilkan skalabel, mudah dipelihara, dan berkualitas tinggi.",
      ],
    },
    techstacks:
      "Techstacks:TypeScript, JavaScript, React.js, Redux Toolkit, TanStack Query, Tailwind CSS, Material UI, Node.js, Git, Docker, Linux, Jenkins, Vitest",
  },
  {
    company: "FMRI Research and Analytics",
    position: "Fullstack Developer",
    industry: { en: "AI & Research", id: "AI & Riset" },
    startDate: "2025-08",
    endDate: "2026-06",
    achievements: {
      en: [
        {
          title: "Framework Migration",
          body: "Migrated Remix.js to Next.js within one week.",
        },
        {
          title: "Data Structure Normalization",
          body: "Split and normalized datasets of 2,000-3,000 rows into 200,000 rows, so the AI tools can process the data more efficiently.",
        },
        {
          title: "Application Flow Optimization",
          body: "Optimized the application's logic flow with a server-side caching system.",
        },
      ],
      id: [
        {
          title: "Migrasi Framework",
          body: "Memigrasikan Remix.js ke Next.js dalam waktu satu minggu.",
        },
        {
          title: "Normalisasi Struktur Data",
          body: "Memecah dan menormalisasi data dari 2.000-3.000 baris menjadi 200.000 baris agar struktur data lebih efisien saat diolah dengan AI tools.",
        },
        {
          title: "Optimasi Alur Aplikasi",
          body: "Mengoptimalkan proses alur logika aplikasi dengan sistem caching di server.",
        },
      ],
    },
    responsibilities: {
      en: [
        "Responsible for developing and building a fullstack web app boilerplate based on AI features for marketing research.",
        "Created and adjusted global reusable components, states, fetching, and utils for clean and polished code.",
        "Developed and designed UI app displays and UX app logic, features, and performance.",
        "Developed a structured and reusable API structure, such as global routes, configs, API logic, database models, and server performance.",
        "Developed and built database table structures.",
        "Debugged, fixed, tested, polished, pushed, and then deployed code to the web app.",
      ],
      id: [
        "Bertanggung jawab membangun boilerplate aplikasi web fullstack berbasis fitur AI untuk riset pemasaran.",
        "Membuat dan menyesuaikan komponen, state, fetching, dan utilitas global yang dapat dipakai ulang agar kode bersih dan rapi.",
        "Mengembangkan dan merancang tampilan UI serta logika UX, fitur, dan performa aplikasi.",
        "Mengembangkan struktur API yang terstruktur dan dapat dipakai ulang, seperti route global, konfigurasi, logika API, model database, dan performa server.",
        "Merancang dan membangun struktur tabel database.",
        "Debugging, perbaikan, pengujian, perapian, hingga push dan deploy kode ke aplikasi web.",
      ],
    },
    projects: {
      en: ["Focused on developing the FMRI-AI Research Suite, a marketing research web app integrated with an AI system as the main tool for researching market data."],
      id: ["Berfokus pada pengembangan FMRI-AI Research Suite selama bekerja di sini, yaitu aplikasi web riset pemasaran yang terintegrasi dengan sistem AI sebagai alat utama dalam melakukan riset data pasar."],
    },
  },
  {
    company: "PT Poly Jaya Medical",
    position: "Fullstack Developer",
    industry: { en: "Healthcare", id: "Kesehatan" },
    startDate: "2023-06",
    endDate: "2025-06",
    responsibilities: {
      en: [
        "Developed and built an app structure using React.js for the frontend, Express.js for the backend, MySQL and PostgreSQL for databases, and many supporting libraries.",
        "Developed and maintained global reusable components, states, fetching, and utils for code consistency.",
        "Developed and maintained UI app displays and UX app logic, features, and performance.",
        "Developed a structured and reusable API structure, such as global routes, configs, controllers, services, database models, and server performance.",
        "Developed and built database table structures.",
        "Fixed, debugged, tested, polished, and deployed code.",
      ],
      id: [
        "Membangun struktur aplikasi dengan React.js untuk frontend, Express.js untuk backend, MySQL dan PostgreSQL untuk database, serta berbagai library pendukung.",
        "Mengembangkan dan memelihara komponen, state, fetching, dan utilitas global agar kode konsisten.",
        "Mengembangkan dan memelihara tampilan UI serta logika UX, fitur, dan performa aplikasi.",
        "Mengembangkan struktur API yang terstruktur dan dapat dipakai ulang, seperti route global, konfigurasi, controller, service, model database, dan performa server.",
        "Merancang dan membangun struktur tabel database.",
        "Perbaikan, debugging, pengujian, perapian, dan deploy kode.",
      ],
    },
    projects: {
      en: [
        "Racing (athome) and plane (Mini Cessna) simulator desktop software for plugins. Participated as IT Support to maintain, polish, and develop some of the code with C# WPF/Windows Forms. (June 2023 - October 2024)",
        "HIS (Hospital Information System). Worked as Fullstack Support on this fullstack web app and gained more Fullstack Developer experience along the way. Used a JavaScript framework and PostgreSQL. (December 2023 - June 2024)",
        "Monitoring Incubator. Worked as the main Fullstack Developer. I developed this web app to maintain and visualize incubator device data, making testing and monitoring easier for hospital staff. Used JavaScript frameworks, React.js and Express.js, with a MySQL database.",
      ],
      id: [
        "Perangkat lunak desktop simulator balap (athome) dan pesawat (Mini Cessna) untuk plugin. Berperan sebagai IT Support yang memelihara, merapikan, dan mengembangkan sebagian kode dengan C# WPF/Windows Forms. (Juni 2023 - Oktober 2024)",
        "HIS (Hospital Information System). Berperan sebagai Fullstack Support pada aplikasi web fullstack ini, sekaligus menambah pengalaman sebagai Fullstack Developer. Menggunakan framework JavaScript dan PostgreSQL. (Desember 2023 - Juni 2024)",
        "Monitoring Incubator. Berperan sebagai Fullstack Developer utama. Saya mengembangkan aplikasi web untuk memelihara dan memvisualisasikan data perangkat inkubator agar pengujian dan pemantauan lebih mudah bagi staf rumah sakit. Menggunakan framework JavaScript, React.js dan Express.js, dengan database MySQL.",
      ],
    },
  },
  {
    company: "IndoCyber Global Technology",
    position: "Backend Developer Bootcamp Contestant",
    industry: { en: "Bootcamp", id: "Bootcamp" },
    startDate: "2023-02",
    endDate: "2023-03",
    responsibilities: {
      en: ["Guaranteed bootcamp based on .NET Framework."],
      id: ["Bootcamp bergaransi berbasis .NET Framework."],
    },
  },
];
