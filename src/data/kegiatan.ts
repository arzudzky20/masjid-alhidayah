export const HARI = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jum'at",
  "Sabtu",
  "Minggu",
] as const;

export type Hari = (typeof HARI)[number];

export type KegiatanItem = {
  nama: string;
  waktu: string;
  untuk: string;
  logo?: string;
  deskripsi?: string;
};

export type KegiatanRutin = KegiatanItem & {
  hari: Hari[];
};

export type JadwalHarian = {
  hari: Hari;
  items: KegiatanItem[];
};

/**
 * Katalog adalah satu-satunya tempat menyimpan detail kegiatan.
 * Agenda mingguan di bawahnya menentukan hari tampil setiap kegiatan,
 * sehingga halaman Beranda dan halaman Kegiatan selalu sinkron.
 */
const katalog = {
  tpa: {
    nama: "Taman Pendidikan Al-Qur'an (TPA) Hidayatul Aulia",
    waktu: "Ba'da Ashar s/d 17.30 WIB",
    untuk: "Anak & Santri",
    logo: "/logo/tpa.png",
    deskripsi:
      "Pembinaan baca tulis Al-Qur'an, tajwid, doa harian, dan akhlak bagi anak-anak.",
  },
  risalah: {
    nama: "Majelis Ta'lim Remaja (RISALAH)",
    waktu: "Ba'da Isya s/d Selesai",
    untuk: "Remaja",
    logo: "/logo/risalah.png",
    deskripsi:
      "Kajian rutin, hadroh, dan pembinaan generasi muda Remaja Islam Masjid Al-Hidayah.",
  },
  rabuPagi: {
    nama: "Majelis Ta'lim Kaum Ibu Rabu Pagi (Khusus Akhwat)",
    waktu: "09.00 – 11.00 WIB",
    untuk: "Khusus Akhwat",
    deskripsi: "Pengajian rutin pagi bagi jama'ah ibu-ibu dan akhwat.",
  },
  robbiatul: {
    nama: "Majelis Ta'lim Robbi'atul Adawiyyah",
    waktu: "13.00 WIB s/d Waktu Ashar",
    untuk: "Kaum Ibu",
    deskripsi:
      "Majelis ilmu dan dzikir rutin setiap siang hari Jum'at menjelang waktu Ashar.",
  },
  kuliahSubuh: {
    nama: "Kuliah Subuh Mingguan Bersama Ustadz Ahmad Fauzi",
    waktu: "Ba'da Subuh s/d Selesai",
    untuk: "Umum",
    deskripsi:
      "Kajian keislaman rutin terbuka untuk seluruh jama'ah setiap Sabtu ba'da Subuh.",
  },
} satisfies Record<string, KegiatanItem>;

type KegiatanId = keyof typeof katalog;

/** Urutan item di dalam satu hari mengikuti urutan waktu kegiatan. */
const agendaMingguan: Record<Hari, KegiatanId[]> = {
  Senin: ["tpa"],
  Selasa: ["tpa"],
  Rabu: ["rabuPagi"],
  Kamis: ["tpa"],
  "Jum'at": ["robbiatul", "tpa"],
  Sabtu: ["kuliahSubuh"],
  Minggu: ["risalah"],
};

export const kegiatanRutin: KegiatanRutin[] = (
  Object.entries(katalog) as [KegiatanId, KegiatanItem][]
).map(([id, kegiatan]) => ({
  ...kegiatan,
  hari: HARI.filter((hari) => agendaMingguan[hari].includes(id)),
}));

export const jadwalMingguan: JadwalHarian[] = HARI.map((hari) => ({
  hari,
  items: agendaMingguan[hari].map((id) => katalog[id]),
}));

export function formatHari(hari: readonly Hari[]) {
  if (hari.length <= 1) return hari[0] ?? "";
  return `${hari.slice(0, -1).join(", ")} & ${hari[hari.length - 1]}`;
}
