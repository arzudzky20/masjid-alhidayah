export type KegiatanRutin = {
  nama: string;
  hari: string;
  waktu: string;
  untuk: string;
  logo?: string;
  deskripsi?: string;
};

export const kegiatanRutin: KegiatanRutin[] = [
  {
    nama: "Taman Pendidikan Al-Qur'an (TPA) Hidayatul Aulia",
    hari: "Senin, Selasa, Kamis & Jum'at",
    waktu: "Ba'da Ashar s/d 17.30 WIB",
    untuk: "Anak & Santri",
    logo: "/logo/tpa.png",
    deskripsi: "Pembinaan baca tulis Al-Qur'an, tajwid, doa harian, dan akhlak bagi anak-anak.",
  },
  {
    nama: "Majelis Ta'lim Remaja (RISALAH)",
    hari: "Minggu",
    waktu: "Ba'da Isya s/d Selesai",
    untuk: "Remaja",
    logo: "/logo/risalah.png",
    deskripsi: "Kajian rutin, hadroh, dan pembinaan generasi muda Remaja Islam Masjid Al-Hidayah.",
  },
  {
    nama: "Majelis Ta'lim Kaum Ibu Rabu Pagi (Khusus Akhwat)",
    hari: "Rabu",
    waktu: "09.00 – 11.00 WIB",
    untuk: "Khusus Akhwat",
    deskripsi: "Pengajian rutin pagi bagi jama'ah ibu-ibu dan akhwat.",
  },
  {
    nama: "Majelis Ta'lim Robbi'atul Adawiyyah",
    hari: "Jum'at",
    waktu: "13.00 WIB s/d Waktu Ashar",
    untuk: "Kaum Ibu",
    deskripsi: "Majelis ilmu dan dzikir rutin setiap siang hari Jum'at menjelang waktu Ashar.",
  },
  {
    nama: "Kuliah Subuh Mingguan Bersama Ustadz Ahmad Fauzi",
    hari: "Sabtu",
    waktu: "Ba'da Subuh s/d Selesai",
    untuk: "Umum",
    deskripsi: "Kajian keislaman rutin terbuka untuk seluruh jama'ah setiap Sabtu ba'da Subuh.",
  },
];

export type JadwalHarian = {
  hari: string;
  items: {
    nama: string;
    waktu: string;
    untuk: string;
    logo?: string;
  }[];
};

export const jadwalMingguan: JadwalHarian[] = [
  {
    hari: "Senin",
    items: [
      {
        nama: "Taman Pendidikan Al-Qur'an (TPA) Hidayatul Aulia",
        waktu: "Ba'da Ashar s/d 17.30 WIB",
        untuk: "Anak & Santri",
        logo: "/logo/tpa.png",
      },
    ],
  },
  {
    hari: "Selasa",
    items: [
      {
        nama: "Taman Pendidikan Al-Qur'an (TPA) Hidayatul Aulia",
        waktu: "Ba'da Ashar s/d 17.30 WIB",
        untuk: "Anak & Santri",
        logo: "/logo/tpa.png",
      },
    ],
  },
  {
    hari: "Rabu",
    items: [
      {
        nama: "Majelis Ta'lim Kaum Ibu Rabu Pagi (Khusus Akhwat)",
        waktu: "09.00 – 11.00 WIB",
        untuk: "Khusus Akhwat",
      },
    ],
  },
  {
    hari: "Kamis",
    items: [
      {
        nama: "Taman Pendidikan Al-Qur'an (TPA) Hidayatul Aulia",
        waktu: "Ba'da Ashar s/d 17.30 WIB",
        untuk: "Anak & Santri",
        logo: "/logo/tpa.png",
      },
    ],
  },
  {
    hari: "Jum'at",
    items: [
      {
        nama: "Majelis Ta'lim Robbi'atul Adawiyyah",
        waktu: "13.00 WIB s/d Waktu Ashar",
        untuk: "Kaum Ibu",
      },
      {
        nama: "Taman Pendidikan Al-Qur'an (TPA) Hidayatul Aulia",
        waktu: "Ba'da Ashar s/d 17.30 WIB",
        untuk: "Anak & Santri",
        logo: "/logo/tpa.png",
      },
    ],
  },
  {
    hari: "Sabtu",
    items: [
      {
        nama: "Kuliah Subuh Mingguan Bersama Ustadz Ahmad Fauzi",
        waktu: "Ba'da Subuh s/d Selesai",
        untuk: "Umum",
      },
    ],
  },
  {
    hari: "Minggu",
    items: [
      {
        nama: "Majelis Ta'lim Remaja (RISALAH)",
        waktu: "Ba'da Isya s/d Selesai",
        untuk: "Remaja",
        logo: "/logo/risalah.png",
      },
    ],
  },
];
