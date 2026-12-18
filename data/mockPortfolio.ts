import type { PortfolioData } from "@/types/portfolio";

export const WORK_CATEGORIES = [
  "Konten & Media",
  "Event & PR",
  "Public Speaking / MC",
  "Desain",
] as const;

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    id: "sema-amalia-profile",
    display_name: "Sema Amalia",
    headline: "Sema Amalia",
    sub_headline:
      "Mahasiswi Bimbingan Konseling Islam • Public Speaker • Creative Event & PR",
    internship_status_text:
      "Terbuka untuk Peluang Magang • Event, Community & PR",
    is_open_for_internship: true,
    hero_quote:
      "Mahasiswi Semester 5 Bimbingan Konseling Islam di UIN SMH Banten yang aktif merancang acara kreatif, membangun komunikasi publik, dan memproduksi konten digital. Berfokus pada peluang magang di bidang Event & Community, Social Media/PR, serta terbuka untuk kolaborasi profesional lainnya.",
    bio: "Sebagai mahasiswi aktif Program Studi Bimbingan dan Konseling Islam di UIN Sultan Maulana Hasanuddin Banten yang berdomisili di Kabupaten Tangerang, saya memadukan sensitivitas komunikasi interpersonal yang empatik dengan eksekusi acara dan produksi konten yang terstruktur. Pengalaman di organisasi mahasiswa, program kerelawanan nasional, hingga peran sebagai Google Student Ambassador membentuk saya menjadi komunikator yang adaptif, terorganisir, dan siap berkontribusi nyata dalam program magang Event & Community, Social Media/PR, maupun posisi umum lainnya.",
    university: "S1 BKI UIN SMH Banten, Semester 5",
    location: "Kabupaten Tangerang, Banten",
    avatar_url: "/images/sema-profile.webp",
    cv_pdf_url: "/docs/CV-Sema-Amalia.pdf",
    cv_file_name: "CV-Sema-Amalia.pdf",
    email: "semaamalia16@gmail.com",
    linkedin_url: "https://www.linkedin.com/in/sema-amalia-031a49392",
    instagram_url: "https://www.instagram.com/sema_amalia",
    tiktok_url: "https://www.tiktok.com/@semaamlya",
  },
  experiences: [
    {
      id: "exp-google-sa",
      role: "Student Ambassador",
      organization: "Google",
      period_label: "Oktober 2026 – Sekarang",
      description:
        "Merancang dan memproduksi konten kreatif serta edukatif seputar pemanfaatan Google Gemini untuk audiens mahasiswa dan publik.",
      highlights: [
        "Produksi konten edukatif & kampanye digital Google Gemini",
        "Komunikasi publik untuk audiens mahasiswa & komunitas kampus",
      ],
      sort_order: 1,
      is_published: true,
    },
    {
      id: "exp-hmps-bki",
      role: "Pemberdayaan Aparatur Organisasi (PAO) & BPH Bidang Pemberdayaan Perempuan",
      organization: "HMPS Bimbingan Konseling Islam (UIN SMH Banten)",
      period_label: "Februari 2025 – Desember 2026",
      description:
        "Mengelola basis data anggota, menyusun peraturan ketertiban himpunan, menjalankan program pengkaderan & pengembangan kapasitas organisasi, serta mengadvokasi dan menyuarakan hak perempuan.",
      highlights: [
        "Pengelolaan basis data anggota & tata tertib himpunan",
        "Pengkaderan, pengembangan kapasitas, dan advokasi hak perempuan",
      ],
      sort_order: 2,
      is_published: true,
    },
    {
      id: "exp-dompet-dhuafa",
      role: "Public Relation & Creative Event Planner",
      organization: 'Relawan Rumah Konseling "Aku Temanmu" (Dompet Dhuafa)',
      period_label: "Februari 2025 – Februari 2026",
      description:
        "Merancang dan mengeksekusi acara/program kreatif, menjalankan fungsi public relation, serta terlibat dalam pendampingan dan dukungan psikososial bagi masyarakat.",
      highlights: [
        "Perencanaan & eksekusi acara kreatif serta relasi publik",
        "Pendampingan dan dukungan psikososial berbasis komunitas",
      ],
      sort_order: 3,
      is_published: true,
    },
    {
      id: "exp-coc",
      role: "Unit Pendidikan, Minat, dan Bakat",
      organization: "Community of Counselor (CoC)",
      period_label: "Periode Aktif",
      description:
        "Aktif mengikuti diskusi, pelatihan, dan program pengembangan kompetensi calon konselor pada isu konseling remaja dan kesehatan mental.",
      highlights: [
        "Pelatihan & diskusi isu konseling remaja dan kesehatan mental",
        "Pengembangan minat, bakat, dan kompetensi calon konselor",
      ],
      sort_order: 4,
      is_published: true,
    },
  ],
  works: [
    {
      id: "work-gemini-content",
      title: "Seri Konten Edukatif Google Gemini untuk Mahasiswa",
      category: "Konten & Media",
      summary:
        "Perancangan konsep, penulisan skrip, hingga penyuntingan konten video singkat mengenai pemanfaatan Google Gemini dalam produktivitas belajar dan riset mahasiswa.",
      thumbnail_url: "/images/works/work-gemini.webp",
      external_url: "https://www.tiktok.com/@semaamlya",
      year: "2026",
      sort_order: 1,
      is_featured: true,
      is_published: true,
    },
    {
      id: "work-public-speaking-mc",
      title: "Dokumentasi Pemateri Utama & Master of Ceremony (MC)",
      category: "Public Speaking / MC",
      summary:
        "Kumpulan dokumentasi peran sebagai Pemateri Utama pada kegiatan edukasi pengembangan diri di MA Turus serta pemandu acara (MC) kegiatan kemahasiswaan.",
      thumbnail_url: "/images/works/work-mc.webp",
      external_url: null,
      year: "2025",
      sort_order: 2,
      is_featured: true,
      is_published: true,
    },
    {
      id: "work-event-pr-campaign",
      title: 'Kampanye Publik & Acara Komunitas Rumah Konseling "Aku Temanmu"',
      category: "Event & PR",
      summary:
        "Penyusunan konsep acara kreatif, koordinasi tim lintas divisi, materi publikasi PR, dan pelaksanaan kegiatan dukungan psikososial bersama relawan Dompet Dhuafa.",
      thumbnail_url: "/images/works/work-event.webp",
      external_url: null,
      year: "2025",
      sort_order: 3,
      is_featured: true,
      is_published: true,
    },
    {
      id: "work-canva-visual-kit",
      title: "Desain Grafis & Media Publikasi Organisasi (Canva)",
      category: "Desain",
      summary:
        "Portofolio desain poster acara, carousel edukatif Instagram, dan materi presentasi kegiatan organisasi HMPS BKI serta kampanye digital komunitas.",
      thumbnail_url: "/images/works/work-canva.webp",
      external_url: "https://www.instagram.com/sema_amalia",
      year: "2025",
      sort_order: 4,
      is_featured: true,
      is_published: true,
    },
  ],
  publications: [
    {
      id: "pub-ihsan-2026",
      title:
        "Dakwah dan Negosiasi Budaya: Pembentukan Identitas Islam dalam Masyarakat Banten",
      authors:
        "Sema Amalia, Achmad Maftuh Sujana, Siti Nazla Khaerunnisa, & Rijal Dzikril Hakim",
      role_badge: "Penulis Pertama",
      journal_name: "IHSAN: Jurnal Pendidikan Islam",
      accreditation: "Terakreditasi SINTA 5",
      edition: "Vol. 4 No. 6, November–Desember 2026",
      article_url: null,
      sort_order: 1,
      is_published: true,
    },
    {
      id: "pub-realita-2026",
      title:
        "Hubungan Komunikasi Keluarga dengan Kepekaan Sosial pada Mahasiswa Bimbingan Konseling Islam Semester 4 UIN SMH Banten",
      authors: "Shifa Sufya Aureliasari & Sema Amalia",
      role_badge: "Penulis Kedua",
      journal_name:
        "Realita: Jurnal Bimbingan dan Konseling, Universitas Pendidikan Mandalika",
      accreditation: "Terakreditasi SINTA 4",
      edition: "Vol. 11 No. 2, Oktober 2026",
      article_url: null,
      sort_order: 2,
      is_published: true,
    },
  ],
  achievements: [
    {
      id: "ach-juara-3-bk",
      title: "Juara 3 Program BK Tingkat Nasional",
      type: "Prestasi",
      subtitle_or_theme:
        "Pengembangan Program Bimbingan dan Konseling Inovatif",
      issuer: "Kompetisi Program BK Tingkat Nasional",
      year: "2026",
      certificate_file_url: null,
      certificate_file_name: null,
      sort_order: 1,
      is_published: true,
    },
    {
      id: "ach-pemateri-ma-turus",
      title: "Pemateri Utama — Kegiatan Edukasi & Pengembangan Diri",
      type: "Public Speaking",
      subtitle_or_theme:
        '"Your Future, Your Move: Ambil Kendali, Tentukan Arah, Wujudkan Mimpi"',
      issuer: "MA Turus",
      year: "2025",
      certificate_file_url: null,
      certificate_file_name: null,
      sort_order: 2,
      is_published: true,
    },
  ],
  skills: [
    {
      id: "skill-public-speaking",
      name: "Public Speaking",
      category: "competency",
      sort_order: 1,
    },
    {
      id: "skill-mc",
      name: "Master of Ceremony (MC)",
      category: "competency",
      sort_order: 2,
    },
    {
      id: "skill-event-planning",
      name: "Creative Event Planning",
      category: "competency",
      sort_order: 3,
    },
    {
      id: "skill-pr",
      name: "Public Relations",
      category: "competency",
      sort_order: 4,
    },
    {
      id: "skill-interpersonal",
      name: "Komunikasi Interpersonal",
      category: "competency",
      sort_order: 5,
    },
    {
      id: "skill-leadership",
      name: "Kepemimpinan",
      category: "competency",
      sort_order: 6,
    },
    {
      id: "skill-teamwork",
      name: "Kerja Tim",
      category: "competency",
      sort_order: 7,
    },
    {
      id: "skill-event-admin",
      name: "Manajemen & Administrasi Kegiatan",
      category: "competency",
      sort_order: 8,
    },
    {
      id: "tool-canva",
      name: "Canva",
      category: "tool",
      sort_order: 1,
    },
    {
      id: "tool-capcut",
      name: "CapCut",
      category: "tool",
      sort_order: 2,
    },
    {
      id: "tool-excel",
      name: "Microsoft Excel",
      category: "tool",
      sort_order: 3,
    },
    {
      id: "tool-gemini",
      name: "Google Gemini",
      category: "tool",
      sort_order: 4,
    },
  ],
};
