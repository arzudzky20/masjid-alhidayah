export const profil = {
  sejarah: [
    "Masjid Jami' Al-Hidayah berdiri di tengah permukiman warga di Jalan Kapuk, Pondok Cina, Kecamatan Beji, Kota Depok. Sejak awal, masjid ini hadir sebagai tempat ibadah sekaligus pusat kegiatan keagamaan dan kebersamaan warga sekitar.",
    "Seiring waktu, masjid terus berkembang. Kini masjid memiliki dua lantai, ruang serbaguna, dan berbagai kegiatan rutin: TPA Hidayatul Aulia, majelis ta'lim, kuliah Subuh, serta pembinaan remaja melalui RISALAH.",
  ],
  visi: "Menjadi masjid yang makmur, ramah bagi seluruh jama'ah, dan menjadi pusat pembinaan keimanan, ilmu, dan akhlak masyarakat sekitar.",
  misi: [
    "Menyelenggarakan ibadah dan sholat berjama'ah yang khusyuk dan tertib.",
    "Menghidupkan majelis ta'lim dan kajian kitab bagi semua kalangan.",
    "Membina generasi muda melalui TPA Hidayatul Aulia dan remaja masjid (RISALAH).",
    "Mempererat ukhuwah Islamiyah dan kepedulian sosial antar warga.",
    "Menyediakan fasilitas masjid yang bersih, nyaman, dan bermanfaat.",
  ],
};

export const fasilitas = [
  "Parkir Roda Dua (Motor)",
  "Tempat Wudhu",
  "Ruang Serbaguna",
  "Kamar Mandi",
  "Toilet",
  "Masjid 2 Lantai",
  "Ambulance Masjid",
  "Al-Qur'an & Kitab Dzikir untuk Jama'ah",
];

export type Pengurus = {
  nama: string;
  jabatan: string;
  foto?: string;
};

export const pengurus: Pengurus[] = [
  {
    nama: "Ustadz Ahmad Fauzi",
    jabatan: "Guru Tetap",
    foto: "/pengurus/guru-tetap.png",
  },
  {
    nama: "Ustadz Khairul Amri",
    jabatan: "Ketua DKM",
    foto: "/pengurus/ketua-dkm.png",
  },
];
