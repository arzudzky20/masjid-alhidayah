// Data statis sementara. Nanti dipindahkan ke Supabase (tabel site_settings, activities, dll).
export const site = {
  name: "Masjid Jami' Al-Hidayah",
  domain: "alhidayah-kapuk.id",
  tagline: "Memakmurkan masjid, menyinari umat",
  address: {
    full: "JRJQ+M73, Jl. Kapuk, Pondok Cina, Kec. Beji, Kota Depok, Jawa Barat 16424",
    short: "Pondok Cina, Beji, Kota Depok",
    maps: "https://maps.app.goo.gl/TdN421TbbyrZWD5g6",
  },
  social: {
    youtube: "https://youtube.com/@risalahalhidayah",
    instagram: "https://www.instagram.com/remaja_masjid_alhidayah_",
  },
  ketua: "Ustadz Khairul Amri",
};

export const nav = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/kegiatan", label: "Kegiatan" },
  { href: "/khotib", label: "Jadwal Khotib" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export const kegiatanRutin = [
  { nama: "Majelis Ta'lim Remaja (RISALAH)", hari: "Minggu malam (malam Senin)", waktu: "Ba'da Isya – selesai", untuk: "Remaja" },
  { nama: "Kajian Kitab Umum", hari: "Sabtu pagi", waktu: "Ba'da Subuh – selesai", untuk: "Umum" },
  { nama: "Majelis Ta'lim Kaum Ibu", hari: "Jum'at", waktu: "Setelah Sholat Jum'at – selesai", untuk: "Kaum Ibu" },
  { nama: "Arisan Kaum Bapak", hari: "Sabtu malam (malam Minggu)", waktu: "Ba'da Isya – selesai", untuk: "Kaum Bapak" },
];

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
