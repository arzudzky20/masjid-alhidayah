export type Berita = {
  slug: string;
  judul: string;
  tanggal: string;
  kategori: string;
  ringkasan: string;
  isi: string[];
  gambar?: { src: string; alt: string; kredit: string }[];
  sumber?: { nama: string; url: string };
};

const daftarBerita: Berita[] = [
  {
    slug: "maulid-nabi-1448h-masjid-jami-al-hidayah-pondok-cina",
    judul: "Peringatan Maulid Nabi di Masjid Jami' Al-Hidayah Pondok Cina",
    tanggal: "2026-08-24",
    kategori: "Kegiatan",
    ringkasan:
      "Peringatan Maulid Nabi Muhammad SAW 1448 H di Masjid Jami' Al-Hidayah Pondok Cina, Depok, pada Senin 24 Agustus 2026 ba'da Maghrib, dihadiri lurah, para ulama, pengurus RW/RT, dan sekitar seribu jamaah.",
    isi: [
      "Peringatan Maulid Nabi Muhammad SAW diselenggarakan di Masjid Jami' Al-Hidayah, Pondok Cina, Depok, pada Senin, 24 Agustus 2026 (12 Rabiul Awal 1448 H), mulai pukul 18.30 WIB ba'da Maghrib sampai selesai, bertempat di Jl. H. M. Tohir RT 02/RW 02, Kelurahan Pondok Cina, Kecamatan Beji, Kota Depok.",
      "Acara ini dihadiri Nurman Hakim, S.E., Lurah Pondokcina; KH Ridho Abdul Fatah, Lc; KH. Ahmad Fauzi; KH. Muhammad Jaelani, S.Ag; Ust. Zulkarnaen Fadly (qori); Ust. Atahmi Syahrul Hidayat, S.Ag; Ust. Muhammad Nasihul Hidayat; Ust. Hilmi H Zarkasih; serta H. Munir, Ketua LPM Pondokcina.",
      "Turut hadir Ketua Pengurus RW dan RT se-Pondokcina bersama jamaah sekitar masjid, sekitar seribu orang. Acara diisi oleh hadroh Risalah.",
      "Ringkasan ini disusun dari artikel asli di Aesennews.com. Baca selengkapnya melalui tautan sumber di bawah.",
    ],
    gambar: [
      {
        src: "/berita/maulid-1448h.jpg",
        alt: "Kolase dua foto suasana peringatan Maulid Nabi Muhammad SAW 1448 H di Masjid Jami' Al-Hidayah Pondok Cina, Depok",
        kredit: "Foto: Aesennews.com",
      },
    ],
    sumber: {
      nama: "aesennews.com (Reporter: Christin)",
      url: "https://www.aesennews.com/2026/08/maulid-nabi-masjid-jami-al-hidayah.html",
    },
  },
  {
    slug: "maulid-nabi-1447h-masjid-jami-al-hidayah-pondok-cina",
    judul: "Mengikuti Kehangatan Maulid Nabi di Masjid Jami' Al-Hidayah Pondok Cina Depok",
    tanggal: "2025-09-06",
    kategori: "Kegiatan",
    ringkasan:
      "Ratusan jamaah mengikuti peringatan Maulid Nabi Muhammad SAW 1447 H di Masjid Jami' Al-Hidayah Pondok Cina, Depok, pada Sabtu malam 6 September 2025, dengan hadroh Ar-Risalah dan tausiyah Al Habib Abdullah Al Kaff serta KH. M. Djaelani.",
    isi: [
      "Ratusan jamaah memenuhi Masjid Jami' Al-Hidayah, Jalan HM Tohir RT 02/02, Kelurahan Pondokcina, Kecamatan Beji, Kota Depok, pada Sabtu malam 6 September 2025 untuk memperingati Maulid Nabi Muhammad SAW 1447 H dengan lantunan doa dan shalawat.",
      "Acara diawali pembacaan arwah ahli kubur yang dipimpin Ustaz Sahrizal bersama Ustaz Asmarik. Pembukaan dilakukan Ketua DKM Masjid Jami' Al-Hidayah, Ustaz Khairul Amri, dilanjutkan mahallul qiyam yang dipimpin Ustaz Drs. H. Ahmad Fauzi diiringi hadroh Ar-Risalah. Lebih dari 200 jamaah mengikuti rangkaian kegiatan.",
      "Puncak acara diisi tausiyah keteladanan Rasulullah SAW oleh Al Habib Abdullah Bin Umar Bin Husen Al Kaff dari Condet, Jakarta Timur, dan KH. M. Djaelani dari Depok. Lurah Pondokcina, Nurman Hakim, turut hadir dan menyampaikan syukur serta pesan untuk menjaga ukhuwah, persatuan, dan kondusifitas wilayah.",
      "Ringkasan ini disusun dari artikel asli di Radar Depok. Baca selengkapnya melalui tautan sumber di bawah.",
    ],
    gambar: [
      {
        src: "/berita/maulid-1447h.jpg",
        alt: "Jamaah mengikuti peringatan Maulid Nabi Muhammad SAW 1447 H di Masjid Jami' Al-Hidayah Pondok Cina, Depok",
        kredit: "Foto: Risky Dwi Lestari/Radar Depok",
      },
    ],
    sumber: {
      nama: "radardepok.com (Gerard Soeharly — Laporan: Risky Dwi Lestari)",
      url: "https://www.radardepok.com/metropolis/94615881177/mengikuti-kehangatan-maulid-nabi-di-masjid-jami-al-hidayah-pondok-cina-depok-ratusan-jamaah-maulidur-rasul-kumandangkan-ukhuwah-dan-imaniyah",
    },
  },
];

/** Selalu tampilkan berita terbaru lebih dahulu, apa pun urutan penulisannya. */
export const berita: Berita[] = [...daftarBerita].sort((a, b) =>
  b.tanggal.localeCompare(a.tanggal),
);

export function getBerita(slug: string) {
  return berita.find((item) => item.slug === slug);
}

export type GaleriItem = {
  id: number;
  judul: string;
  kategori: string;
  src: string;
};

export const galeri: GaleriItem[] = [
  {
    id: 1,
    judul: "Tampak depan Masjid Jami' Al-Hidayah",
    kategori: "Masjid",
    src: "/masjid/depan.jpg",
  },
  {
    id: 2,
    judul: "Peringatan Maulid Nabi 1448 H",
    kategori: "Kegiatan",
    src: "/berita/maulid-1448h.jpg",
  },
  {
    id: 3,
    judul: "Peringatan Maulid Nabi 1447 H",
    kategori: "Kegiatan",
    src: "/berita/maulid-1447h.jpg",
  },
];
